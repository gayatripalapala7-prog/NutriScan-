import { useState } from "react";

const LIFE_STAGES = [
  { value: "children", label: "Child" },
  { value: "teenage", label: "Teenager" },
  { value: "normal-adults", label: "Adult" },
  { value: "pregnant-women", label: "Pregnant" },
  { value: "elderly", label: "Elderly" },
];

const GOALS = [
  { value: "weight-loss", label: "Weight Loss" },
  { value: "muscle-gain", label: "Muscle Gain" },
  { value: "maintenance", label: "Healthy Lifestyle" },
  { value: "improve-metabolism", label: "PCOS Management" },
];

const CONDITIONS = ["PCOS", "Diabetes", "Thyroid", "Hypertension", "Iron Deficiency"];

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [mode, setMode] = useState("login");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("Female");
  const [lifeStage, setLifeStage] = useState("normal-adults");
  const [healthGoal, setHealthGoal] = useState("weight-loss");
  const [conditions, setConditions] = useState([]);
  const [error, setError] = useState("");

  const isSignup = mode === "signup";

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");
    if (isSignup && !name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (isSignup && (!age.trim() || Number(age) <= 0)) {
      setError("Please enter a valid age.");
      return;
    }
    if (!email.trim() || !password.trim()) {
      setError("Please enter email and password.");
      return;
    }
    const payload = {
      email: email.trim(),
      fullName: name.trim() || email.split("@")[0],
      age: age.trim(),
      biologicalSex: gender,
      lifeStage,
      healthGoal,
      conditions,
    };
    onLogin(payload);
  };

  return (
    <div className="login-page">
      <div className="login-left">
        <div className="login-brand">
          <div className="login-logo">NS</div>
          <div>
            <h1>NutriScan</h1>
            <p>Nutrition at a Glance</p>
          </div>
        </div>
        <p className="login-tagline">
          Track, scan, eat healthy and achieve your goals — all in one smart nutrition dashboard.
        </p>
        <ul className="login-features">
          <li>📸 Scan food from photos instantly</li>
          <li>🎯 Personalized goals & health profiles</li>
          <li>🥗 Diet plans & healthy alternatives</li>
          <li>📊 Track calories, water & progress</li>
        </ul>
      </div>

      <div className="login-right">
        <form className="login-card" onSubmit={handleSubmit}>
          <div className="login-toggle">
            <button type="button" className={mode === "login" ? "active" : ""} onClick={() => setMode("login")}>Sign In</button>
            <button type="button" className={mode === "signup" ? "active" : ""} onClick={() => setMode("signup")}>Sign Up</button>
          </div>
          <h2>{isSignup ? "Join NutriScan" : "Welcome back"}</h2>
          <p className="login-sub">{isSignup ? "Enter a few details and get personalized nutrition guidance." : "Sign in to access your personalized dashboard."}</p>

          {isSignup && (
            <div className="signup-fields">
              <label className="login-field">
                <span>Full name</span>
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ananya Sharma" required />
              </label>
              <div className="split-grid">
                <label className="login-field">
                  <span>Age</span>
                  <input value={age} onChange={(e) => setAge(e.target.value)} placeholder="24" required />
                </label>
                <label className="login-field">
                  <span>Gender</span>
                  <select value={gender} onChange={(e) => setGender(e.target.value)}>
                    <option>Female</option>
                    <option>Male</option>
                  </select>
                </label>
              </div>
              <label className="login-field">
                <span>Life stage</span>
                <select value={lifeStage} onChange={(e) => setLifeStage(e.target.value)}>
                  {LIFE_STAGES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
                </select>
              </label>
              <label className="login-field">
                <span>Goal</span>
                <select value={healthGoal} onChange={(e) => setHealthGoal(e.target.value)}>
                  {GOALS.map(g => <option key={g.value} value={g.value}>{g.label}</option>)}
                </select>
              </label>
              <fieldset className="login-field login-conditions">
                <legend>Health conditions (optional)</legend>
                <div className="condition-grid">
                  {CONDITIONS.map(c => (
                    <label key={c} className="condition-option">
                      <input type="checkbox" value={c} checked={conditions.includes(c)} onChange={(e)=>{
                        const val = e.target.value;
                        setConditions(prev => prev.includes(val) ? prev.filter(x => x !== val) : [...prev, val]);
                      }} /> {c}
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>
          )}
          <label className="login-field">
            <span>Email</span>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" required />
          </label>
          <label className="login-field">
            <span>Password</span>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required />
          </label>

          {error && <p className="login-error">{error}</p>}

          <button className="login-btn" type="submit">
            {mode === "login" ? "Sign In" : "Sign Up"}
          </button>

          <p className="login-switch">
            {mode === "login" ? "New here? " : "Already have an account? "}
            <button type="button" onClick={() => setMode(mode === "login" ? "signup" : "login")}>
              {mode === "login" ? "Create account" : "Sign in"}
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}
