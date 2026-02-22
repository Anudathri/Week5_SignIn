import { useState } from "react";

function SignIn() {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (!email || !password) {
      setError("Please fill all fields");
    } else {
      setError("");
      alert(isSignup ? "Signup successful (demo)" : "Login successful (demo)");
    }
  };

  return (
    <div className="signin-wrapper">
      <div className={`signin-box ${error ? "shake" : ""}`}>
        
        {/* Tabs */}
        <div className="tabs">
          <span
            className={!isSignup ? "active" : ""}
            onClick={() => setIsSignup(false)}
          >
            Sign In
          </span>
          <span
            className={isSignup ? "active" : ""}
            onClick={() => setIsSignup(true)}
          >
            Sign Up
          </span>
        </div>

        <h2>{isSignup ? "Create Account" : "Welcome Back"}</h2>
        <p className="subtitle">
          {isSignup ? "Sign up to get started" : "Sign in to continue"}
        </p>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p className="error-text">{error}</p>}

        <button className="signin-btn" onClick={handleSubmit}>
          {isSignup ? "Sign Up" : "Sign In"}
        </button>

        {!isSignup && <p className="forgot">Forgot password?</p>}
      </div>
    </div>
  );
}

export default SignIn;
