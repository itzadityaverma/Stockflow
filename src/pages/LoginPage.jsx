
import React, { useState } from "react";
import { Icons } from "../components/Icons";
import { DB } from "../utils/db";
import { toast } from "../hooks/useToast.jsx";
import styles from "./AuthPages.module.css";

export function LoginPage({ onLogin, switchToSignup }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errs, setErrs] = useState({});

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrs((er) => ({ ...er, [k]: null }));
  };

  const validate = () => {
    const e = {};
    if (!form.email.trim() || !form.email.includes("@")) e.email = "Enter a valid email address.";
    if (!form.password) e.password = "Password is required.";
    return e;
  };

  const submit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrs(e); return; }
    const users = DB.get("sf_users", []);
    const user = users.find(
      (u) => u.email === form.email.toLowerCase() && u.password === form.password
    );
    if (!user) { setErrs({ password: "Incorrect email or password." }); return; }
    onLogin(user);
    toast.success("Welcome back!");
  };

  const onKey = (e) => e.key === "Enter" && submit();

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <div className={styles.brand}>
          <Icons.Logo />
          <span className={styles.brandName}>Stock<span className={styles.accent}>Flow</span></span>
        </div>
        <h1 className={styles.title}>Sign in</h1>
        <p className={styles.sub}>Track your inventory with clarity.</p>

        <div className="field">
          <label>Email</label>
          <input value={form.email} onChange={set("email")} placeholder="you@company.com" type="email" onKeyDown={onKey} />
          {errs.email && <div className="err">{errs.email}</div>}
        </div>
        <div className="field">
          <label>Password</label>
          <input value={form.password} onChange={set("password")} placeholder="••••••••" type="password" onKeyDown={onKey} />
          {errs.password && <div className="err">{errs.password}</div>}
        </div>

        <button className="btn btn-primary btn-full" style={{ marginTop: 8 }} onClick={submit}>
          Sign in
        </button>

        <p className={styles.switchLine}>
          Don't have an account?{" "}
          <a className={styles.switchLink} onClick={switchToSignup}>Sign up</a>
        </p>

        <div className={styles.demoHint}>
          Demo credentials: <code>demo@stockflow.io</code> / <code>demo123</code>
        </div>
      </div>
    </div>
  );
}
