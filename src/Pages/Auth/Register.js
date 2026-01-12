// src/Pages/Auth/Register/Register.js
import axios from "axios";
import { useState, useRef, useEffect } from "react";
import { baseURL, REGISTER } from "../../API/API";
import LoadingSubmit from "../../Components/Loading/Loading";
import Form from "react-bootstrap/Form";
import { useNavigate } from "react-router-dom";
import styles from "./Auth.module.css";
import { useTranslation } from "react-i18next";
import { useAlert } from "../../Context/AlertContext";
import { usePublicUsers } from "../../Context/PublicUsersContext";
import { permissions } from "../Auth/permissions";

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

export default function Register() {
  const { t } = useTranslation();
  const { showSuccess, showError } = useAlert();
  const { login: contextLogin } = usePublicUsers();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const nameInputRef = useRef(null);
  const navigate = useNavigate();

  const IS_DEMO = process.env.REACT_APP_DEMO === "true";

  useEffect(() => {
    nameInputRef.current?.focus();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      /* =======================
         REAL BACKEND REGISTER
      ======================= */
      const res = await axios.post(`${baseURL}/${REGISTER}`, form);
      const token = res.data.token;
      const userData = res.data.user;

      contextLogin(token, userData);
      showSuccess(t("register_page.create_account"));
      navigate("/dashboard/welcome", { replace: true });
    } catch (err) {
      /* =======================
         DEMO FALLBACK
      ======================= */
      contextLogin("demo-token", DEMO_ADMIN.user);
      showSuccess("Demo account created successfully");
      navigate("/dashboard/welcome", { replace: true });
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
              <h1 className={styles.title}>
                {t("register_page.title")}
              </h1>

              <Form.Group className={styles.formGroup}>
                <Form.Label className={styles.label}>
                  {t("register_page.name")}
                </Form.Label>
                <Form.Control
                  ref={nameInputRef}
                  required
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  className={styles.input}
                />
              </Form.Group>

              <Form.Group className={styles.formGroup}>
                <Form.Label className={styles.label}>
                  {t("register_page.email")}
                </Form.Label>
                <Form.Control
                  required
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  className={styles.input}
                />
              </Form.Group>

              <Form.Group className={styles.formGroup}>
                <Form.Label className={styles.label}>
                  {t("register_page.password")}
                </Form.Label>
                <Form.Control
                  required
                  minLength="6"
                  name="password"
                  type="password"
                  value={form.password}
                  onChange={handleChange}
                  className={styles.input}
                />
              </Form.Group>

              <button
                type="submit"
                disabled={loading}
                className={styles.submitButton}
              >
                {loading
                  ? t("register_page.creating_account")
                  : t("register_page.create_account")}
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
                <strong>🔹 Demo Mode Enabled</strong>
                <br />
                <strong>🔹 Demo Account – For Testing Purposes</strong>
                <br />
                Email: <code>{DEMO_ADMIN.email}</code>
                <br />
                Password: <code>{DEMO_ADMIN.password}</code>
                <br />
                <small style={{ opacity: 0.7 }}>
                  يمكنك إنشاء حساب بأي بيانات،  
                  وسيتم تسجيل الدخول تلقائيًا بحساب تجريبي
                </small>
                <div>
                  <small>
                    You can use this demo account to explore dashboard features
                  </small>
                </div>
              </div>

              {/* =======================
                  GOOGLE SIGN-UP
              ======================= */}
              <div className={styles.divider}>
                <span>{t("register_page.or_sign_up_with")}</span>
              </div>

              <a
                href={
                  IS_DEMO
                    ? "#"
                    : "http://127.0.0.1:8000/login-google"
                }
                onClick={(e) => {
                  if (IS_DEMO) {
                    e.preventDefault();
                    showError(
                      "Google registration is disabled in demo mode."
                    );
                  }
                }}
                className={styles.googleButton}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  opacity: IS_DEMO ? 0.6 : 1,
                  cursor: IS_DEMO ? "not-allowed" : "pointer",
                }}
              >
                <img
                  src="https://cdn2.iconfinder.com/data/icons/social-icons-33/128/Google-1024.png"
                  alt="Google sign-in"
                  style={{ width: "24px", marginRight: "8px" }}
                />
                Sign up with Google
              </a>
            </div>
          </Form>
        </div>
      </div>
    </>
  );
}
