import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { validateLogin } from "./loginService";
import { login } from "./auth";

import "./Login.css";

const TECH_TAGS = [
    "Java", "React", "SQL", "Spring", "Hibernate",
    "JSX", "JDBC", "PL/SQL", "JPA", "Servlets",
    "Hooks", "REST", "Maven", "OOP", "Streams",
];

function Login() {
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [remember, setRemember] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        // Small delay for UX feel
        await new Promise((r) => setTimeout(r, 600));

        const success = validateLogin(username, password);

        if (success) {
            login();
            navigate("/");
        } else {
            setError("Invalid username or password. Please try again.");
            setLoading(false);
        }
    };

    return (
        <div className="loginPage">

            {/* Floating tech tags in background */}
            <div className="bgTags" aria-hidden="true">
                {TECH_TAGS.map((tag, i) => (
                    <span
                        key={tag}
                        className="bgTag"
                        style={{
                            "--delay": `${(i * 1.3) % 9}s`,
                            "--duration": `${14 + (i * 1.7) % 10}s`,
                            "--left": `${(i * 6.5) % 95}%`,
                            "--size": `${11 + (i * 1.1) % 5}px`,
                        }}
                    >
                        {tag}
                    </span>
                ))}
            </div>

            {/* Glow orbs */}
            <div className="orb orb1" aria-hidden="true" />
            <div className="orb orb2" aria-hidden="true" />

            {/* Card */}
            <div className="glassCard">

                {/* Logo */}
                <div className="logoArea">
                    <div className="logoIcon">📚</div>
                    <div className="logoText">
                        <h1>Pravin Notes</h1>
                        <p className="subtitle">Personal Learning Hub</p>
                    </div>
                </div>

                <div className="divider" />

                <form onSubmit={handleLogin} noValidate>

                    {/* Username */}
                    <div className="inputGroup">
                        <label htmlFor="username">
                            <span className="labelIcon">👤</span> Username
                        </label>
                        <div className="inputWrap">
                            <input
                                id="username"
                                type="text"
                                placeholder="Enter your username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                autoComplete="username"
                                required
                            />
                        </div>
                    </div>

                    {/* Password */}
                    <div className="inputGroup">
                        <label htmlFor="password">
                            <span className="labelIcon">🔒</span> Password
                        </label>
                        <div className="inputWrap passwordBox">
                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                autoComplete="current-password"
                                required
                            />
                            <button
                                type="button"
                                className="eyeBtn"
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? "🙈" : "👁️"}
                            </button>
                        </div>
                    </div>

                    {/* Remember + Forgot row */}
                    <div className="rememberRow">
                        <label className="rememberLabel">
                            <input
                                type="checkbox"
                                checked={remember}
                                onChange={() => setRemember(!remember)}
                            />
                            <span className="checkmark" />
                            Remember me
                        </label>
                        <button type="button" className="forgotBtn">
                            Forgot password?
                        </button>
                    </div>

                    {/* Error */}
                    {error && (
                        <div className="errorBox" role="alert">
                            <span>⚠️</span> {error}
                        </div>
                    )}

                    {/* Submit */}
                    <button
                        type="submit"
                        className={`loginBtn ${loading ? "loading" : ""}`}
                        disabled={loading}
                    >
                        {loading ? (
                            <span className="spinnerWrap">
                                <span className="spinner" /> Signing in…
                            </span>
                        ) : (
                            <>Sign In <span className="btnArrow">→</span></>
                        )}
                    </button>

                </form>

                {/* Footer tags */}
                <div className="footerTags">
                    {["Java", "Spring", "React", "SQL", "Hibernate"].map((t) => (
                        <span key={t} className="footerTag">{t}</span>
                    ))}
                </div>

            </div>
        </div>
    );
}

export default Login;