import { useState } from "react";
import { Check } from "lucide-react";

function Settings() {
  const [saved, setSaved] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("flowspace-theme") || "forest";
  });
  const [workspaceName, setWorkspaceName] = useState(() => {
    return localStorage.getItem("flowspace-workspace-name") || "My Workspace";
  });
  const [displayName, setDisplayName] = useState(() => {
    return localStorage.getItem("flowspace-display-name") || "Joy";
  });
  const [email, setEmail] = useState(() => {
    return localStorage.getItem("flowspace-email") || "";
  });

  const [taskNotifications, setTaskNotifications] = useState(() => {
    return localStorage.getItem("flowspace-task-notifications") !== "false";
  });

  const [projectNotifications, setProjectNotifications] = useState(() => {
    return localStorage.getItem("flowspace-project-notifications") !== "false";
  });

  const handleSave = () => {
    localStorage.setItem("flowspace-workspace-name", workspaceName);
    localStorage.setItem("flowspace-display-name", displayName);
    localStorage.setItem("flowspace-email", email);
    localStorage.setItem(
      "flowspace-task-notifications",
      String(taskNotifications),
    );
    localStorage.setItem(
      "flowspace-project-notifications",
      String(projectNotifications),
    );

    setSaved(true);
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-[var(--text-primary)]">
          Settings
        </h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Manage your workspace and personal preferences.
        </p>
      </div>

      {/* Workspace Settings */}
      <div className="mb-6 rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-6">
        <h2 className="text-lg font-semibold text-[var(--text-primary)]">
          Workspace
        </h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Customize your workspace information.
        </p>

        <div className="mt-6">
          <label className="mb-2 block text-sm text-[var(--text-secondary)]">
            Workspace Name
          </label>
          <input
            type="text"
            value={workspaceName}
            onChange={(e) => {
              setWorkspaceName(e.target.value);
              setSaved(false);
            }}
            className="w-full max-w-lg rounded-lg border border-[var(--border-color)] bg-[var(--app-bg)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-color)]"
          />
        </div>
      </div>

      {/* Profile Settings */}
      <div className="mb-6 rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-6">
        <h2 className="text-lg font-semibold text-[var(--text-primary)]">
          Profile
        </h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Manage your personal information.
        </p>

        <div className="mt-6 space-y-4">
          <div>
            <label className="mb-2 block text-sm text-[var(--text-secondary)]">
              Display Name
            </label>
            <input
              type="text"
              value={displayName}
              onChange={(e) => {
                setDisplayName(e.target.value);
                setSaved(false);
              }}
              className="w-full max-w-lg rounded-lg border border-[var(--border-color)] bg-[var(--app-bg)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-color)]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-[var(--text-secondary)]">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setSaved(false);
              }}
              placeholder="Enter your email"
              className="w-full max-w-lg rounded-lg border border-[var(--border-color)] bg-[var(--app-bg)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-color)]"
            />
          </div>
        </div>
      </div>

      {/* Appearance Settings */}
      <div className="mt-6">
        <label className="mb-3 block text-sm text-[var(--text-secondary)]">
          Color Theme
        </label>

        <div className="flex items-center gap-5">
          {/* Forest */}
          <button
            type="button"
            onClick={() => {
              setTheme("forest");
              localStorage.setItem("flowspace-theme", "forest");
              document.documentElement.setAttribute("data-theme", "forest");
            }}
            title="Forest"
            aria-label="Select Forest theme"
            className={`flex h-11 w-11 items-center justify-center rounded-full bg-[#527A60] transition-all hover:scale-110 ${
              theme === "forest"
                ? "ring-2 ring-[var(--text-primary)] ring-offset-4 ring-offset-[var(--card-bg)]"
                : ""
            }`}
          >
            {theme === "forest" && <Check size={20} className="text-white" />}
          </button>

          {/* Sage */}
          <button
            type="button"
            onClick={() => {
              setTheme("sage");
              localStorage.setItem("flowspace-theme", "sage");
              document.documentElement.setAttribute("data-theme", "sage");
            }}
            title="Sage"
            aria-label="Select Sage theme"
            className={`flex h-11 w-11 items-center justify-center rounded-full bg-[#6F9475] transition-all hover:scale-110 ${
              theme === "sage"
                ? "ring-2 ring-[var(--text-primary)] ring-offset-4 ring-offset-[var(--card-bg)]"
                : ""
            }`}
          >
            {theme === "sage" && <Check size={20} className="text-white" />}
          </button>

          {/* Coastal */}
          <button
            type="button"
            onClick={() => {
              setTheme("coastal");
              localStorage.setItem("flowspace-theme", "coastal");
              document.documentElement.setAttribute("data-theme", "coastal");
            }}
            title="Coastal"
            aria-label="Select Coastal theme"
            className={`flex h-11 w-11 items-center justify-center rounded-full bg-[#6686AB] transition-all hover:scale-110 ${
              theme === "coastal"
                ? "ring-2 ring-[var(--text-primary)] ring-offset-4 ring-offset-[var(--card-bg)]"
                : ""
            }`}
          >
            {theme === "coastal" && <Check size={20} className="text-white" />}
          </button>
        </div>

        <p className="mt-4 text-xs text-[var(--text-secondary)]">
          {theme === "forest"
            ? "Forest · Dark Green"
            : theme === "sage"
              ? "Sage · Light Green"
              : "Coastal · Light Blue"}
        </p>
      </div>

      {/* Notification Settings */}
      <div className="rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-6">
        <h2 className="text-lg font-semibold text-[var(--text-primary)]">
          Notifications
        </h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Choose which updates you'd like to receive.
        </p>

        <div className="mt-6 space-y-5">
          <label className="flex items-center justify-between gap-4">
            <span className="text-sm text-[var(--text-primary)]">
              Task updates
            </span>
            <input
              type="checkbox"
              checked={taskNotifications}
              onChange={(e) => {
                setTaskNotifications(e.target.checked);
                setSaved(false);
              }}
              className="h-4 w-4 accent-[var(--accent-color)]"
            />
          </label>

          <label className="flex items-center justify-between gap-4">
            <span className="text-sm text-[var(--text-primary)]">
              Project updates
            </span>
            <input
              type="checkbox"
              checked={projectNotifications}
              onChange={(e) => {
                setProjectNotifications(e.target.checked);
                setSaved(false);
              }}
              className="h-4 w-4 accent-[var(--accent-color)]"
            />
          </label>
        </div>
      </div>

      {/* Save Changes */}
      <div className="mt-4 flex items-center justify-end gap-4">
        {saved && (
          <p className="flex items-center gap-2 text-sm text-[var(--accent-color)]">
            <Check size={16} />
            Changes saved successfully!
          </p>
        )}

        <button
          onClick={handleSave}
          className="rounded-lg bg-[var(--accent-color)] px-6 py-3 text-sm font-medium text-white transition hover:opacity-90"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}

export default Settings;
