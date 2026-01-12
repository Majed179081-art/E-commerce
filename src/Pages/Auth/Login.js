// src/Pages/Auth/Login/Login.js
import axios from "axios";
import { useState, useRef, useEffect } from "react";
import { baseURL, LOGIN } from "../../API/API";
import LoadingSubmit from "../../Components/Loading/Loading";
import Form from "react-bootstrap/Form";
import { useNavigate } from "react-router-dom";
import { permissions } from "../Auth/permissions";
import styles from "./Auth.module.css";
import { useTranslation } from "react-i18next";
import { useAlert } from "../../Context/AlertContext";
import { usePublicUsers } from "../../Context/PublicUsersContext";

/* =======================
   DEMO ADMIN CONFIG
======================= */
const DEMO_ADMIN = {
  email: "demo@admin.com",
  password: "123456",
  user: {
    id: 0,
    name: "Demo Admin",
    email: "demo@admin.com",
    role: permissions.ADMIN,
  },
};

export default function Login() {
  const { t } = useTranslation();
  const { showError, showSuccess } = useAlert();
  const { login: contextLogin } = usePublicUsers();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const emailInputRef = useRef(null);
  const navigate = useNavigate();

  const IS_DEMO = process.env.REACT_APP_DEMO === "true";

  useEffect(() => {
    emailInputRef.current?.focus();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      /* =======================
         REAL BACKEND LOGIN
      ======================= */
      const res = await axios.post(`${baseURL}/${LOGIN}`, form);
      const token = res.data.token;
      const userData = res.data.user;

      contextLogin(token, userData);
      showSuccess(t("login_page.sign_in") + " " + t("login_page.title"));

      if (
        userData.role === permissions.ADMIN ||
        userData.role === permissions.WRITER
      ) {
        navigate("/dashboard/welcome", { replace: true });
      } else {
        navigate("/", { replace: true });
      }
    } catch (err) {
      /* =======================
         DEMO FALLBACK
      ======================= */
      if (
        form.email === DEMO_ADMIN.email &&
        form.password === DEMO_ADMIN.password
      ) {
        contextLogin("demo-token", DEMO_ADMIN.user);
        showSuccess("Demo admin login");
        navigate("/dashboard/welcome", { replace: true });
        return;
      }

      showError(err.response?.data?.message || t("login_page.login_failed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {loading && <LoadingSubmit />}

      <div className={styles.container}>
        <div className={styles.row}>
          <Form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formWrapper}>
              <h1 className={styles.title}>{t("login_page.title")}</h1>

              <Form.Group className={styles.formGroup}>
                <Form.Label className={styles.label}>{t("login_page.email")}</Form.Label>
                <Form.Control
                  ref={emailInputRef}
                  required
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder={t("login_page.email_placeholder")}
                  className={styles.input}
                />
              </Form.Group>

              <Form.Group className={styles.formGroup}>
                <Form.Label className={styles.label}>{t("login_page.password")}</Form.Label>
                <Form.Control
                  required
                  minLength="6"
                  name="password"
                  type="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder={t("login_page.password_placeholder")}
                  className={styles.input}
                />
              </Form.Group>

              <button type="submit" disabled={loading} className={styles.submitButton}>
                {loading ? t("login_page.signing_in") : t("login_page.sign_in")}
              </button>

              {/* =======================
                  DEMO INFO BOX
              ======================= */}
              <div
                style={{
                  marginTop: "16px",
                  padding: "12px",
                  borderRadius: "8px",
                  background: "#f8f9fa",
                  fontSize: "14px",
                  textAlign: "center",
                  color: "#333",
                }}
              >
                <strong>🔹 بيانات الدخول التجريبية</strong>
                <br />
                <strong>🔹Demo Account – For Testing Purposes</strong>
                <br />
                Email: <code>{DEMO_ADMIN.email}</code>
                <br />
                Password: <code>{DEMO_ADMIN.password}</code>
                <br />
                <small style={{ opacity: 0.7 }}>
                  هذا الحساب مخصص لتجربة الموقع فقط
                </small>
                <div>
                  <small>You can use this demo account to explore dashboard features</small>
                </div>
              </div>

              {/* =======================
                  GOOGLE LOGIN
              ======================= */}
              <div className={styles.divider}>
                <span>{t("login_page.or_continue_with")}</span>
              </div>

              <a
                href={IS_DEMO ? "#" : "http://127.0.0.1:8000/login-google"}
                onClick={(e) => {
                  if (IS_DEMO) {
                    e.preventDefault();
                    showError("Google login is disabled in demo mode.");
                  }
                }}
                className={styles.googleButton}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  opacity: IS_DEMO ? 0.6 : 1,
                  cursor: IS_DEMO ? "not-allowed" : "pointer",
                  marginTop: "12px",
                }}
              >
                <img
                  src="https://cdn2.iconfinder.com/data/icons/social-icons-33/128/Google-1024.png"
                  alt="Google sign-in"
                  style={{ width: "24px", marginRight: "8px" }}
                />
                Sign in with Google
                {IS_DEMO && (
                  <small style={{ marginLeft: "8px", color: "#d00" }}>
                    (Not available in demo)
                  </small>
                )}
              </a>
            </div>
          </Form>
        </div>
      </div>
    </>
  );
}
