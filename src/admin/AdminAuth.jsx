import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { adminApi, onAdminUnauthorized, setAdminCsrfToken } from "./adminApi.js";

const AdminAuthContext = createContext(null);

export function AdminAuthProvider({ children }) {
  const [state, setState] = useState({
    loading: true,
    user: null,
    installed: true,
    showDefaultAccount: false,
    unread: 0,
    error: "",
  });

  const refresh = useCallback(async () => {
    setState((current) => ({ ...current, loading: current.user === null, error: "" }));

    try {
      const data = await adminApi.getSession();
      setAdminCsrfToken(data.csrfToken);
      setState((current) => ({
        ...current,
        loading: false,
        user: data.user ?? null,
        installed: data.installed !== false,
        showDefaultAccount: Boolean(data.showDefaultAccount),
        unread: Number(data.unread) || 0,
        error: "",
      }));
    } catch (error) {
      setState((current) => ({
        ...current,
        loading: false,
        error: error.message || "The admin API could not be reached.",
      }));
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  useEffect(
    () => onAdminUnauthorized(() => setState((current) => ({ ...current, user: null }))),
    [],
  );

  const login = useCallback(async (username, password) => {
    const data = await adminApi.login(username, password);

    if (data.csrfToken) setAdminCsrfToken(data.csrfToken);

    setState((current) => ({
      ...current,
      user: data.user,
      loading: false,
      showDefaultAccount: false,
      error: "",
    }));

    return data;
  }, []);

  const logout = useCallback(async () => {
    try {
      await adminApi.logout();
    } catch {
      // The local session is cleared even if the server already forgot it.
    }

    await refresh();
  }, [refresh]);

  // These setters must stay stable: pages list them as effect dependencies,
  // and a new function on every render would re-run their data loads forever.
  const setUnread = useCallback((unread) => {
    const value = Number(unread);
    const safe = Number.isFinite(value) ? value : 0;

    setState((current) => (current.unread === safe ? current : { ...current, unread: safe }));
  }, []);

  const setUser = useCallback((user) => {
    setState((current) => ({ ...current, user }));
  }, []);

  const value = useMemo(
    () => ({
      ...state,
      refresh,
      login,
      logout,
      setUnread,
      setUser,
    }),
    [state, refresh, login, logout, setUnread, setUser],
  );

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);

  if (context === null) {
    throw new Error("useAdminAuth must be used inside AdminAuthProvider.");
  }

  return context;
}
