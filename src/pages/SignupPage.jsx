
import React, { useState } from "react";
import { Icons } from "../components/Icons";
import { DB } from "../utils/db";
import { uid, now } from "../utils/helpers";
import { toast } from "../hooks/useToast.jsx";
import styles from "./AuthPages.module.css";

export function SignupPage({ onLogin, switchToLogin }) {
  const [form, setForm] = useState({ email: "", password: "", confirm: "", orgName: "" });
  const [errs, setErrs] = useState({});

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrs((er) => ({ ...er, [k]: null }));
  };

  const validate = () => {
    const e = {};
    if (!form.orgName.trim()) e.orgName = "Organization name is required.";
    if (!form.email.trim() || !form.email.includes("@")) e.email = "Enter a valid email address.";
    if (form.password.length < 6) e.password = "Password must be at least 6 characters.";
    if (form.password !== form.confirm) e.confirm = "Passwords do not match.";
    return e;
  };

  const submit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrs(e); return; }
    const users = DB.get("sf_users", []);
    if (users.find((u) => u.email === form.email.toLowerCase())) {
      setErrs({ email: "An account with this email already exists." });
      return;
    }
    const org  = { id: "org_" + uid(), name: form.orgName.trim() };
    const user = { id: "usr_" + uid(), email: form.email.toLowerCase(), password: form.password, orgId: org.id, createdAt: now() };
    const orgs = DB.get("sf_orgs", []);
    DB.set("sf_orgs",  [...orgs, org]);
    DB.set("sf_users", [...users, user]);
    onLogin(user);
    toast.success("Account created! Welcome aboard.");
  };

  const onKey = (e) => e.key === "Enter" && submit();

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <div className={styles.brand}>
          <Icons.Logo />
          <span className={styles.brandName}>Stock<span className={styles.accent}>Flow</span></span>
        </div>
        <h1 className={styles.title}>Create account</h1>
        <p className={styles.sub}>Get started with your inventory workspace.</p>

        <div className="field">
          <label>Organization name</label>
          <input value={form.orgName} onChange={set("orgName")} placeholder="e.g. My Store" onKeyDown={onKey} />
          {errs.orgName && <div className="err">{errs.orgName}</div>}
        </div>
        <div className="field">
          <label>Email</label>
          <input value={form.email} onChange={set("email")} placeholder="you@company.com" type="email" onKeyDown={onKey} />
          {errs.email && <div className="err">{errs.email}</div>}
        </div>
        <div className={styles.twoCol}>
          <div className="field" style={{ margin: 0 }}>
            <label>Password</label>
            <input value={form.password} onChange={set("password")} placeholder="Min 6 chars" type="password" onKeyDown={onKey} />
            {errs.password && <div className="err">{errs.password}</div>}
          </div>
          <div className="field" style={{ margin: 0 }}>
            <label>Confirm password</label>
            <input value={form.confirm} onChange={set("confirm")} placeholder="Repeat" type="password" onKeyDown={onKey} />
            {errs.confirm && <div className="err">{errs.confirm}</div>}
          </div>
        </div>

        <button className="btn btn-primary btn-full" style={{ marginTop: 16 }} onClick={submit}>
          Create account
        </button>

        <p className={styles.switchLine}>
          Already have an account?{" "}
          <a className={styles.switchLink} onClick={switchToLogin}>Sign in</a>
        </p>
      </div>
    </div>
  );
}
