
import { useEffect, useState } from "react";
import "./App.css";


const API = import.meta.env.VITE_API_URL ;

// Safely handle JSON and HTML error responses
async function apiRequest(url, options = {}) {
    const response = await fetch(url, options);
    const contentType = response.headers.get("content-type") || "";

    let data;

    if (contentType.includes("application/json")) {
        data = await response.json();
    } else {
        const text = await response.text();
        throw new Error(
            `Server returned a non-JSON response (${response.status}). Check API URL: ${url}`
        );
    }

    if (!response.ok) {
        throw new Error(data.message || `Request failed (${response.status})`);
    }

    return data;
}

function App() {
    const [token, setToken] = useState(localStorage.getItem("token"));
    const [isLogin, setIsLogin] = useState(true);

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [resumes, setResumes] = useState([]);
    const [selectedResume, setSelectedResume] = useState(null);
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [analyzingId, setAnalyzingId] = useState(null);
    const [message, setMessage] = useState("");

    useEffect(() => {
        if (token) {
            fetchResumes();
        }
    }, [token]);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    // ================= AUTH =================

    const handleAuth = async (e) => {
        e.preventDefault();
        setMessage("");

        const endpoint = isLogin
            ? "/api/v1/auth/login"
            : "/api/v1/auth/signup";

        try {
            const data = await apiRequest(`${API}${endpoint}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(form)
            });

            if (isLogin) {
                if (!data.token) {
                    throw new Error("Login response did not contain a token.");
                }

                localStorage.setItem("token", data.token);
                setToken(data.token);
            } else {
                setMessage("Account created successfully. Please login.");
                setIsLogin(true);
                setForm({ name: "", email: "", password: "" });
            }
        } catch (error) {
            setMessage(error.message);
        }
    };

    // ================= RESUMES =================

    const fetchResumes = async () => {
        try {
            const data = await apiRequest(
                `${API}/api/v1/resumes/my-resumes`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setResumes(data.resumes || []);
        } catch (error) {
            console.error("Fetch resumes error:", error);
            setMessage(error.message);
        }
    };

    const uploadResume = async () => {
        if (!file) {
            setMessage("Please select a PDF resume.");
            return;
        }

        setLoading(true);
        setMessage("");

        const formData = new FormData();
        formData.append("resume", file);

        try {
            await apiRequest(`${API}/api/v1/resumes/upload`, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`
                },
                body: formData
            });

            setFile(null);

            const input = document.getElementById("resumeInput");
            if (input) input.value = "";

            setMessage("Resume uploaded successfully.");
            await fetchResumes();
        } catch (error) {
            console.error("Upload error:", error);
            setMessage(error.message);
        } finally {
            setLoading(false);
        }
    };

    // ================= AI ANALYSIS =================

    const analyzeResume = async (id) => {
        setLoading(true);
        setAnalyzingId(id);
        setMessage("");

        try {
            const data = await apiRequest(
                `${API}/api/v1/ai/resumes/${id}/analyze`,
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const resume = resumes.find((item) => item._id === id);

            if (resume) {
                setSelectedResume({
                    ...resume,
                    analysis: data.analysis
                });
            }

            setMessage("Resume analyzed successfully.");
            await fetchResumes();
        } catch (error) {
            console.error("Analysis error:", error);
            setMessage(error.message);
        } finally {
            setLoading(false);
            setAnalyzingId(null);
        }
    };

    // ================= LOGOUT =================

    const logout = () => {
        localStorage.removeItem("token");

        setToken(null);
        setResumes([]);
        setSelectedResume(null);
        setFile(null);
        setMessage("");
    };

    // ================= LOGIN / SIGNUP =================

    if (!token) {
        return (
            <div className="auth-page">
                <header className="auth-top">
                    <Logo />
                </header>

                <div className="auth-grid">
                    <section className="auth-hero">
                        <Cloud className="hero-cloud" />

                        <h2>Your resume, scored and ready</h2>
                        <p>
                            Upload once and get a clear score, honest feedback
                            and the skills to work on next.
                        </p>

                        <ul className="auth-points">
                            <li><span>✓</span> Score across 7 resume categories</li>
                            <li><span>✓</span> Missing skills and keyword gaps</li>
                            <li><span>✓</span> Roles that match your profile</li>
                        </ul>
                    </section>

                    <main className="auth-card">
                        <div className="auth-heading">
                            <h1>
                                {isLogin ? "Welcome back" : "Create your account"}
                            </h1>
                            <p>
                                {isLogin
                                    ? "Log in to analyze your resume and improve your chances."
                                    : "Build a stronger resume with AI-powered insights."}
                            </p>
                        </div>

                        <form onSubmit={handleAuth}>
                            {!isLogin && (
                                <div className="form-group">
                                    <label htmlFor="name">Full name</label>
                                    <input
                                        id="name"
                                        type="text"
                                        name="name"
                                        placeholder="Enter your name"
                                        value={form.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            )}

                            <div className="form-group">
                                <label htmlFor="email">Email</label>
                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    placeholder="you@example.com"
                                    value={form.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="password">Password</label>
                                <input
                                    id="password"
                                    type="password"
                                    name="password"
                                    placeholder="Enter your password"
                                    value={form.password}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <button className="primary-btn" type="submit">
                                {isLogin ? "Log in" : "Create account"}
                            </button>
                        </form>

                        {message && <p className="message">{message}</p>}

                        <div className="switch-auth">
                            <span>
                                {isLogin
                                    ? "Don't have an account?"
                                    : "Already have an account?"}
                            </span>

                            <button
                                type="button"
                                onClick={() => {
                                    setIsLogin(!isLogin);
                                    setMessage("");
                                }}
                            >
                                {isLogin ? "Sign up" : "Log in"}
                            </button>
                        </div>
                    </main>
                </div>
            </div>
        );
    }

    // ================= DASHBOARD =================

    return (
        <div className="dashboard">
            <header className="navbar">
                <Logo />

                <button className="logout-btn" onClick={logout}>
                    Log out
                </button>
            </header>

            <main className="dashboard-main">
                <section className="dashboard-hero">
                    <div className="hero-content">
                        <span className="pill">AI-powered resume review</span>

                        <h1>Know how your resume performs</h1>

                        <p className="hero-tagline">
                            Upload your resume and see where it is strong
                            and where it can be improved.
                        </p>
                    </div>

                    <div className="upload-panel">
                        <h3>Upload your resume</h3>
                        <p className="upload-sub">PDF files only</p>

                        <label
                            htmlFor="resumeInput"
                            className={`dropzone ${file ? "has-file" : ""}`}
                        >
                            <div className="upload-icon">↑</div>

                            {file ? (
                                <span className="selected-file">{file.name}</span>
                            ) : (
                                <>
                                    <strong>Choose a PDF</strong>
                                    <span>or drag it here</span>
                                </>
                            )}

                            <input
                                id="resumeInput"
                                type="file"
                                accept=".pdf,application/pdf"
                                onChange={(e) =>
                                    setFile(e.target.files[0] || null)
                                }
                            />
                        </label>

                        <button
                            className="primary-btn upload-btn"
                            onClick={uploadResume}
                            disabled={loading}
                        >
                            {loading && !analyzingId
                                ? "Processing..."
                                : "Upload resume"}
                        </button>
                    </div>
                </section>

                {message && (
                    <div className="message dashboard-message">
                        {message}
                    </div>
                )}

                <section className="resume-section">
                    <div className="section-header">
                        <div>
                            <h2>My resumes</h2>
                            <p className="section-tagline">
                                Your uploaded resumes and analysis history.
                            </p>
                        </div>

                        <span className="resume-count">{resumes.length}</span>
                    </div>

                    {resumes.length === 0 ? (
                        <div className="empty-state">
                            <div className="empty-icon">+</div>
                            <h3>No resumes yet</h3>
                            <p>
                                Upload your first resume to start your analysis.
                            </p>
                        </div>
                    ) : (
                        <div className="resume-list">
                            {resumes.map((resume) => (
                                <div className="resume-card" key={resume._id}>
                                    <div className="resume-info">
                                        <div className="file-icon">PDF</div>

                                        <div className="resume-text">
                                            <h3>{resume.fileName}</h3>
                                            <p>
                                                Uploaded{" "}
                                                {new Date(
                                                    resume.createdAt
                                                ).toLocaleDateString()}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="resume-action">
                                        {resume.analysis?.score !== undefined && (
                                            <div
                                                className={`mini-score ${scoreTone(
                                                    resume.analysis.score
                                                )}`}
                                            >
                                                {resume.analysis.score}
                                                <span>/100</span>
                                            </div>
                                        )}

                                        <button
                                            className="analyze-btn"
                                            onClick={() => analyzeResume(resume._id)}
                                            disabled={loading}
                                        >
                                            {analyzingId === resume._id
                                                ? "Analyzing..."
                                                : "Analyze"}
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                {selectedResume?.analysis && (
                    <Analysis
                        analysis={selectedResume.analysis}
                        fileName={selectedResume.fileName}
                    />
                )}
            </main>
        </div>
    );
}

// ================= HELPERS =================

function scoreTone(score) {
    if (score >= 75) return "good";
    if (score >= 50) return "ok";
    return "low";
}

function Cloud({ className }) {
    return (
        <svg className={className} viewBox="0 0 320 210" aria-hidden="true">
            <defs>
                <radialGradient id="cloudBody" cx="38%" cy="28%" r="80%">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="45%" stopColor="#dff2ff" />
                    <stop offset="80%" stopColor="#b5dcf7" />
                    <stop offset="100%" stopColor="#c9c4f2" />
                </radialGradient>
                <linearGradient id="cloudEdge" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="100%" stopColor="#8fc4ec" />
                </linearGradient>
            </defs>

            <path
                d="M82 176 C42 176 20 150 30 122 C38 102 58 96 78 100 C82 66 110 44 142 50 C160 20 208 18 230 48 C266 42 296 68 290 102 C312 112 314 146 294 162 C286 172 272 176 258 176 Z"
                fill="url(#cloudBody)"
                stroke="url(#cloudEdge)"
                strokeWidth="5"
                strokeLinejoin="round"
            />

            <ellipse cx="120" cy="82" rx="46" ry="20" fill="#ffffff" opacity="0.7" />
            <ellipse cx="226" cy="116" rx="38" ry="14" fill="#f3d9f4" opacity="0.5" />
        </svg>
    );
}

function Logo({ light }) {
    return (
        <div className={`logo ${light ? "logo-light" : ""}`}>
            <span className="logo-mark">R</span>
            Resume<span className="logo-ai">AI</span>
        </div>
    );
}

// ================= ANALYSIS COMPONENT =================

function Analysis({ analysis, fileName }) {
    const labels = {
        formatting: "Formatting",
        skills: "Skills",
        experienceProjects: "Experience & Projects",
        keywords: "Keywords",
        education: "Education",
        achievements: "Achievements",
        clarity: "Clarity"
    };

    const R = 52;
    const C = 2 * Math.PI * R;
    const pct = Math.max(0, Math.min(100, Number(analysis.score) || 0));

    return (
        <section className="analysis-section">
            <div className="analysis-header">
                <div>
                    <span className="pill">AI analysis</span>
                    <h2>Resume analysis</h2>
                    <p className="analysis-file">{fileName}</p>
                </div>

                <div className="score-card">
                    <div className="ring">
                        <svg viewBox="0 0 120 120" aria-hidden="true">
                            <defs>
                                <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
                                    <stop offset="0%" stopColor="#4cc3ee" />
                                    <stop offset="100%" stopColor="#0a3a78" />
                                </linearGradient>
                            </defs>

                            <circle cx="60" cy="60" r={R} className="ring-track" />

                            <circle
                                cx="60"
                                cy="60"
                                r={R}
                                className="ring-fill"
                                strokeDasharray={C}
                                strokeDashoffset={C * (1 - pct / 100)}
                            />
                        </svg>

                        <div className="ring-text">
                            <strong>{analysis.score}</strong>
                            <small>/100</small>
                        </div>
                    </div>

                    <span className="score-caption">Overall score</span>
                </div>
            </div>

            <div className="breakdown-card">
                <h3>Score breakdown</h3>
                <p className="section-tagline">
                    A category-by-category view of your resume.
                </p>

                <div className="score-list">
                    {Object.entries(analysis.breakdown || {}).map(([key, value]) => (
                        <div className="score-row" key={key}>
                            <div className="score-label">
                                <span>{labels[key] || key}</span>
                                <strong>{value}</strong>
                            </div>

                            <div className="score-bar">
                                <div
                                    style={{
                                        width: `${Math.max(0, Math.min(100, Number(value) || 0))}%`
                                    }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="analysis-grid">
                <Info title="Summary" items={[analysis.summary || "No summary available."]} large />
                <Info title="Skills" items={analysis.skills || []} chips />
                <Info title="Missing skills" items={analysis.missingSkills || []} chips tone="warn" />
                <Info title="Strengths" items={analysis.strengths || []} tone="good" />
                <Info title="Weaknesses" items={analysis.weaknesses || []} tone="warn" />
                <Info title="Suggestions" items={analysis.suggestions || []} large />
                <Info title="Recommended roles" items={analysis.recommendedRoles || []} chips large />
            </div>
        </section>
    );
}

// ================= INFO CARD =================

function Info({ title, items = [], large, chips, tone }) {
    return (
        <div
            className={`info-card ${large ? "info-large" : ""} ${
                tone ? `tone-${tone}` : ""
            }`}
        >
            <h3>
                {tone && <i className="tone-dot" />}
                {title}
            </h3>

            {chips ? (
                <div className="chip-list">
                    {items.map((item, index) => (
                        <span className="chip" key={index}>{item}</span>
                    ))}
                </div>
            ) : (
                <div className="info-content">
                    {items.map((item, index) => (
                        <p key={index}>{item}</p>
                    ))}
                </div>
            )}
        </div>
    );
}

export default App;
