"""Detect food from image — CLIP when available, color heuristics as fallback."""

from PIL import Image

_clip_model = None
_clip_processor = None
_clip_available = None

FOOD_PROMPTS = {
    "coffee": "a photo of a cup of coffee, espresso latte or cappuccino in a mug",
    "tea": "a photo of a cup of tea or indian chai in a glass or cup",
    "palak paneer": "a photo of palak paneer, green spinach curry with white paneer cubes",
    "samosa": "a photo of samosa, golden fried triangular indian snack with chutney",
    "gulab jamun": "a photo of gulab jamun, round brown indian sweet balls in sugar syrup",
    "dal rice": "a photo of dal and rice, lentil curry with white rice on a plate",
    "grilled chicken salad": "a photo of grilled chicken salad with lettuce and vegetables",
    "idli": "a photo of idli, white steamed rice cakes with sambar on a plate",
    "biryani": "a photo of biryani, spiced rice dish with meat or vegetables",
}


def _clip_usable():
    global _clip_available
    if _clip_available is not None:
        return _clip_available
    try:
        import torch  # noqa: F401
        from transformers import CLIPModel  # noqa: F401

        _clip_available = True
    except ImportError:
        _clip_available = False
    return _clip_available


def _load_clip():
    global _clip_model, _clip_processor
    if _clip_model is not None:
        return _clip_model, _clip_processor

    import torch
    from transformers import CLIPModel, CLIPProcessor

    model_name = "openai/clip-vit-base-patch32"
    _clip_processor = CLIPProcessor.from_pretrained(model_name)
    _clip_model = CLIPModel.from_pretrained(model_name)
    _clip_model.eval()
    return _clip_model, _clip_processor


def _prepare_image(image: Image.Image) -> Image.Image:
    if image.mode != "RGB":
        image = image.convert("RGB")
    max_side = 512
    if max(image.size) > max_side:
        ratio = max_side / max(image.size)
        new_size = (int(image.width * ratio), int(image.height * ratio))
        image = image.resize(new_size, Image.Resampling.LANCZOS)
    return image


def _color_scores(pixels):
    green = golden = brown = white = orange = latte = dark_brown = 0
    total = len(pixels)

    for r, g, b in pixels:
        if g > r + 25 and g > b + 15 and g > 80:
            green += 1
        if r > 180 and g > 140 and b < 100 and r > b + 40:
            golden += 1
        if 60 < r < 160 and 30 < g < 100 and b < 80:
            brown += 1
        if r > 200 and g > 200 and b > 200:
            white += 1
        if r > 160 and 80 < g < 150 and b < 80:
            orange += 1
        # Latte / coffee with milk — beige-brown liquid
        if 100 < r < 210 and 80 < g < 170 and 50 < b < 140 and r > b:
            latte += 1
        # Dark coffee / espresso
        if r < 80 and g < 60 and b < 50:
            dark_brown += 1

    def ratio(n):
        return n / total if total else 0

    return {
        "green": ratio(green),
        "golden": ratio(golden),
        "brown": ratio(brown),
        "white": ratio(white),
        "orange": ratio(orange),
        "latte": ratio(latte),
        "dark_brown": ratio(dark_brown),
    }


def detect_food_heuristic(image: Image.Image):
    """Lightweight fallback — uses color patterns. Beverages checked before idli."""
    img = _prepare_image(image).resize((120, 120))
    c = _color_scores(list(img.getdata()))

    coffee_score = c["latte"] * 4.0 + c["dark_brown"] * 3.5 + c["brown"] * 2.0 - c["green"] * 3.0
    tea_score = c["golden"] * 2.5 + c["orange"] * 2.0 + c["brown"] * 1.5 - c["green"] * 2.0

    # Idli only when very white and little brown/latte (not coffee cup foam)
    idli_score = c["white"] * 3.0 if c["brown"] < 0.12 and c["latte"] < 0.15 else c["white"] * 0.5

    scores = {
        "coffee": coffee_score,
        "tea": tea_score,
        "palak paneer": c["green"] * 3.5 + c["white"] * 0.2,
        "samosa": c["golden"] * 2.8 + c["orange"] * 1.2,
        "gulab jamun": c["brown"] * 2.0 + c["orange"] * 0.5 - c["latte"] * 1.5,
        "idli": idli_score,
        "dal rice": c["white"] * 1.2 + c["orange"] * 1.0,
        "biryani": c["orange"] * 1.8 + c["brown"] * 0.6,
        "grilled chicken salad": c["green"] * 1.5 + c["white"] * 0.3,
    }

    food_key = max(scores, key=scores.get)
    best = scores[food_key]
    sorted_scores = sorted(scores.values(), reverse=True)
    second = sorted_scores[1] if len(sorted_scores) > 1 else 0

    # Low confidence — prefer beverage if brown tones dominate
    if best < 0.25 or (best - second < 0.08 and c["latte"] + c["dark_brown"] > 0.1):
        if coffee_score >= tea_score:
            food_key = "coffee"
        else:
            food_key = "tea"

    confidence = min(0.5 + best, 0.88)
    return food_key, confidence, "heuristic"


def detect_food_clip(image: Image.Image):
    import torch

    image = _prepare_image(image)
    model, processor = _load_clip()
    labels = list(FOOD_PROMPTS.keys())
    prompts = list(FOOD_PROMPTS.values())

    inputs = processor(text=prompts, images=image, return_tensors="pt", padding=True)
    with torch.no_grad():
        outputs = model(**inputs)
        probs = outputs.logits_per_image[0].softmax(dim=0)

    best_idx = int(probs.argmax().item())
    confidence = float(probs[best_idx].item())
    return labels[best_idx], confidence, "clip"


def detect_food_from_image(image: Image.Image):
    """
    Classify food from image pixels.
    Returns (food_key, confidence, method).
    """
    if _clip_usable():
        try:
            return detect_food_clip(image)
        except Exception:
            pass

    return detect_food_heuristic(image)
