import { useEffect, useRef, useState } from "react";
import { analyzeImageLocally } from "../foodData";

const API_BASE = "/api";

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: "📊" },
  { id: "profile", label: "Health Profile", icon: "👤" },
  { id: "scanner", label: "Food Scanner", icon: "📷" },
  { id: "diet", label: "Diet Plan", icon: "🥗" },
  { id: "recipes", label: "Healthy Recipes", icon: "📖" },
  { id: "tracker", label: "Health Tracker", icon: "❤️" },
];

const LIFE_STAGES = [
  { value: "children", label: "Child", icon: "👶" },
  { value: "teenage", label: "Teenager", icon: "🧑" },
  { value: "normal-adults", label: "Adult", icon: "👩" },
  { value: "pregnant-women", label: "Pregnant Woman", icon: "🤰" },
  { value: "elderly", label: "Elderly", icon: "👴" },
];

const GOALS = [
  { value: "weight-loss", label: "Weight Loss" },
  { value: "muscle-gain", label: "Muscle Gain" },
  { value: "maintenance", label: "Healthy Lifestyle" },
  { value: "improve-metabolism", label: "PCOS Management" },
];

const CONDITIONS = ["PCOS", "Diabetes", "Thyroid", "Hypertension", "Iron Deficiency"];

const MEALS = [
  { time: "Breakfast", food: "Oats + Fruits + Nuts", kcal: 320 },
  { time: "Lunch", food: "Dal + Brown Rice + Salad", kcal: 480 },
  { time: "Evening Snack", food: "Sprouts Chaat", kcal: 150 },
  { time: "Dinner", food: "Grilled Paneer + Veggies", kcal: 380 },
];

const RECIPES = [
  { name: "Moong Dal Soup", time: "20 min", kcal: 180 },
  { name: "Quinoa Veg Salad", time: "15 min", kcal: 220 },
  { name: "Spinach Smoothie", time: "10 min", kcal: 140 },
];

function compressImage(file, maxWidth = 900, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      let { width, height } = img;
      if (width > maxWidth) {
        height = Math.round((height * maxWidth) / width);
        width = maxWidth;
      }
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      canvas.getContext("2d").drawImage(img, 0, 0, width, height);
      resolve(canvas.toDataURL("image/jpeg", quality));
    };
    img.onerror = reject;
    img.src = url;
  });
}

export default function Dashboard({ user, onLogout }) {
  const [activeNav, setActiveNav] = useState("dashboard");
  const [profile, setProfile] = useState({
    fullName: user.fullName || "Ananya",
    age: user.age || "24",
    biologicalSex: user.biologicalSex || "Female",
    weight: user.weight || "58",
    height: user.height || "162",
    lifeStage: user.lifeStage || "normal-adults",
    healthGoal: user.healthGoal || "weight-loss",
    conditions: user.conditions || ["PCOS"],
    activityLevel: user.activityLevel || "normal-routine",
  });
  const [selectedConditions, setSelectedConditions] = useState(profile.conditions.length ? profile.conditions : ["PCOS"]);
  const [scanResult, setScanResult] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const notifications = [
    { id: 1, text: "Tip: Drink water before meals to support digestion." },
    { id: 2, text: "Reminder: Add a serving of vegetables to every meal." },
    { id: 3, text: "Health check: Balance carbs and protein for sustained energy." },
  ];
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedYoga, setSelectedYoga] = useState([]);
  const fileRef = useRef(null);

  function poseImageDataUrl(name) {
    const safe = name.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const svg = `<?xml version="1.0" encoding="utf-8"?>
      <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 160' width='320' height='160' preserveAspectRatio='xMidYMid meet'>
        <defs>
          <linearGradient id='g' x1='0' x2='1' y1='0' y2='1'>
            <stop offset='0' stop-color='%23f3f7ff'/>
            <stop offset='1' stop-color='%23e6efff'/>
          </linearGradient>
        </defs>
        <rect width='100%' height='100%' fill='url(%23g)' rx='8' />
        <text x='50%' y='50%' fill='%2302172a' font-size='14' font-family='Arial, Helvetica, Inter, sans-serif' text-anchor='middle' dominant-baseline='middle'>${safe}</text>
      </svg>`;
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  }

  function poseImageDataUrlFallback(name) {
    // create a small PNG via canvas as a robust fallback (works across browsers)
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 320;
      canvas.height = 160;
      const ctx = canvas.getContext('2d');
      // background gradient
      const g = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      g.addColorStop(0, '#f3f7ff');
      g.addColorStop(1, '#e6efff');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      // text
      ctx.fillStyle = '#02172a';
      ctx.font = '14px Inter, Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const safe = (name || '').replace(/\s+/g, ' ').trim();
      // wrap text if long
      const words = safe.split(' ');
      let line = '';
      const lines = [];
      for (let i = 0; i < words.length; i++) {
        const testLine = line + (line ? ' ' : '') + words[i];
        const metrics = ctx.measureText(testLine);
        if (metrics.width > 260 && line) { lines.push(line); line = words[i]; } else { line = testLine; }
      }
      if (line) lines.push(line);
      const startY = canvas.height / 2 - (lines.length - 1) * 9;
      for (let i = 0; i < lines.length; i++) {
        ctx.fillText(lines[i], canvas.width / 2, startY + i * 18);
      }
      return canvas.toDataURL('image/png');
    } catch (e) {
      return '';
    }
  }

  function getPosePreviewSvg(name) {
    const pose = (name || '').toLowerCase();
    const background = `<rect x="0" y="0" width="200" height="120" rx="20" fill="url(%23bg)" />`;
    const baseHead = `<circle cx="100" cy="30" r="14" fill="#fff"/>`;
    let silhouette = '';

    if (pose.includes('cobra') || pose.includes('bridge')) {
      silhouette = `
        <path d="M70 52 C82 50 102 48 118 56 C130 62 138 76 134 92 C130 108 112 118 96 118 C80 118 68 108 70 92 C72 76 80 64 92 60 Z" fill="#fff"/>
        <path d="M78 106 C88 114 112 114 122 106" stroke="#fff" stroke-width="10" stroke-linecap="round" fill="none"/>
      `;
    } else if (pose.includes('tree') || pose.includes('balance')) {
      silhouette = `
        <path d="M100 48 L100 96" stroke="#fff" stroke-width="14" stroke-linecap="round"/>
        <path d="M100 64 L78 88" stroke="#fff" stroke-width="12" stroke-linecap="round"/>
        <path d="M100 76 L122 92" stroke="#fff" stroke-width="12" stroke-linecap="round"/>
        <path d="M100 98 C92 118 102 118 108 100" stroke="#fff" stroke-width="12" stroke-linecap="round" fill="none"/>
      `;
    } else if (pose.includes('mountain')) {
      silhouette = `
        <path d="M100 48 L100 104" stroke="#fff" stroke-width="14" stroke-linecap="round"/>
        <path d="M100 56 L78 96" stroke="#fff" stroke-width="12" stroke-linecap="round"/>
        <path d="M100 56 L124 98" stroke="#fff" stroke-width="12" stroke-linecap="round"/>
        <path d="M92 108 C86 118 94 118 98 110" stroke="#fff" stroke-width="12" stroke-linecap="round" fill="none"/>
      `;
    } else if (pose.includes('twist') || pose.includes('wind')) {
      silhouette = `
        <path d="M100 48 L100 98" stroke="#fff" stroke-width="14" stroke-linecap="round"/>
        <path d="M100 60 L72 84" stroke="#fff" stroke-width="12" stroke-linecap="round"/>
        <path d="M100 68 L128 86" stroke="#fff" stroke-width="12" stroke-linecap="round"/>
        <path d="M100 98 L88 118" stroke="#fff" stroke-width="12" stroke-linecap="round"/>
        <path d="M100 98 L112 118" stroke="#fff" stroke-width="12" stroke-linecap="round"/>
      `;
    } else if (pose.includes('child')) {
      silhouette = `
        <path d="M80 68 C84 90 90 102 104 102 C118 102 124 90 128 72 C126 84 120 94 108 100 C96 104 84 96 80 82 Z" fill="#fff"/>
        <path d="M94 102 L94 118" stroke="#fff" stroke-width="10" stroke-linecap="round"/>
      `;
    } else if (pose.includes('triangle')) {
      silhouette = `
        <path d="M74 62 L108 60 L130 96" stroke="#fff" stroke-width="14" stroke-linecap="round"/>
        <path d="M108 60 L98 36" stroke="#fff" stroke-width="14" stroke-linecap="round"/>
        <path d="M108 64 L108 96" stroke="#fff" stroke-width="12" stroke-linecap="round"/>
      `;
    } else if (pose.includes('corpse') || pose.includes('savasana')) {
      silhouette = `
        <rect x="72" y="58" width="56" height="14" rx="7" fill="#fff"/>
        <path d="M86 72 L86 104" stroke="#fff" stroke-width="12" stroke-linecap="round"/>
        <path d="M114 72 L114 104" stroke="#fff" stroke-width="12" stroke-linecap="round"/>
        <path d="M86 108 C90 116 110 116 114 108" stroke="#fff" stroke-width="12" stroke-linecap="round" fill="none"/>
      `;
    } else {
      silhouette = `
        <path d="M100 48 L100 96" stroke="#fff" stroke-width="14" stroke-linecap="round"/>
        <path d="M100 60 L78 84" stroke="#fff" stroke-width="12" stroke-linecap="round"/>
        <path d="M100 60 L122 84" stroke="#fff" stroke-width="12" stroke-linecap="round"/>
        <path d="M90 96 L80 118" stroke="#fff" stroke-width="12" stroke-linecap="round"/>
        <path d="M110 96 L120 118" stroke="#fff" stroke-width="12" stroke-linecap="round"/>
      `;
    }

    const gradient = `
      <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0%" stop-color="#161e3f" />
        <stop offset="100%" stop-color="#5b3ee8" />
      </linearGradient>
    `;
    const svg = `<?xml version="1.0" encoding="UTF-8"?>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120" width="200" height="120">
        <defs>${gradient}</defs>
        ${background}
        ${baseHead}
        ${silhouette}
      </svg>`;

    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  function getPosePreviewStyle(name) {
    const colors = [
      ['#7b61ff', '#5c44ff'],
      ['#23c4ff', '#0078ff'],
      ['#33d1a8', '#0c9c6e'],
      ['#ff9c6f', '#ff5d2d'],
      ['#f46bf0', '#a53cff'],
      ['#ffcc67', '#ff9c2e'],
      ['#5fb1ff', '#3a7dff'],
    ];
    const hash = Array.from(name).reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const idx = hash % colors.length;
    return {
      background: `linear-gradient(135deg, ${colors[idx][0]}, ${colors[idx][1]})`,
      color: '#fff',
    };
  }

  function toggleYoga(poseName) {
    setSelectedYoga((s) => s.includes(poseName) ? s.filter(x => x !== poseName) : [...s, poseName]);
  }

  function saveSelectedPoses() {
    try {
      sessionStorage.setItem('nutriscan_selected_poses', JSON.stringify(selectedYoga));
      alert('Saved ' + selectedYoga.length + ' pose(s) to your session.');
    } catch (e) {
      console.error(e);
    }
  }

  useEffect(() => {
    if (!selectedImage) {
      setImagePreview("");
      return undefined;
    }
    const url = URL.createObjectURL(selectedImage);
    setImagePreview(url);
    return () => URL.revokeObjectURL(url);
  }, [selectedImage]);

  const toggleCondition = (c) => {
    setSelectedConditions((prev) =>
      prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]
    );
  };

  const updateProfile = () => {
    setProfile((p) => ({
      ...p,
      conditions: selectedConditions.map((c) => c.toLowerCase().replace(" ", "-")),
    }));
  };

  const scanFood = async () => {
    if (!selectedImage) {
      setError("Upload a food image first.");
      return;
    }
    setError("");
    setLoading(true);
    const conditions = selectedConditions.map((c) => c.toLowerCase().replace(/ /g, "-"));
    try {
      const imageDataUrl = await compressImage(selectedImage);
      const scanProfile = { ...profile, conditions };
      const payload = {
        lifeStage: profile.lifeStage,
        activityLevel: profile.activityLevel,
        healthGoal: profile.healthGoal,
        conditions,
        image: imageDataUrl,
      };
      let result;
      try {
        const res = await fetch(`${API_BASE}/scan`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        result = await res.json();
        if (!res.ok) throw new Error();
      } catch {
        result = await analyzeImageLocally(imageDataUrl, scanProfile);
      }
      setScanResult({ ...result, selectedImageUrl: imagePreview });
    } catch (e) {
      setError(e.message || "Scan failed.");
    } finally {
      setLoading(false);
    }
  };

  const caloriesLeft = scanResult
    ? Math.max(0, 2000 - scanResult.nutrientBreakdown.calories)
    : 350;

  const waterIntake = scanResult
    ? `${Math.min(8, Math.max(3, Math.round(scanResult.nutrientBreakdown.fiber / 2 + 5)))} / 8 Glasses`
    : "6/8 Glasses";

  const steps = scanResult ? 4500 + Math.round(scanResult.nutrientBreakdown.protein * 40) : 6245;

  const healthScore = scanResult
    ? Math.min(
        95,
        Math.round(
          60 + scanResult.nutrientBreakdown.fiber * 2 +
            Math.max(0, 10 - scanResult.nutrientBreakdown.fat) * 0.6 +
            Math.min(5, scanResult.nutrientBreakdown.protein * 0.2)
        )
      )
    : 82;

  const getHealthAdvice = () => {
    const stage = profile.lifeStage;
    const conditionNote = profile.conditions.length
      ? `For ${profile.conditions.join(", ")}, prefer whole grains, lean protein, and fresh veggies.`
      : "Choose balanced meals with vegetables, protein, and whole grains.";

    if (stage === "children") {
      return `Children need nutrient-rich plates with fruit, dairy, and protein. ${conditionNote}`;
    }
    if (stage === "teenage") {
      return `Teenagers benefit from balanced meals and regular snacks as they grow. ${conditionNote}`;
    }
    if (stage === "normal-adults") {
      return `Adults should focus on portion control, vegetables, and lean protein. ${conditionNote}`;
    }
    if (stage === "pregnant-women") {
      return `Pregnant women need iron, folate, and calcium-rich foods. ${conditionNote}`;
    }
    if (stage === "elderly") {
      return `Elderly users should choose easy-to-digest, nutrient-dense meals. ${conditionNote}`;
    }
    return conditionNote;
  };

  return (
    <div className="dash-app">
      <aside className="dash-sidebar">
        <div className="sidebar-brand">
          <div className="sidebar-logo">NS</div>
          <div>
            <h2>NutriScan</h2>
            <p>Nutrition at a Glance</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-item ${activeNav === item.id ? "active" : ""}`}
              onClick={() => setActiveNav(item.id)}
            >
              <span>{item.icon}</span> {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-user" onClick={() => setActiveNav("profile")}> 
          <div className="user-avatar">{profile.fullName[0]}</div>
          <div>
            <strong>{profile.fullName}</strong>
            <span>{profile.age} Years, {profile.biologicalSex}</span>
          </div>
        </div>
        <button type="button" className="view-profile-btn" onClick={() => setActiveNav("profile")}>View Profile</button>

        <p className="sidebar-quote">
          "Your health is an investment, not an expense. Small steps every day lead to big changes."
        </p>

        <button type="button" className="logout-btn" onClick={onLogout}>
          Log out
        </button>
      </aside>

      <main className="dash-main">
        <header className="dash-header">
          <div>
            <h1>Hello, {profile.fullName}! 👋</h1>
            <p>Track, Scan, Eat Healthy & Achieve Your Goals</p>
          </div>
          <div className="header-actions">
            <button type="button" className="notif-bell" onClick={() => setNotificationsOpen((open) => !open)}>
              🔔
            </button>
            <div className="header-avatar">{profile.fullName[0]}</div>
          </div>
          {notificationsOpen && (
            <div className="notification-panel">
              <h4>Notifications</h4>
              <ul>
                {notifications.map((note) => (
                  <li key={note.id}>{note.text}</li>
                ))}
              </ul>
            </div>
          )}
        </header>

        <div className="stats-bar">
          <div className="stat-card purple">
            <span>Health Score</span>
            <strong>{healthScore}/100</strong>
            <div className="mini-bar"><div style={{ width: `${healthScore}%` }} /></div>
          </div>
          <div className="stat-card">
            <span>🔥 Calories Left</span>
            <strong>{caloriesLeft} kcal</strong>
          </div>
          <div className="stat-card">
            <span>💧 Water Intake</span>
            <strong>{waterIntake}</strong>
          </div>
          <div className="stat-card">
            <span>👟 Steps</span>
            <strong>{steps.toLocaleString()}</strong>
          </div>
        </div>

        <div className="dash-grid">
          {/* Health Profile only when selected */}
          {activeNav === "profile" && (
            <section className="dash-card profile-card">
              <h3>Health Profile</h3>
              <div className="profile-summary">
                <strong>{profile.fullName}</strong>
                <div className="summary-row">{profile.age} yrs • {profile.biologicalSex} • {GOALS.find((g) => g.value === profile.healthGoal)?.label || "—"}</div>
                <div className="summary-conditions">{selectedConditions.length ? selectedConditions.join(", ") : "No conditions"}</div>
              </div>
              <div className="profile-details">
                <p><strong>Life Stage:</strong> {LIFE_STAGES.find((s) => s.value === profile.lifeStage)?.label || "Adult"}</p>
                <p><strong>Goal:</strong> {GOALS.find((g) => g.value === profile.healthGoal)?.label || "Healthy Lifestyle"}</p>
                <p><strong>Recommendation:</strong> {getHealthAdvice()}</p>
              </div>
            </section>
          )}

          {activeNav === "dashboard" && (
            <section className="dash-card welcome-card">
              <h3>Welcome to NutriScan</h3>
              <p>Select a panel from the left menu to scan food, view diet plans, recipes, tracker updates, or your health profile.</p>
            </section>
          )}

          {/* Food Scanner */}
          {activeNav === "scanner" && (
            <section className="dash-card scanner-card">
            <h3>Food Scanner</h3>
            <div className="upload-zone" onClick={() => fileRef.current?.click()}>
              {imagePreview ? (
                <img src={imagePreview} alt="Food" className="upload-preview" />
              ) : (
                <>
                  <span className="upload-icon">📷</span>
                  <p>Upload or Take a Photo of Your Food</p>
                  <small>JPG, PNG up to 10MB</small>
                </>
              )}
            </div>
            <input ref={fileRef} type="file" accept="image/*" capture="environment" hidden onChange={(e) => {
              const f = e.target.files?.[0];
              if (f?.type.startsWith("image/")) { setSelectedImage(f); setScanResult(null); setError(""); }
            }} />
            <button type="button" className="outline-btn" onClick={() => fileRef.current?.click()}>Use Camera</button>
            <button type="button" className="purple-btn" onClick={scanFood} disabled={loading}>
              {loading ? "Analyzing..." : "Scan Food"}
            </button>
            {error && <p className="scan-error">{error}</p>}
            </section>
          )}

          {/* Scan Result */}
          {activeNav === "scanner" && (
            <section className="dash-card result-card-dash">
            <h3>Scan Result</h3>
            {scanResult ? (
              <>
                <div className="detected-food">
                  {scanResult.selectedImageUrl && <img src={scanResult.selectedImageUrl} alt="" />}
                  <div>
                    <strong>{scanResult.mealName}</strong>
                    <span>{scanResult.nutrientBreakdown.calories} kcal</span>
                  </div>
                </div>
                <ul className="nutrition-list">
                  <li><span>Calories</span><strong>{scanResult.nutrientBreakdown.calories} kcal</strong></li>
                  <li><span>Protein</span><strong>{scanResult.nutrientBreakdown.protein}g</strong></li>
                  <li><span>Carbohydrates</span><strong>{scanResult.nutrientBreakdown.carbs}g</strong></li>
                  <li><span>Fats</span><strong>{scanResult.nutrientBreakdown.fat}g</strong></li>
                  <li><span>Fiber</span><strong>{scanResult.nutrientBreakdown.fiber}g</strong></li>
                </ul>
                <div className="warning-box">
                  {scanResult.tipOfDay}
                </div>
                <div className="alt-food">
                  <strong>Healthy Alternative</strong>
                  <p>{scanResult.healthyAlternative || scanResult.recommendedFoods?.[0] || "Mixed salad with protein"}</p>
                  <button type="button" className="green-btn">View Recipe</button>
                </div>
                {scanResult.suggestedYogaPoses && scanResult.suggestedYogaPoses.length > 0 && (
                  <div style={{ marginTop: 18 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong>Suggested Yoga Poses</strong>
                      <div>
                        <button type="button" className="outline-btn" onClick={() => setSelectedYoga(scanResult.suggestedYogaPoses.map(p => p.name))}>Select All</button>
                        <button type="button" className="green-btn" style={{ marginLeft: 8 }} onClick={saveSelectedPoses}>Save Selected</button>
                      </div>
                    </div>
                    <div className="yoga-grid" style={{ marginTop: 12 }}>
                      {scanResult.suggestedYogaPoses.map((p) => {
                        const selected = selectedYoga.includes(p.name);
                        return (
                          <div key={p.name} className={`yoga-thumb ${selected ? 'selected' : ''}`} onClick={() => toggleYoga(p.name)}>
                            <img className="pose-preview" src={getPosePreviewSvg(p.name)} alt={`${p.name} pose`} />
                            <div style={{ flex: 1 }}>
                              <strong style={{ display: 'block' }}>{p.name}</strong>
                              <small style={{ color: 'var(--muted)' }}>{p.benefit} · {p.duration}</small>
                            </div>
                            <div>
                              <button type="button" className="outline-btn">{selected ? 'Selected' : 'Try'}</button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <p className="empty-state">Scan a meal to see nutrition facts here.</p>
            )}
            </section>
          )}

          {/* Meal Plan */}
          {activeNav === "diet" && (
            <section className="dash-card meal-plan-card">
            <h3>Today's Meal Plan</h3>
            {MEALS.map((m) => (
              <div key={m.time} className="meal-row">
                <div>
                  <strong>{m.time}</strong>
                  <span>{m.food}</span>
                </div>
                <span className="meal-kcal">{m.kcal} kcal</span>
              </div>
            ))}
            <button type="button" className="green-btn full">View Full Diet Plan</button>
          </section>
          )}

          {/* Recipes */}
          {activeNav === "recipes" && (
            <section className="dash-card recipes-card">
            <h3>Recipes Planned For You</h3>
            <div className="recipe-row">
              {RECIPES.map((r) => (
                <div key={r.name} className="recipe-chip">
                  <strong>{r.name}</strong>
                  <span>{r.time} · {r.kcal} kcal</span>
                </div>
              ))}
            </div>
            <p className="recipe-note">Planned for your health goals & conditions.</p>
            </section>
          )}

          {/* Alternative comparison */}
          {activeNav === "scanner" && (
            <section className="dash-card alt-card">
            <h3>Unhealthy vs Healthy Alternative</h3>
            <div className="alt-compare">
              <div><span>You Ate</span><strong>{scanResult?.mealName || "—"}</strong></div>
              <span className="arrow">→</span>
              <div><span>Try Instead</span><strong>{scanResult?.healthyAlternative || scanResult?.recommendedFoods?.[0] || "Veg whole wheat wrap"}</strong></div>
            </div>
            <button type="button" className="green-btn">View Recipe</button>
            </section>
          )}

          {/* Goal Progress */}
          {activeNav === "tracker" && (
            <section className="dash-card progress-card">
            <h3>Goal Progress</h3>
            <p><strong>Weight Loss</strong> — 68 kg → 58 kg target</p>
            <div className="progress-bar"><div style={{ width: "56%" }} /></div>
            <span className="progress-pct">56% complete</span>
            <button type="button" className="green-btn full">View Full Progress</button>
            </section>
          )}
        </div>

        <footer className="wellness-tips">
          {["💧 Drink 2-3L water", "🚶 Walk 30 min", "🥦 Eat fruits & veggies", "😴 Sleep 7-8 hrs", "🧘 Yoga", "🚫 Avoid junk food"].map((t) => (
            <span key={t}>{t}</span>
          ))}
        </footer>
      </main>
    </div>
  );
}
