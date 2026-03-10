
import React, { useState, useEffect, useCallback } from "react";
import { LoginPage }     from "./pages/LoginPage";
import { SignupPage }    from "./pages/SignupPage";
import { DashboardPage } from "./pages/DashboardPage";
import { ProductsPage }  from "./pages/ProductsPage";
import { SettingsPage }  from "./pages/SettingsPage";
import { Sidebar }       from "./components/Sidebar";
import { ToastContainer, toast } from "./hooks/useToast.jsx";
import { useProducts }   from "./hooks/useProducts";
import { DB }            from "./utils/db";
import { now }           from "./utils/helpers";
import { SEED_ORG, SEED_USER, SEED_PRODUCTS } from "./utils/seed";
import "./styles/components.css";

export default function App() {
  const [authView, setAuthView] = useState("login"); // "login" | "signup"
  const [user,     setUser]     = useState(() => DB.get("sf_session", null));
  const [org,      setOrg]      = useState(null);
  const [page,     setPage]     = useState("dashboard");
  const [globalThreshold, setGlobalThreshold] = useState(5);

  // ── Seed demo data on first load ──────────────────────────────────────────
  useEffect(() => {
    if (DB.get("sf_users", null) === null) {
      DB.set("sf_orgs",  [SEED_ORG]);
      DB.set("sf_users", [SEED_USER]);
      DB.set("sf_products_" + SEED_ORG.id, SEED_PRODUCTS);
    }
  }, []);

  // ── Load org + settings when user changes ─────────────────────────────────
  useEffect(() => {
    if (!user) return;
    const orgs = DB.get("sf_orgs", []);
    setOrg(orgs.find((o) => o.id === user.orgId) ?? SEED_ORG);
    const settings = DB.get("sf_settings_" + user.orgId, {});
    setGlobalThreshold(settings.globalThreshold ?? 5);
  }, [user]);

  // ── Products ──────────────────────────────────────────────────────────────
  const { products, refresh } = useProducts(user?.orgId);

  // ── Auth handlers ──────────────────────────────────────────────────────────
  const handleLogin = useCallback((u) => {
    DB.set("sf_session", u);
    setUser(u);
    setPage("dashboard");
  }, []);

  const handleLogout = useCallback(() => {
    DB.remove("sf_session");
    setUser(null);
    setAuthView("login");
    toast.info("You've been signed out.");
  }, []);

  // ── Low stock count for sidebar badge ─────────────────────────────────────
  const lowStockCount = products.filter((p) => p.qty <= (p.threshold ?? globalThreshold)).length;

  // ── Render ────────────────────────────────────────────────────────────────
  if (!user) {
    return (
      <>
        {authView === "login"
          ? <LoginPage  onLogin={handleLogin} switchToSignup={() => setAuthView("signup")} />
          : <SignupPage onLogin={handleLogin} switchToLogin={()  => setAuthView("login")}  />}
        <ToastContainer />
      </>
    );
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar
        page={page}
        org={org}
        user={user}
        lowStockCount={lowStockCount}
        onNavigate={setPage}
        onLogout={handleLogout}
      />
      <main style={{ flex: 1, marginLeft: 220, minHeight: "100vh", background: "var(--bg)" }}>
        {page === "dashboard" && (
          <DashboardPage
            products={products}
            globalThreshold={globalThreshold}
            onNavigate={setPage}
          />
        )}
        {page === "products" && (
          <ProductsPage
            products={products}
            orgId={user.orgId}
            globalThreshold={globalThreshold}
            onRefresh={refresh}
          />
        )}
        {page === "settings" && (
          <SettingsPage
            org={org}
            user={user}
            globalThreshold={globalThreshold}
            onSave={(val) => setGlobalThreshold(val)}
          />
        )}
      </main>
      <ToastContainer />
    </div>
  );
}
