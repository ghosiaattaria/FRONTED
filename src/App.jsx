import React, { useEffect, useState } from "react";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import "./styles/Auth.css";

const USER_LIST_KEY = "auth_users";
const SESSION_KEY = "auth_session";

const getStoredUsers = () => {
  const saved = localStorage.getItem(USER_LIST_KEY);
  if (!saved) return [];
  try {
    return JSON.parse(saved) || [];
  } catch {
    return [];
  }
};

const getSession = () => {
  const saved = localStorage.getItem(SESSION_KEY);
  if (!saved) return null;
  try {
    return JSON.parse(saved);
  } catch {
    return null;
  }
};

const saveUsers = (users) => {
  localStorage.setItem(USER_LIST_KEY, JSON.stringify(users));
};

const saveSession = (session) => {
  if (session) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } else {
    localStorage.removeItem(SESSION_KEY);
  }
};

const defaultMessage = { text: "", type: "" };

function App() {
  const [mode, setMode] = useState("login");
  const [session, setSession] = useState(getSession());
  const [alert, setAlert] = useState(defaultMessage);

  useEffect(() => {
    const activeSession = getSession();
    if (activeSession) {
      setSession(activeSession);
    }
  }, []);

  useEffect(() => {
    saveSession(session);
  }, [session]);

  const showMessage = (text, type = "success") => {
    setAlert({ text, type });
    window.setTimeout(() => {
      setAlert(defaultMessage);
    }, 3200);
  };

  const handleSignup = ({ name, email, password }) => {
    const users = getStoredUsers();
    const exists = users.some((user) => user.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return { success: false, message: "Email is already registered." };
    }

    const nextUser = { name: name.trim(), email: email.toLowerCase(), password };
    users.push(nextUser);
    saveUsers(users);
    setSession({ name: nextUser.name, email: nextUser.email });
    showMessage("Signup completed. Welcome aboard!", "success");
    return { success: true };
  };

  const handleLogin = ({ email, password }) => {
    const users = getStoredUsers();
    const account = users.find((user) => user.email.toLowerCase() === email.toLowerCase());
    if (!account) {
      return { success: false, message: "No account found with that email." };
    }
    if (account.password !== password) {
      return { success: false, message: "Password does not match." };
    }

    setSession({ name: account.name, email: account.email });
    showMessage(`Welcome back, ${account.name}!`, "success");
    return { success: true };
  };

  const handleLogout = () => {
    setSession(null);
    saveSession(null);
    showMessage("You have been logged out.", "info");
    setMode("login");
  };

  return (
    <div className="auth-root">
      <div className="auth-card-wrapper">
        {alert.text && (
          <div className={`auth-alert auth-alert-${alert.type}`}>
            {alert.text}
          </div>
        )}

        {session ? (
          <Dashboard userName={session.name} onLogout={handleLogout} />
        ) : mode === "signup" ? (
          <Signup
            onSignup={handleSignup}
            onModeChange={() => setMode("login")}
            showMessage={showMessage}
          />
        ) : (
          <Login
            onLogin={handleLogin}
            onModeChange={() => setMode("signup")}
            showMessage={showMessage}
          />
        )}
      </div>
    </div>
  );
}

export default App;
