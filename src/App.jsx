import React, { useState } from "react";

import {
  HeartPulse,
  Stethoscope,
  ClipboardList,
  ShieldCheck,
  Pill,
  Scan,
  TestTube,
  Receipt,
  Eye,
  EyeOff,
  LockKeyhole,
  UserRound,
  ArrowRight
} from "lucide-react";

import { dashboards } from "./config/dashboards";
import "./App.css";

const roleIcons = {
  doctor: Stethoscope,
  reception: ClipboardList,
  admin: ShieldCheck,
  pharmacy: Pill,
  radiology: Scan,
  laboratory: TestTube,
  billing: Receipt
};

function App() {
  const [role, setRole] = useState("doctor");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const selectedDashboard = dashboards[role];
  const SelectedIcon = roleIcons[role];

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    const account = dashboards[role];

    if (
      username.trim() === account.username &&
      password === account.password
    ) {
      localStorage.setItem("hospitalPortalRole", role);

      window.location.assign(account.url);
    } else {
      setError("Invalid username or password. Please try again.");
    }
  };

  const selectRole = (selectedRole) => {
    setRole(selectedRole);
    setError("");
    setUsername("");
    setPassword("");
  };

  return (
    <div className="login-page">

      {/* LEFT SECTION */}

      <div className="login-left">

        <div className="brand">
          <div className="brand-icon">
            <HeartPulse size={28} />
          </div>

          <div>
            <h2>HealthCare</h2>
            <span>Hospital Management System</span>
          </div>
        </div>

        <div className="welcome-content">

          <span className="welcome-tag">
            HEALTHCARE MANAGEMENT PLATFORM
          </span>

          <h1>
            One Platform.
            <br />
            <span>Better Healthcare.</span>
          </h1>

          <p>
            Welcome to your centralized hospital management
            portal. Access your department dashboard securely
            and manage hospital operations efficiently.
          </p>

          <div className="feature-list">

            <div className="feature-item">
              <div className="feature-icon">
                <Stethoscope size={21} />
              </div>
              <div>
                <h4>Doctor Management</h4>
                <p>Patients and medical records</p>
              </div>
            </div>

            <div className="feature-item">
              <div className="feature-icon">
                <ClipboardList size={21} />
              </div>
              <div>
                <h4>Reception Management</h4>
                <p>Registrations and appointments</p>
              </div>
            </div>

            <div className="feature-item">
              <div className="feature-icon">
                <ShieldCheck size={21} />
              </div>
              <div>
                <h4>Administration</h4>
                <p>Hospital operations and control</p>
              </div>
            </div>

            <div className="feature-item">
              <div className="feature-icon">
                <Pill size={21} />
              </div>
              <div>
                <h4>Pharmacy Management</h4>
                <p>Medicine and inventory management</p>
              </div>
            </div>

            <div className="feature-item">
              <div className="feature-icon">
                <Scan size={21} />
              </div>
              <div>
                <h4>Radiology Management</h4>
                <p>Scans and diagnostic reports</p>
              </div>
            </div>

            <div className="feature-item">
              <div className="feature-icon">
                <TestTube size={21} />
              </div>
              <div>
                <h4>Laboratory Management</h4>
                <p>Samples, tests and lab reports</p>
              </div>
            </div>

            <div className="feature-item">
              <div className="feature-icon">
                <Receipt size={21} />
              </div>
              <div>
                <h4>Billing Management</h4>
                <p>Payments and patient invoices</p>
              </div>
            </div>

          </div>
        </div>

        <div className="left-footer">
          © 2026 HealthCare Management System
        </div>

      </div>

      {/* RIGHT SECTION */}

      <div className="login-right">

        <div className="login-card">

          <div className="mobile-brand">
            <HeartPulse size={28} />
            <span>HealthCare</span>
          </div>

          <div className="login-heading">
            <span>WELCOME BACK</span>
            <h2>Sign in to your account</h2>
            <p>Select your department and enter your login details.</p>
          </div>

          <form onSubmit={handleLogin}>

            <label className="form-label">
              Select your department
            </label>

            <div className="role-grid">

              {Object.keys(dashboards).map((key) => {
                const Icon = roleIcons[key];

                return (
                  <button
                    type="button"
                    key={key}
                    className={`role-option ${role === key ? "active" : ""
                      }`}
                    onClick={() => selectRole(key)}
                  >
                    <Icon size={22} />

                    <span>
                      {key.charAt(0).toUpperCase() + key.slice(1)}
                    </span>
                  </button>
                );
              })}

            </div>

            <div className="selected-role">

              <div className="selected-role-icon">
                <SelectedIcon size={22} />
              </div>

              <div>
                <strong>{selectedDashboard.title}</strong>
                <p>{selectedDashboard.description}</p>
              </div>

            </div>

            {/* USERNAME */}

            <div className="input-group">
              <label htmlFor="username">Username</label>

              <div className="input-wrapper">
                <UserRound size={19} />

                <input
                  id="username"
                  type="text"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* PASSWORD */}

            <div className="input-group">
              <label htmlFor="password">Password</label>

              <div className="input-wrapper">
                <LockKeyhole size={19} />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword
                    ? <EyeOff size={19} />
                    : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* ERROR */}

            {error && (
              <div className="login-error">
                {error}
              </div>
            )}

            {/* LOGIN BUTTON */}

            <button type="submit" className="login-button">
              Sign In
              <ArrowRight size={19} />
            </button>

          </form>

          <div className="login-security">
            <ShieldCheck size={17} />
            <span>Hospital staff access portal</span>
          </div>

        </div>

        <div className="right-footer">
          Need assistance? Contact your system administrator.
        </div>

      </div>

    </div>
  );
}

export default App;