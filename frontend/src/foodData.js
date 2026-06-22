/** Local food data + image detection when backend is offline. */

export const FOOD_DATABASE = {
  "palak paneer": {
    display_name: "Palak Paneer",
    calories: 298,
    protein: 14,
    carbs: 12,
    fat: 22,
    fiber: 5,
    tags: ["leafy_greens"],
    tip: "Great iron and protein from spinach and paneer. Pair with roti instead of extra rice to balance carbs.",
    improvements: [
      "You already get leafy greens here — focus on paneer portion size.",
      "Add lemon on the side for better iron absorption.",
      "Use less cream when cooking at home.",
    ],
  },
  samosa: {
    display_name: "Samosa",
    calories: 308,
    protein: 6,
    carbs: 32,
    fat: 18,
    fiber: 3,
    tags: ["fried"],
    tip: "Samosa is energy-dense and fried. Enjoy occasionally and balance with lighter meals.",
    improvements: [
      "Limit to 1–2 pieces per serving.",
      "Try baked or air-fried samosa when possible.",
      "Add protein-rich dinner (dal, curd) to balance this snack.",
    ],
  },
  "gulab jamun": {
    display_name: "Gulab Jamun",
    calories: 387,
    protein: 5,
    carbs: 58,
    fat: 15,
    fiber: 1,
    tags: ["dessert", "high_sugar"],
    tip: "High in sugar — best as a small treat after a balanced meal.",
    improvements: [
      "Stick to 1–2 pieces and skip extra syrup.",
      "Avoid other sweets the same day.",
      "Take a short walk after eating.",
    ],
  },
  "dal rice": {
    display_name: "Dal and Rice",
    calories: 410,
    protein: 14,
    carbs: 68,
    fat: 8,
    fiber: 9,
    tags: ["balanced"],
    tip: "Solid balanced meal. Add a vegetable sabzi for extra micronutrients.",
    improvements: ["Try brown rice sometimes.", "Add a raw salad.", "Watch ghee on dal."],
  },
  idli: {
    display_name: "Idli",
    calories: 156,
    protein: 5,
    carbs: 30,
    fat: 1,
    fiber: 2,
    tags: ["steamed"],
    tip: "Light steamed option. Pair with sambar for protein and fiber.",
    improvements: ["Prefer sambar over heavy chutney.", "2–3 idlis is a good portion.", "Add milk or egg for extra protein."],
  },
  biryani: {
    display_name: "Biryani",
    calories: 520,
    protein: 22,
    carbs: 58,
    fat: 22,
    fiber: 4,
    tags: ["rice"],
    tip: "Calorie-dense meal. Share a portion if weight loss is your goal.",
    improvements: ["Add raita and salad.", "Skip sugary drinks with this meal.", "Choose veg or chicken biryani over fried variants."],
  },
  "grilled chicken salad": {
    display_name: "Grilled Chicken Salad",
    calories: 285,
    protein: 32,
    carbs: 12,
    fat: 12,
    fiber: 6,
    tags: ["high_protein", "leafy_greens"],
    tip: "Excellent protein and vegetables. Keep dressing light.",
    improvements: ["Add seeds in small amounts.", "You already have greens — vary vegetable colors.", "Drink water instead of sugary drinks."],
  },
  coffee: {
    display_name: "Coffee",
    calories: 52,
    protein: 2,
    carbs: 5,
    fat: 2,
    fiber: 0,
    tags: ["beverage", "caffeine", "low_calorie"],
    tip: "A plain or lightly milky coffee is low in calories. Skip extra sugar and syrups to keep it that way.",
    improvements: [
      "Avoid sugar or flavored syrups — they can push calories above 200 kcal.",
      "Pair coffee with a protein snack if you drink it instead of breakfast.",
      "Limit to 2–3 cups daily; excess caffeine can affect sleep and blood pressure.",
    ],
  },
  tea: {
    display_name: "Tea / Chai",
    calories: 86,
    protein: 2,
    carbs: 12,
    fat: 3,
    fiber: 0,
    tags: ["beverage", "caffeine"],
    tip: "Tea with moderate milk and less sugar keeps calories reasonable.",
    improvements: [
      "Use less sugar in chai.",
      "Skim milk lowers calories compared to full-fat milk.",
      "Enjoy with a small snack, not as a meal replacement.",
    ],
  },
  "curd rice": {
    display_name: "Curd Rice",
    calories: 340,
    protein: 10,
    carbs: 52,
    fat: 10,
    fiber: 3,
    tags: ["comfort_food", "dairy"],
    tip: "Curd rice is soothing and easy to digest. Use less salt and add vegetables for vitamins.",
    improvements: [
      "Mix in grated carrot or cucumber for extra fiber.",
      "Choose low-fat curd if you want a lighter meal.",
      "Enjoy with a side of fresh salad.",
    ],
  },
  dosa: {
    display_name: "Dosa",
    calories: 190,
    protein: 4,
    carbs: 18,
    fat: 8,
    fiber: 2,
    tags: ["south_indian", "fermented"],
    tip: "Dosa is a light option. Pair it with sambar and chutney for a balanced meal.",
    improvements: [
      "Prefer upma or sambar over heavy coconut chutney.",
      "Add a protein side dish like egg or paneer butter masala.",
      "Use minimal oil on the griddle when cooking.",
    ],
  },
  "filter coffee": {
    display_name: "Filter Coffee",
    calories: 70,
    protein: 2,
    carbs: 6,
    fat: 3,
    fiber: 0,
    tags: ["beverage", "caffeine"],
    tip: "Filter coffee can be moderate in calories with milk. Keep sugar low for a healthier cup.",
    improvements: [
      "Use skim milk and less sugar.",
      "Pair with a small fruit or nut snack instead of fried items.",
      "Drink in the morning or early afternoon to protect sleep.",
    ],
  },
  "fish curry": {
    display_name: "Fish Curry",
    calories: 310,
    protein: 24,
    carbs: 10,
    fat: 18,
    fiber: 2,
    tags: ["protein", "seafood"],
    tip: "Fish curry provides protein and omega-3 fats. Serve with a vegetable side.",
    improvements: [
      "Choose less creamy or coconut-heavy versions.",
      "Add fresh greens on the side.",
      "Prefer grilled fish if possible for lower fat.",
    ],
  },
  "fruit bowl": {
    display_name: "Fruit Bowl",
    calories: 170,
    protein: 3,
    carbs: 35,
    fat: 1,
    fiber: 6,
    tags: ["fruits", "healthy"],
    tip: "A fruit bowl is great for fiber and vitamins. Enjoy it as a snack or dessert.",
    improvements: [
      "Choose a variety of colors for more nutrients.",
      "Avoid added syrups or sweeteners.",
      "Add a spoonful of nuts for healthy fat and protein.",
    ],
  },
  halwa: {
    display_name: "Halwa",
    calories: 420,
    protein: 6,
    carbs: 60,
    fat: 18,
    fiber: 1,
    tags: ["dessert", "high_sugar"],
    tip: "Halwa is rich and sweet. Enjoy it as an occasional treat in small portions.",
    improvements: [
      "Limit to one small serving.",
      "Choose fruit-based desserts more often.",
      "Drink water after eating sweets to aid digestion.",
    ],
  },
  icecream: {
    display_name: "Ice Cream",
    calories: 210,
    protein: 3,
    carbs: 24,
    fat: 12,
    fiber: 0,
    tags: ["dessert", "cold"],
    tip: "Ice cream is a fun treat. Pick a small portion and avoid extra toppings.",
    improvements: [
      "Try a fruit-based frozen snack instead.",
      "Enjoy with fresh fruit on the side.",
      "Limit consumption to once or twice a week.",
    ],
  },
  manchurian: {
    display_name: "Manchurian",
    calories: 360,
    protein: 18,
    carbs: 32,
    fat: 18,
    fiber: 4,
    tags: ["indoor", "fried"],
    tip: "Manchurian is tasty but calorie-dense. Balance it with steamed rice and veggies.",
    improvements: [
      "Choose steamed or dry manchurian if available.",
      "Have extra salad on the side.",
      "Eat slowly to avoid overeating.",
    ],
  },
  juice: {
    display_name: "Mixed Fruit Juice",
    calories: 120,
    protein: 1,
    carbs: 28,
    fat: 0,
    fiber: 1,
    tags: ["beverage", "fruit", "juice"],
    tip: "Juice can be refreshing, but watch sugar content. Prefer whole fruit when possible.",
    improvements: [
      "Choose fresh pressed juice over sugary bottled drinks.",
      "Dilute with water if possible.",
      "Pair with a protein snack to balance it.",
    ],
  },
  "mango juice": {
    display_name: "Mango Juice",
    calories: 140,
    protein: 2,
    carbs: 33,
    fat: 1,
    fiber: 1,
    tags: ["beverage", "fruit", "juice"],
    tip: "Mango juice is sweet and refreshing. Enjoy it in moderation and without added sugar.",
    improvements: [
      "Drink in a small glass due to natural sugar content.",
      "Pair with a protein-rich snack for balance.",
      "Prefer whole mango or fruit salad when possible.",
    ],
  },
  "all types of juices": {
    display_name: "Fruit Juice",
    calories: 130,
    protein: 1,
    carbs: 30,
    fat: 0,
    fiber: 1,
    tags: ["beverage", "fruit", "juice"],
    tip: "Juice is hydrating but can be high in sugar. Keep portions small.",
    improvements: [
      "Dilute with water or ice.",
      "Choose whole fruit more often.",
      "Avoid added sweeteners.",
    ],
  },
  "bhel puri": {
    display_name: "Bhel Puri",
    calories: 210,
    protein: 5,
    carbs: 32,
    fat: 6,
    fiber: 4,
    tags: ["snack", "street_food"],
    tip: "Bhel puri is a light snack. Add extra vegetables and avoid too much sev.",
    improvements: [
      "Use more tomatoes, onions, and coriander.",
      "Limit fried sev and chutney portions.",
      "Enjoy with a squeeze of lemon for flavor.",
    ],
  },
  burger: {
    display_name: "Burger",
    calories: 520,
    protein: 20,
    carbs: 45,
    fat: 28,
    fiber: 4,
    tags: ["fast_food"],
    tip: "A burger can be calorie-dense. Choose grilled options and extra veggies.",
    improvements: [
      "Skip extra cheese and sauces.",
      "Pair with a salad instead of fries.",
      "Choose whole-grain buns if available.",
    ],
  },
  "potato chips": {
    display_name: "Potato Chips",
    calories: 500,
    protein: 6,
    carbs: 50,
    fat: 32,
    fiber: 3,
    tags: ["snack", "fried"],
    tip: "Potato chips are high in fat and salt. Limit the portion and choose healthier snacks if possible.",
    improvements: [
      "Switch to roasted nuts or baked crackers.",
      "Have a small portion with a salad or vegetable sticks.",
      "Avoid eating directly from the bag to control portion size.",
    ],
  },
  salad: {
    display_name: "Salad",
    calories: 120,
    protein: 4,
    carbs: 12,
    fat: 6,
    fiber: 5,
    tags: ["green", "healthy"],
    tip: "Salad is a great choice. Add a source of protein and light dressing for balance.",
    improvements: [
      "Use dressing sparingly.",
      "Add seeds or lean protein to stay full longer.",
      "Vary the vegetables for different nutrients.",
    ],
  },
};

const GOAL_LABELS = {
  "weight-loss": "Weight loss",
  "muscle-gain": "Muscle gain",
  maintenance: "Maintenance",
  "improve-metabolism": "Improve metabolism",
};

const ACTIVITY_LABELS = {
  sedentary: "Sedentary",
  "normal-routine": "Normal routine",
  "lightly-active": "Lightly active",
  "moderately-active": "Moderately active",
  "very-active": "Very active",
};

const HEALTHY_ALTERNATIVES = {
  coffee: ["Boiled eggs", "Greek yogurt", "Warm lemon water"],
  tea: ["Herbal tea", "Fruit bowl", "Warm lemon water"],
  "mango juice": ["Fruit bowl", "Greek yogurt", "Coconut water"],
  juice: ["Whole fruit", "Nuts and seeds", "Water with lemon"],
  "all types of juices": ["Whole fruit", "Mixed fruit bowl", "Roasted makhana"],
  dosa: ["Idli with sambar", "Vegetable uttapam", "Moong dal chilla"],
  "curd rice": ["Mixed veg salad", "Sprouts salad", "Raita"],
  "palak paneer": ["Grilled paneer salad", "Moong dal", "Roti"],
  samosa: ["Roasted chickpeas", "Baked vegetable cutlet", "Fruit bowl"],
  "gulab jamun": ["Fruit salad", "Greek yogurt parfait", "Roasted nuts"],
  "dal rice": ["Vegetable pulao", "Mixed veg salad", "Raita"],
  biryani: ["Grilled veggies", "Cucumber raita", "Clear soup"],
  "grilled chicken salad": ["Quinoa bowl", "Steamed veggies", "Roasted nuts"],
  "filter coffee": ["Herbal tea", "Warm water with lemon", "Fruit bowl"],
  "fish curry": ["Grilled fish", "Steamed vegetables", "Plain rice"],
  "fruit bowl": ["Greek yogurt", "Mixed nuts", "Coconut water"],
  halwa: ["Fruit salad", "Roasted seeds", "Warm milk"],
  icecream: ["Frozen banana", "Fruit sorbet", "Low-fat yogurt"],
  manchurian: ["Stir-fried veggies", "Brown rice", "Clear soup"],
  "potato chips": ["Roasted nuts", "Veg sticks with hummus", "Popcorn"],
  salad: ["Add lean protein", "Sprouts bowl", "Whole grain toast"],
  "bhel puri": ["Sprouts salad", "Roasted lentils", "Mixed vegetable chaat"],
  burger: ["Grilled chicken wrap", "Salad bowl", "Whole grain sandwich"],
};

const YOGA_POSES = {
  digestion: [
    { name: "Ardha Matsyendrasana (Seated Twist)", benefit: "Aids digestion and relieves bloating", duration: "1-2 min" },
    { name: "Pawanmuktasana (Wind-Relieving Pose)", benefit: "Releases trapped gas, supports digestion", duration: "1-2 min" },
    { name: "Supta Baddha Konasana (Reclining Bound Angle)", benefit: "Gentle relaxation and digestion", duration: "2-4 min" },
  ],
  diabetes: [
    { name: "Vajrasana (Thunderbolt Pose)", benefit: "Improves digestion and insulin sensitivity", duration: "3-5 min" },
    { name: "Ardha Matsyendrasana (Seated Twist)", benefit: "Stimulates abdominal organs", duration: "1-2 min" },
    { name: "Setu Bandhasana (Bridge)", benefit: "Boosts circulation and metabolism", duration: "1-2 min" },
  ],
  hypertension: [
    { name: "Baddha Konasana (Bound Angle)", benefit: "Calms the nervous system", duration: "2-4 min" },
    { name: "Viparita Karani (Legs-Up-The-Wall)", benefit: "Reduces stress and lowers blood pressure", duration: "5-10 min" },
    { name: "Balasana (Child's Pose)", benefit: "Relaxation and breath awareness", duration: "1-3 min" },
  ],
  pcod: [
    { name: "Baddha Konasana (Bound Angle)", benefit: "Supports pelvic blood flow", duration: "2-4 min" },
    { name: "Bhujangasana (Cobra)", benefit: "Stimulates the abdominal organs", duration: "30-60 sec" },
    { name: "Supta Baddha Konasana", benefit: "Relaxation and hormonal balance", duration: "2-4 min" },
  ],
  asthma: [
    { name: "Matsyasana (Fish Pose)", benefit: "Opens the chest and improves breathing", duration: "30-90 sec" },
    { name: "Anulom Vilom (Alternate Nostril Breathing)", benefit: "Improves lung capacity and breath control", duration: "3-5 min" },
    { name: "Bhujangasana (Cobra)", benefit: "Chest opening and breathing support", duration: "30-60 sec" },
  ],
  obesity: [
    { name: "Surya Namaskar (Sun Salutation)", benefit: "Full body movement to boost metabolism", duration: "5-10 min" },
    { name: "Trikonasana (Triangle Pose)", benefit: "Tones core and aids digestion", duration: "1-2 min" },
    { name: "Vasisthasana (Side Plank)", benefit: "Strengthens core", duration: "30-60 sec" },
  ],
  acidity: [
    { name: "Pawanmuktasana (Wind-Relieving Pose)", benefit: "Eases gas and acidity", duration: "1-2 min" },
    { name: "Marjaryasana/Bitilasana (Cat-Cow)", benefit: "Gentle spinal movement aiding digestion", duration: "1-2 min" },
    { name: "Supta Matsyendrasana (Reclining Twist)", benefit: "Relaxes abdomen", duration: "1-2 min" },
  ],
  back_pain: [
    { name: "Bhujangasana (Cobra)", benefit: "Strengthens the back muscles", duration: "30-60 sec" },
    { name: "Balasana (Child's Pose)", benefit: "Gentle stretch and relief for the lower back", duration: "1-3 min" },
    { name: "Setu Bandhasana (Bridge)", benefit: "Stretches front body and strengthens back", duration: "1-2 min" },
  ],
  poor_sleep: [
    { name: "Viparita Karani (Legs-Up-The-Wall)", benefit: "Calms the mind and relaxes the body", duration: "5-10 min" },
    { name: "Supta Baddha Konasana (Reclining Bound Angle)", benefit: "Relaxation before sleep", duration: "5-10 min" },
    { name: "Savasana (Corpse Pose)", benefit: "Deep relaxation and stress release", duration: "5-10 min" },
  ],
  general: [
    { name: "Tadasana (Mountain Pose)", benefit: "Improves posture and balance", duration: "30-60 sec" },
    { name: "Vrikshasana (Tree Pose)", benefit: "Balance and focus", duration: "30-60 sec" },
    { name: "Trikonasana (Triangle)", benefit: "Stretches the sides and improves digestion", duration: "1-2 min" },
  ],
  pregnancy_safe: [
    { name: "Baddha Konasana (Bound Angle)", benefit: "Opens hips and is gentle for pregnancy", duration: "2-4 min" },
    { name: "Marjaryasana/Bitilasana (Cat-Cow)", benefit: "Spinal mobility and gentle core work", duration: "1-3 min" },
    { name: "Supta Baddha Konasana (with support)", benefit: "Gentle relaxation and pelvic opening", duration: "2-5 min" },
  ],
};

function suggestYogaPoses(foodKey, profile) {
  const suggestions = [];

  const FOOD_POSE_EXACT = {
    "palak paneer": [
      YOGA_POSES.general[0],
      YOGA_POSES.general[2],
      YOGA_POSES.digestion[0],
    ],
    samosa: [
      YOGA_POSES.digestion[0],
      YOGA_POSES.digestion[2],
      YOGA_POSES.general[1],
    ],
    "gulab jamun": [
      YOGA_POSES.general[1],
      YOGA_POSES.digestion[1],
      YOGA_POSES.poor_sleep[2],
    ],
    "dal rice": [
      YOGA_POSES.general[0],
      YOGA_POSES.general[2],
      YOGA_POSES.digestion[0],
    ],
    idli: [
      YOGA_POSES.general[2],
      YOGA_POSES.digestion[1],
      YOGA_POSES.general[0],
    ],
    biryani: [
      YOGA_POSES.digestion[0],
      YOGA_POSES.digestion[2],
      YOGA_POSES.poor_sleep[0],
    ],
    "grilled chicken salad": [
      YOGA_POSES.general[0],
      YOGA_POSES.general[1],
      YOGA_POSES.general[2],
    ],
    coffee: [
      YOGA_POSES.poor_sleep[0],
      YOGA_POSES.general[1],
      YOGA_POSES.digestion[0],
    ],
    tea: [
      YOGA_POSES.poor_sleep[1],
      YOGA_POSES.general[2],
      YOGA_POSES.digestion[1],
    ],
    "curd rice": [
      YOGA_POSES.digestion[1],
      YOGA_POSES.general[0],
      YOGA_POSES.general[2],
    ],
    dosa: [
      YOGA_POSES.digestion[2],
      YOGA_POSES.general[2],
      YOGA_POSES.digestion[1],
    ],
    "filter coffee": [
      YOGA_POSES.poor_sleep[0],
      YOGA_POSES.digestion[1],
      YOGA_POSES.general[0],
    ],
    "fish curry": [
      YOGA_POSES.digestion[2],
      YOGA_POSES.general[1],
      YOGA_POSES.general[0],
    ],
    "fruit bowl": [
      YOGA_POSES.general[1],
      YOGA_POSES.general[0],
      YOGA_POSES.digestion[0],
    ],
    halwa: [
      YOGA_POSES.digestion[0],
      YOGA_POSES.poor_sleep[2],
      YOGA_POSES.general[1],
    ],
    icecream: [
      YOGA_POSES.digestion[1],
      YOGA_POSES.general[2],
      YOGA_POSES.poor_sleep[0],
    ],
    manchurian: [
      YOGA_POSES.digestion[2],
      YOGA_POSES.poor_sleep[2],
      YOGA_POSES.general[1],
    ],
    juice: [
      YOGA_POSES.digestion[1],
      YOGA_POSES.general[2],
      YOGA_POSES.general[0],
    ],
    "mango juice": [
      YOGA_POSES.digestion[0],
      YOGA_POSES.general[1],
      YOGA_POSES.general[0],
    ],
    "all types of juices": [
      YOGA_POSES.digestion[1],
      YOGA_POSES.general[2],
      YOGA_POSES.general[0],
    ],
    "bhel puri": [
      YOGA_POSES.digestion[1],
      YOGA_POSES.general[1],
      YOGA_POSES.poor_sleep[1],
    ],
    burger: [
      YOGA_POSES.digestion[0],
      YOGA_POSES.digestion[2],
      YOGA_POSES.general[0],
    ],
    "potato chips": [
      YOGA_POSES.digestion[0],
      YOGA_POSES.general[2],
      YOGA_POSES.poor_sleep[1],
    ],
    salad: [
      YOGA_POSES.general[0],
      YOGA_POSES.general[1],
      YOGA_POSES.digestion[0],
    ],
  };

  const FOOD_POSE_MAP = {
    biryani: "digestion",
    burger: "digestion",
    samosa: "digestion",
    halwa: "digestion",
    manchurian: "digestion",
    "fruit bowl": "general",
    salad: "general",
    "grilled chicken salad": "general",
    dosa: "digestion",
    "curd rice": "digestion",
    juice: "digestion",
    "mango juice": "digestion",
    tea: "poor_sleep",
    coffee: "poor_sleep",
    "filter coffee": "poor_sleep",
  };

  if (FOOD_POSE_EXACT[foodKey]) {
    suggestions.push(...FOOD_POSE_EXACT[foodKey]);
  } else if (FOOD_POSE_MAP[foodKey] && YOGA_POSES[FOOD_POSE_MAP[foodKey]]) {
    suggestions.push(...YOGA_POSES[FOOD_POSE_MAP[foodKey]]);
  }

  const conditions = (profile.conditions || []).map((c) => c.toLowerCase().replace(/\s+/g, "_") );
  for (let cond of conditions) {
    if (cond === "pcos") cond = "pcod";
    if (YOGA_POSES[cond]) suggestions.push(...YOGA_POSES[cond]);
  }

  const heavyFoods = ["biryani", "burger", "samosa", "halwa", "manchurian"];
  const beverageFoods = ["tea", "coffee", "filter coffee", "juice", "mango juice", "all types of juices"];
  if (suggestions.length === 0) {
    if (heavyFoods.includes(foodKey)) {
      suggestions.push(...YOGA_POSES.digestion);
    } else if (beverageFoods.includes(foodKey)) {
      suggestions.push({ name: "Sip warm water and try gentle twists", benefit: "Aids digestion after beverages", duration: "1-2 min" });
    }
  }

  if (profile.lifeStage === "elderly") {
    suggestions.unshift(...YOGA_POSES.poor_sleep.slice(0, 1));
  }
  if (profile.lifeStage === "pregnant-women") {
    return YOGA_POSES.pregnancy_safe.concat(suggestions).slice(0, 5);
  }

  if (suggestions.length === 0) suggestions.push(...YOGA_POSES.general);

  const seen = new Set();
  const out = [];
  for (const p of suggestions) {
    if (!seen.has(p.name)) {
      out.push(p);
      seen.add(p.name);
    }
    if (out.length >= 5) break;
  }
  return out;
}

function detectFromPixels(imageData, width, height) {
  let green = 0;
  let golden = 0;
  let brown = 0;
  let white = 0;
  let orange = 0;
  let latte = 0;
  let darkBrown = 0;
  const total = width * height;

  for (let i = 0; i < imageData.length; i += 4) {
    const r = imageData[i];
    const g = imageData[i + 1];
    const b = imageData[i + 2];
    if (g > r + 25 && g > b + 15 && g > 80) green += 1;
    if (r > 180 && g > 140 && b < 100) golden += 1;
    if (r > 60 && r < 160 && g < 100 && b < 80) brown += 1;
    if (r > 200 && g > 200 && b > 200) white += 1;
    if (r > 160 && g > 80 && g < 150 && b < 80) orange += 1;
    if (r > 100 && r < 210 && g > 80 && g < 170 && b > 50 && b < 140 && r > b) latte += 1;
    if (r < 80 && g < 60 && b < 50) darkBrown += 1;
  }

  const ratio = (n) => n / total;
  const c = {
    green: ratio(green),
    golden: ratio(golden),
    brown: ratio(brown),
    white: ratio(white),
    orange: ratio(orange),
    latte: ratio(latte),
    darkBrown: ratio(darkBrown),
  };

  const coffeeScore = c.darkBrown * 4 + c.latte * 3.5 + c.brown * 2 - c.green * 3;
  const teaScore = c.golden * 2.5 + c.orange * 1.5 + c.brown * 1.2 - c.green * 2.2;
  const idliScore = c.brown < 0.12 && c.latte < 0.15 ? c.white * 3 : c.white * 0.5;
  const isFruitBowl = c.green > 0.22 && c.orange > 0.12 && c.white > 0.12 && c.darkBrown < 0.18;
  if (isFruitBowl) {
    return "fruit bowl";
  }

  const isMangoJuice = c.orange > 0.26 && c.white > 0.14 && c.darkBrown < 0.08 && c.green < 0.20;
  if (isMangoJuice) {
    return "mango juice";
  }

  const isJuice = c.orange > 0.22 && c.white > 0.10 && c.green < 0.18 && c.darkBrown < 0.10 && c.latte < 0.18;
  if (isJuice) {
    return "juice";
  }

  const isDosa = c.white > 0.14 && c.green > 0.18 && c.orange > 0.12 && c.brown > 0.10;
  if (isDosa) {
    return "dosa";
  }

  const isCurdRice = c.white > 0.24 && c.green > 0.12 && c.orange < 0.14;
  if (isCurdRice) {
    return "curd rice";
  }

  const isBiryani = c.orange > 0.20 && c.brown > 0.16 && c.white > 0.10 && c.green < 0.14 && c.darkBrown < 0.16;
  if (isBiryani) {
    return "biryani";
  }

  const isFishCurry = c.brown > 0.18 && c.orange > 0.18 && c.green < 0.16 && c.white > 0.08;
  if (isFishCurry) {
    return "fish curry";
  }

  const isCoffee = c.darkBrown > 0.18 && c.latte > 0.16 && c.green < 0.12 && c.orange < 0.16;
  if (isCoffee) {
    return "coffee";
  }

  const isFilterCoffee = c.darkBrown > 0.14 && c.latte > 0.18 && c.orange < 0.18 && c.green < 0.14;
  if (isFilterCoffee) {
    return "filter coffee";
  }

  const isTea = c.golden > 0.20 && c.orange > 0.12 && c.green < 0.12 && c.darkBrown < 0.14;
  if (isTea) {
    return "tea";
  }

  const scores = {
    coffee: coffeeScore,
    tea: teaScore,
    "palak paneer": c.green * 3.5,
    samosa: c.golden * 2.8 + c.orange * 1.2,
    "gulab jamun": c.brown * 2 - c.latte * 1.5,
    idli: idliScore,
    "dal rice": c.white * 1.2 + c.orange,
    biryani: c.orange * 1.8 + c.brown * 0.6,
    "grilled chicken salad": c.green * 1.5,
    "curd rice": c.white * 1.4 + c.orange * 0.4,
    dosa: c.white * 1.1 + c.orange * 0.9,
    "filter coffee": coffeeScore,
    "fish curry": c.brown * 1.8 + c.orange * 0.8,
    "fruit bowl": c.green * 1.4 + c.orange * 0.6,
    halwa: c.golden * 2.6 + c.latte * 0.8,
    icecream: c.latte * 2.5 + c.white * 0.8,
    manchurian: c.brown * 1.8 + c.orange * 1.1,
    "potato chips": c.golden * 2 + c.brown * 0.8,
    salad: c.green * 2.5 + c.white * 0.5,
    "bhel puri": c.green * 1.2 + c.golden * 1.4 + c.orange * 0.7,
    burger: c.brown * 2.6 + c.darkBrown * 1.1 + c.orange * 0.8,
    juice: c.orange * 2 + c.white * 0.8,
    "mango juice": c.orange * 2.2 + c.white * 1.0 - c.brown * 1.2,
    "all types of juices": c.orange * 2 + c.white * 0.9,
  };

  let foodKey = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
  const best = scores[foodKey];
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  if (best < 0.25 || (best - sorted[1][1] < 0.08 && c.latte + c.darkBrown > 0.1)) {
    // avoid forcing coffee/tea when detection is weak; prefer top candidate if it is not a beverage
    if (foodKey === "coffee" || foodKey === "tea") {
      const nextBest = sorted.find(([key]) => key !== "coffee" && key !== "tea");
      if (nextBest && nextBest[1] > 0.2) {
        foodKey = nextBest[0];
      }
    }
  }
  return foodKey;
}

export function analyzeImageLocally(imageDataUrl, profile) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 120;
      canvas.height = 120;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, 120, 120);
      const { data } = ctx.getImageData(0, 0, 120, 120);
      const foodKey = detectFromPixels(data, 120, 120);
      const food = FOOD_DATABASE[foodKey];
      resolve(buildLocalScanResult(food, profile, 72, foodKey));
    };
    img.onerror = reject;
    img.src = imageDataUrl;
  });
}

function buildConditionTips(food, conditions) {
  const tags = new Set(food.tags || []);
  const tips = [];
  for (const condition of conditions) {
    if (condition === "hypertension" && tags.has("beverage")) {
      tips.push("Limit caffeine and avoid extra sugar in coffee or tea — both can affect blood pressure.");
    } else if (condition === "diabetes" && tags.has("beverage")) {
      tips.push("Drink coffee or tea without sugar to avoid blood sugar spikes.");
    } else if (condition === "pcos" && tags.has("beverage")) {
      tips.push("Skip sugary coffee drinks; black or lightly milky coffee is a better choice.");
    } else {
      tips.push(`Follow your doctor's advice for ${condition} alongside these general tips.`);
    }
  }
  return tips.length ? tips : ["No specific medical condition selected."];
}

function buildLocalScanResult(food, profile, confidence, foodKey) {
  const isBeverage = (food.tags || []).includes("beverage");
  const alternatives = HEALTHY_ALTERNATIVES[foodKey] ||
    (isBeverage
      ? ["Boiled eggs", "Fruit bowl", "Oats with nuts"]
      : ["Dal and rice", "Mixed salad", "Seasonal fruit bowl"]);
  return {
    mealName: food.display_name,
    calories: food.calories,
    nutrientBreakdown: {
      calories: food.calories,
      protein: food.protein,
      carbs: food.carbs,
      fat: food.fat,
      fiber: food.fiber,
    },
    tipOfDay: food.tip,
    lifeStageRecommendations: food.improvements,
    recommendedFoods: alternatives,
    healthyAlternative: alternatives[0],
    healthGoalLabel: GOAL_LABELS[profile.healthGoal] || "Maintenance",
    activityLevelLabel: ACTIVITY_LABELS[profile.activityLevel] || "Normal routine",
    conditionTips: buildConditionTips(food, profile.conditions),
    conditionLabels: profile.conditions.length ? profile.conditions : ["General wellness"],
    detectedFromImage: true,
    detectionConfidence: confidence,
    offlineMode: true,
    suggestedYogaPoses: suggestYogaPoses(foodKey, profile),
  };
}
