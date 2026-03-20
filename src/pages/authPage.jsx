import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signUp, signIn } from "../hooks/userAuth.js";

const FIREBASE_ERRORS = {
  "auth/email-already-in-use": "An account with this email already exists.",
  "auth/invalid-email": "Please enter a valid email address.",
  "auth/weak-password": "Password must be at least 6 characters.",
  "auth/user-not-found": "No account found with this email.",
  "auth/wrong-password": "Incorrect password. Please try again.",
  "auth/invalid-credential": "Invalid email or password.",
};

const inputStyle = {
  width: "100%",
  padding: "16px",
  marginBottom: "16px",
  background: "#333",
  border: "none",
  borderRadius: "4px",
  color: "#fff",
  fontSize: "16px",
  boxSizing: "border-box",
};
 
const btnStyle = {
  width: "100%",
  padding: "16px",
  background: "#e50914",
  border: "none",
  borderRadius: "4px",
  color: "#fff",
  fontSize: "16px",
  fontWeight: "700",
  cursor: "pointer",
};

const AuthPage = () => {
    const [isSignUp, setIsSignUp] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    
    async function handleSubmit(e) {
        e.preventDefault();
        setError("");
        setLoading(true);
    
        try {
            if (isSignUp) {
                await signUp(email, password);
            } else {
                await signIn(email, password);
            }
            navigate("/");
        } catch (err) {
            setError(FIREBASE_ERRORS[err.code] || "Something went wrong.");
        } finally {
            setLoading(false);
        }
    }
    return (
        <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#141414" }}>
            <div style={{ background: "#000", padding: "48px 40px", borderRadius: "8px", width: "100%", maxWidth: "400px" }}>
 
            <h1 style={{ color: "#fff", fontSize: "32px", fontWeight: "700", marginBottom: "28px" }}>
                {isSignUp ? "Sign Up" : "Sign In"}
            </h1>
 
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={inputStyle}
          />
 
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={inputStyle}
          />
 
          {error && (
            <p style={{ color: "#e87c03", fontSize: "13px", marginBottom: "16px" }}>{error}</p>
          )}
 
          <button type="submit" disabled={loading} style={btnStyle}>
            {loading ? "Please wait..." : isSignUp ? "Sign Up" : "Sign In"}
          </button>
        </form>
 
        <p style={{ color: "#737373", marginTop: "20px", fontSize: "14px" }}>
          {isSignUp ? "Already have an account? " : "New here? "}
          <button onClick={
            () => { setIsSignUp(!isSignUp); setError(""); }
            } 
            style={
                { background: "none", border: "none", color: "#fff", cursor: "pointer", fontWeight: "600", fontSize: "14px" }
            }>
            {isSignUp ? "Sign In" : "Sign Up"}
          </button>
        </p>
      </div>
    </div>
  );
}

export default AuthPage