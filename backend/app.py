from datetime import datetime
import base64
from io import BytesIO

from flask import Flask, jsonify, request
from flask_cors import CORS
from PIL import Image

from food_detector import detect_food_from_image

app = Flask(__name__)
CORS(app)
app.config["MAX_CONTENT_LENGTH"] = 20 * 1024 * 1024  # 20 MB for base64 images

profiles = {}

LIFE_STAGE_GUIDANCE = {
    "normal-adults": {
        "label": "Normal adults",
        "foods": ["Dal and rice", "Egg bhurji", "Grilled chicken", "Mixed salad", "Seasonal fruit bowl"],
        "improvements": [
            "Keep meals balanced with protein, fiber, and healthy fats.",
            "Reduce ultra-processed snacks and sugary beverages.",
            "Use consistent meal timing and hydration for better energy.",
        ],
    },
    "children": {
        "label": "Children",
        "foods": ["Milk and yogurt", "Eggs", "Banana", "Peanut butter toast", "Vegetable khichdi"],
        "improvements": [
            "Add one protein-rich snack daily for growth.",
            "Use colorful fruits and vegetables to improve micronutrients.",
            "Limit sugary drinks and offer water between meals.",
        ],
    },
    "teenage": {
        "label": "Teenage",
        "foods": ["Paneer wrap", "Sprouts chaat", "Chicken sandwich", "Mixed nuts", "Seasonal fruits"],
        "improvements": [
            "Increase iron-rich foods with vitamin C sources.",
            "Prioritize breakfast to support concentration and energy.",
            "Keep protein in each meal to support muscle and metabolism.",
        ],
    },
    "pregnant-women": {
        "label": "Pregnant women",
        "foods": ["Lentils and spinach", "Boiled eggs", "Greek yogurt", "Oats with nuts", "Salmon or tofu"],
        "improvements": [
            "Increase folate, iron, calcium, and protein intake regularly.",
            "Choose smaller frequent meals to manage nausea and appetite.",
            "Stay hydrated and include fiber to prevent constipation.",
        ],
    },
    "elderly": {
        "label": "Elderly people",
        "foods": ["Soft cooked vegetables", "Dal soup", "Curd", "Steamed fish", "Oat porridge"],
        "improvements": [
            "Focus on easy-to-chew protein foods for muscle retention.",
            "Increase vitamin D and calcium-rich foods for bone health.",
            "Use high-fiber foods and fluids for better digestion.",
        ],
    },
}

ACTIVITY_LABELS = {
    "sedentary": "Sedentary",
    "normal-routine": "Normal routine",
    "lightly-active": "Lightly active",
    "moderately-active": "Moderately active",
    "very-active": "Very active",
}

GOAL_LABELS = {
    "weight-loss": "Weight loss",
    "muscle-gain": "Muscle gain",
    "maintenance": "Maintenance",
    "improve-metabolism": "Improve metabolism",
}

CONDITION_GUIDANCE = {
    "diabetes": [
        "Prefer low glycemic carbs like oats, millets, and whole pulses.",
        "Pair carbs with protein and fiber to reduce glucose spikes.",
        "Avoid sweetened beverages and frequent refined snacks.",
    ],
    "thyroid": [
        "Ensure iodine, selenium, and zinc rich foods in weekly meals.",
        "Do not overuse highly processed soy-based foods.",
        "Space high-fiber meals and thyroid medication appropriately.",
    ],
    "pcos": [
        "Focus on high-protein meals and lower refined carbohydrate intake.",
        "Choose anti-inflammatory foods: nuts, seeds, and leafy greens.",
        "Maintain regular meal timing and daily activity consistency.",
    ],
    "hypertension": [
        "Limit salt and packaged foods high in sodium.",
        "Increase potassium-rich foods like banana, spinach, and lentils.",
        "Use grilled/steamed cooking over deep-fried options.",
    ],
}

CONDITION_LABELS = {
    "diabetes": "Diabetes-safe",
    "thyroid": "Thyroid-supportive",
    "pcos": "PCOS-supportive",
    "hypertension": "Hypertension-safe",
}

# Per typical serving — calories and macros (approximate, for demo/education).
FOOD_DATABASE = {
    "palak paneer": {
        "display_name": "Palak Paneer",
        "calories": 298,
        "protein": 14,
        "carbs": 12,
        "fat": 22,
        "fiber": 5,
        "tags": ["leafy_greens", "vegetarian", "iron_rich", "protein"],
        "tip": "Great iron and protein from spinach and paneer. Pair with a small portion of roti instead of extra rice to balance carbs.",
        "improvements": [
            "You already get leafy greens here — focus on portion size of paneer for calorie control.",
            "Add a side salad with lemon for extra vitamin C to boost iron absorption.",
            "Prefer less cream in preparation when cooking at home.",
        ],
    },
    "samosa": {
        "display_name": "Samosa",
        "calories": 308,
        "protein": 6,
        "carbs": 32,
        "fat": 18,
        "fiber": 3,
        "tags": ["fried", "snack", "refined_carbs"],
        "tip": "Samosa is energy-dense and fried. Enjoy occasionally and balance the rest of the day with lighter, fiber-rich meals.",
        "improvements": [
            "Limit to 1–2 pieces and avoid pairing with sugary chai every time.",
            "Choose baked or air-fried samosa when possible.",
            "Add a protein-rich dinner (dal, curd, eggs) to balance this snack.",
        ],
    },
    "gulab jamun": {
        "display_name": "Gulab Jamun",
        "calories": 387,
        "protein": 5,
        "carbs": 58,
        "fat": 15,
        "fiber": 1,
        "tags": ["dessert", "high_sugar", "sweet"],
        "tip": "High in sugar — best as a small treat after a balanced meal, not on an empty stomach.",
        "improvements": [
            "Stick to 1–2 pieces and skip extra syrup when you can.",
            "Avoid combining with other sweets the same day.",
            "Walk 10–15 minutes after eating to help glucose handling.",
        ],
    },
    "dal rice": {
        "display_name": "Dal and Rice",
        "calories": 410,
        "protein": 14,
        "carbs": 68,
        "fat": 8,
        "fiber": 9,
        "tags": ["balanced", "vegetarian", "fiber"],
        "tip": "Solid balanced meal. Add a vegetable sabzi on the side for micronutrients.",
        "improvements": [
            "Use brown rice sometimes for more fiber.",
            "Include a raw salad for volume without extra calories.",
            "Watch ghee quantity on dal for calorie control.",
        ],
    },
    "grilled chicken salad": {
        "display_name": "Grilled Chicken Salad",
        "calories": 285,
        "protein": 32,
        "carbs": 12,
        "fat": 12,
        "fiber": 6,
        "tags": ["high_protein", "leafy_greens", "low_carb"],
        "tip": "Excellent protein and vegetables. Keep dressing light to maintain the calorie advantage.",
        "improvements": [
            "Add seeds or nuts in small amounts for healthy fats.",
            "You already have greens — vary colors (beet, carrot) for antioxidants.",
            "Hydrate well with water instead of sugary drinks.",
        ],
    },
    "idli": {
        "display_name": "Idli",
        "calories": 156,
        "protein": 5,
        "carbs": 30,
        "fat": 1,
        "fiber": 2,
        "tags": ["steamed", "vegetarian", "light"],
        "tip": "Light steamed option. Pair with sambar for protein and fiber.",
        "improvements": [
            "Prefer sambar and chutney over heavy coconut chutney daily.",
            "Add a boiled egg or glass of milk if you need more protein.",
            "Two to three idlis with sambar is a reasonable breakfast portion.",
        ],
    },
    "biryani": {
        "display_name": "Biryani",
        "calories": 520,
        "protein": 22,
        "carbs": 58,
        "fat": 22,
        "fiber": 4,
        "tags": ["rice", "protein", "heavy"],
        "tip": "Calorie-dense meal. Share a portion or save half for later if weight loss is your goal.",
        "improvements": [
            "Add raita and salad to improve fullness with fewer extra calories.",
            "Skip sugary drinks with this meal.",
            "Choose chicken or vegetable biryani over double-fried variants when possible.",
        ],
    },
    "coffee": {
        "display_name": "Coffee",
        "calories": 52,
        "protein": 2,
        "carbs": 5,
        "fat": 2,
        "fiber": 0,
        "tags": ["beverage", "caffeine", "low_calorie"],
        "tip": "A plain or lightly milky coffee is low in calories. Skip extra sugar and syrups to keep it that way.",
        "improvements": [
            "Avoid adding sugar or flavored syrups — they can push calories above 200 kcal.",
            "Pair coffee with a protein snack if you drink it instead of breakfast.",
            "Limit to 2–3 cups daily; too much caffeine can affect sleep and blood pressure.",
        ],
    },
    "tea": {
        "display_name": "Tea / Chai",
        "calories": 86,
        "protein": 2,
        "carbs": 12,
        "fat": 3,
        "fiber": 0,
        "tags": ["beverage", "caffeine"],
        "tip": "Tea with moderate milk and less sugar keeps calories reasonable.",
        "improvements": [
            "Use less sugar or jaggery in chai.",
            "Whole milk adds calories — try skim milk for a lighter cup.",
            "Enjoy with a small snack, not as a replacement for a balanced meal.",
        ],
    },
}

DEFAULT_FOOD = {
    "display_name": "Detected meal",
    "calories": 350,
    "protein": 15,
    "carbs": 40,
    "fat": 14,
    "fiber": 5,
    "tags": [],
    "tip": "Log meals consistently to spot patterns in calories and macros over the week.",
    "improvements": [
        "Include protein in every meal for better satiety.",
        "Add vegetables or salad when your plate lacks color.",
        "Drink water before meals to support digestion and portion awareness.",
    ],
}


def normalize_food_key(name):
    return " ".join(name.lower().replace("_", " ").replace("-", " ").split())


def match_food(meal_name):
    key = normalize_food_key(meal_name)
    if key in FOOD_DATABASE:
        return FOOD_DATABASE[key]

    for food_key, data in FOOD_DATABASE.items():
        if food_key in key or key in food_key:
            return data

    # Partial word match (e.g. "palak" -> palak paneer)
    for food_key, data in FOOD_DATABASE.items():
        words = food_key.split()
        if any(word in key for word in words if len(word) > 3):
            return data

    return None


def get_food_nutrition(meal_name):
    matched = match_food(meal_name)
    if matched:
        return {**matched, "matched": True}

    # Unknown food: vary slightly from name hash so uploads don't all look identical
    key = normalize_food_key(meal_name)
    seed = sum(ord(c) for c in key) or 100
    base = DEFAULT_FOOD.copy()
    base["display_name"] = meal_name.replace("-", " ").replace("_", " ").title()
    base["calories"] = 280 + (seed % 220)
    base["protein"] = 8 + (seed % 18)
    base["carbs"] = 25 + (seed % 45)
    base["fat"] = 8 + (seed % 20)
    base["fiber"] = 2 + (seed % 8)
    base["matched"] = False
    return base


def build_tip_of_day(food_data, conditions):
    tags = set(food_data.get("tags", []))
    if "leafy_greens" in tags:
        return food_data["tip"]
    if "high_sugar" in tags or "dessert" in tags:
        if "diabetes" in conditions:
            return "This is a high-sugar item — keep portions very small and monitor blood glucose if advised by your doctor."
        return food_data["tip"]
    if "fried" in tags:
        return food_data["tip"]
    return food_data["tip"]


def build_improvements(food_data, stage_improvements):
    food_improvements = food_data.get("improvements", [])
    if food_improvements:
        return food_improvements[:3]
    return stage_improvements[:3]


def filter_condition_tips(conditions, food_data):
    tips = []
    tags = set(food_data.get("tags", []))
    for condition in conditions:
        for tip in CONDITION_GUIDANCE.get(condition, []):
            if "leafy greens" in tip.lower() and "leafy_greens" in tags:
                tips.append("You already have leafy greens in this meal — focus on portion size and low-sodium preparation.")
            elif "spinach" in tip.lower() and "leafy_greens" in tags:
                tips.append("Spinach is already in this dish — add vitamin C (lemon) to support iron absorption.")
            elif "deep-fried" in tip.lower() and "fried" in tags:
                tips.append("This item is fried — enjoy occasionally and choose grilled or steamed options more often.")
            elif "beverage" in tags and condition == "hypertension":
                tips.append("Limit caffeine and avoid extra sugar in coffee or tea — both can affect blood pressure.")
            elif "beverage" in tags and condition == "diabetes":
                tips.append("Drink coffee or tea without sugar to avoid blood sugar spikes.")
            elif "sweetened" in tip.lower() or "refined snacks" in tip.lower():
                if "high_sugar" in tags or "dessert" in tags:
                    tips.append("Limit added sugar today — this meal is already sweet; skip extra desserts.")
                else:
                    tips.append(tip)
            else:
                tips.append(tip)
        if condition in CONDITION_LABELS:
            pass
    return tips


def decode_image_from_request(data):
    """Load PIL Image from base64 string in JSON body."""
    image_b64 = data.get("image")
    if not image_b64:
        return None
    if "," in image_b64:
        image_b64 = image_b64.split(",", 1)[1]
    raw = base64.b64decode(image_b64)
    return Image.open(BytesIO(raw))


@app.get("/api/health")
def health():
    return jsonify({"status": "ok", "timestamp": datetime.utcnow().isoformat()})


@app.post("/api/profile")
def save_profile():
    data = request.get_json(silent=True) or {}
    required_fields = [
        "fullName",
        "age",
        "weight",
        "height",
        "biologicalSex",
        "activityLevel",
        "healthGoal",
        "lifeStage",
    ]

    missing = [field for field in required_fields if not data.get(field)]
    if missing:
        return jsonify({"error": f"Missing fields: {', '.join(missing)}"}), 400

    user_id = data.get("userId") or data["fullName"].strip().lower().replace(" ", "-")
    profiles[user_id] = data
    return jsonify({"message": "Profile saved", "userId": user_id})


@app.post("/api/scan")
def analyze_food():
    data = request.get_json(silent=True) or {}
    life_stage = data.get("lifeStage", "normal-adults")
    activity_level = data.get("activityLevel", "moderately-active")
    health_goal = data.get("healthGoal", "maintenance")
    conditions = data.get("conditions", [])
    stage_data = LIFE_STAGE_GUIDANCE.get(life_stage, LIFE_STAGE_GUIDANCE["normal-adults"])

    detection_confidence = None
    meal_name = data.get("mealName", "Detected meal")

    image = decode_image_from_request(data)
    detection_method = None
    if image is not None:
        try:
            food_key, detection_confidence, detection_method = detect_food_from_image(image)
            meal_name = food_key
        except Exception as exc:
            return jsonify({"error": f"Could not analyze image: {exc}"}), 500

    food_data = get_food_nutrition(meal_name)
    display_name = food_data["display_name"]

    condition_tips = filter_condition_tips(conditions, food_data)
    condition_labels = []
    for condition in conditions:
        if condition in CONDITION_LABELS:
            condition_labels.append(CONDITION_LABELS[condition])

    if not condition_tips:
        condition_tips = ["No specific medical condition selected."]

    nutrient = {
        "calories": food_data["calories"],
        "protein": food_data["protein"],
        "carbs": food_data["carbs"],
        "fat": food_data["fat"],
        "fiber": food_data["fiber"],
    }

    tags = set(food_data.get("tags", []))
    if "beverage" in tags:
        recommended = ["Boiled eggs", "Fruit bowl", "Oats with nuts", "Sprouts salad"]
    else:
        recommended = stage_data["foods"]

    result = {
        "mealName": display_name,
        "calories": nutrient["calories"],
        "nutrientBreakdown": nutrient,
        "tipOfDay": build_tip_of_day(food_data, conditions),
        "lifeStageLabel": stage_data["label"],
        "lifeStageRecommendations": build_improvements(food_data, stage_data["improvements"]),
        "recommendedFoods": recommended,
        "activityLevelLabel": ACTIVITY_LABELS.get(activity_level, "Moderately active"),
        "healthGoalLabel": GOAL_LABELS.get(health_goal, "Maintenance"),
        "conditionTips": condition_tips[:6],
        "conditionLabels": condition_labels or ["General wellness"],
        "foodRecognized": food_data.get("matched", False),
        "detectionConfidence": round(detection_confidence * 100, 1) if detection_confidence else None,
        "detectedFromImage": image is not None,
        "detectionMethod": detection_method,
    }
    return jsonify(result)


if __name__ == "__main__":
    app.run(debug=True, port=5000)
