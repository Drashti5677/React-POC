import { useEffect, useState } from "react";
import { CheckCircleIcon } from "./icons";
import "./SettingsPage.css";

const themeOptions = [
  {
    id: "light",
    label: "Light Mode",
    description: "Use the original bright TeamPulse theme.",
  },
  {
    id: "dark",
    label: "Dark Mode",
    description: "Use a darker theme with reduced brightness.",
  },
];

function SettingsPage({ theme, onThemeChange }) {
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);
  const [isLoggedOut, setIsLoggedOut] = useState(false);

  useEffect(() => {
    if (!isLogoutOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") setIsLogoutOpen(false);
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isLogoutOpen]);

  function handleConfirmLogout() {
    setIsLogoutOpen(false);
    setIsLoggedOut(true);
  }

  return (
    <>
      <header className="page-header">
        <div className="page-header__text">
          <h1 className="page-title">Settings</h1>
          <p className="page-description">
            Manage your appearance preferences and session.
          </p>
        </div>
      </header>

      <section
        className="panel settings-panel"
        aria-labelledby="appearance-settings-title"
      >
        <div className="panel-header">
          <div className="panel-header__text">
            <h2 className="panel-title" id="appearance-settings-title">
              Appearance Settings
            </h2>
            <p className="panel-subtitle">
              Choose a theme for the entire application.
            </p>
          </div>
        </div>

        <div className="settings-panel__body">
          <div className="theme-options" role="group" aria-label="Theme preference">
            {themeOptions.map((option) => {
              const isSelected = theme === option.id;

              return (
                <button
                  key={option.id}
                  type="button"
                  className={`theme-option${isSelected ? " theme-option--selected" : ""}`}
                  aria-pressed={isSelected}
                  onClick={() => onThemeChange(option.id)}
                >
                  <span
                    className={`theme-option__preview theme-option__preview--${option.id}`}
                    aria-hidden="true"
                  >
                    <span className="theme-option__preview-bar" />
                    <span className="theme-option__preview-line" />
                    <span className="theme-option__preview-line" />
                  </span>
                  <span className="theme-option__text">
                    <span className="theme-option__label">{option.label}</span>
                    <span className="theme-option__description">
                      {option.description}
                    </span>
                  </span>
                  {isSelected && (
                    <CheckCircleIcon size={18} className="theme-option__check" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section
        className="panel settings-panel"
        aria-labelledby="account-settings-title"
      >
        <div className="panel-header">
          <div className="panel-header__text">
            <h2 className="panel-title" id="account-settings-title">
              Account Settings
            </h2>
            <p className="panel-subtitle">Manage your current session.</p>
          </div>
        </div>

        <div className="settings-panel__body">
          <div className="settings-account">
            <div className="settings-account__text">
              <span className="settings-account__label">Logout</span>
              <p className="settings-account__description">
                {isLoggedOut
                  ? "You are logged out of this simulated session."
                  : "End your current session."}
              </p>
            </div>
            {isLoggedOut ? (
              <button
                type="button"
                className="button"
                onClick={() => setIsLoggedOut(false)}
              >
                Log Back In
              </button>
            ) : (
              <button
                type="button"
                className="button button--danger"
                onClick={() => setIsLogoutOpen(true)}
              >
                Logout
              </button>
            )}
          </div>
        </div>
      </section>

      {isLogoutOpen && (
        <div
          className="modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsLogoutOpen(false);
          }}
        >
          <div
            className="modal settings-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="logout-dialog-title"
            aria-describedby="logout-dialog-message"
          >
            <header className="modal-header">
              <h2 className="modal-title" id="logout-dialog-title">
                Confirm Logout
              </h2>
            </header>

            <div className="modal-body">
              <p className="settings-modal__message" id="logout-dialog-message">
                Are you sure you want to logout?
              </p>
            </div>

            <footer className="modal-footer">
              <button
                type="button"
                className="button"
                onClick={() => setIsLogoutOpen(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="button button--danger"
                onClick={handleConfirmLogout}
              >
                Confirm Logout
              </button>
            </footer>
          </div>
        </div>
      )}
    </>
  );
}

export default SettingsPage;
