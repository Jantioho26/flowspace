import { useState } from "react";

function Settings() {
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
        <h2 className="text-lg font-semibold text-[var(--text-primary)]">Workspace</h2>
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
              localStorage.setItem("flowspace-workspace-name", e.target.value);
            }}
            className="w-full max-w-lg rounded-lg border border-[var(--border-color)] bg-[var(--app-bg)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-color)]"
          />
        </div>
      </div>

      {/* Profile Settings */}
      <div className="mb-6 rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-6">
        <h2 className="text-lg font-semibold text-[var(--text-primary)]">Profile</h2>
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
                localStorage.setItem("flowspace-display-name", e.target.value);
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
                localStorage.setItem("flowspace-email", e.target.value);
              }}
              placeholder="Enter your email"
              className="w-full max-w-lg rounded-lg border border-[var(--border-color)] bg-[var(--app-bg)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-color)]"
              />
          </div>
        </div>
      </div>

      {/* Appearance Settings */}
      <div className="mb-6 rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-6">
        <h2 className="text-lg font-semibold text-[var(--text-primary)]">Appearance</h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Choose a color theme for your workspace.
        </p>

        <div className="mt-6">
          <label className="mb-2 block text-sm text-[var(--text-secondary)]">
            Color Theme
          </label>

          <select
            value={theme}
            onChange={(e) => {
              const selectedTheme = e.target.value;
              setTheme(selectedTheme);
              localStorage.setItem("flowspace-theme", selectedTheme);
              document.documentElement.setAttribute(
                "data-theme",
                selectedTheme,
              );
            }}
            className="w-full max-w-lg rounded-lg border border-[var(--border-color)] bg-[var(--app-bg)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-color)]"
          >
            <option value="forest">Forest – Dark Green</option>
            <option value="sage">Sage – Light Green</option>
            <option value="coastal">Coastal – Light Blue</option>
          </select>
        </div>
      </div>


      {/* Notification Settings */}
      <div className="rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-6">
        <h2 className="text-lg font-semibold text-[var(--text-primary)]">Notifications</h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Choose which updates you'd like to receive.
        </p>

        <div className="mt-6 space-y-5">
          <label className="flex items-center justify-between gap-4">
            <span className="text-sm text-[var(--text-primary)]">Task updates</span>
            <input
              type="checkbox"
              checked={taskNotifications}
              onChange={(e) => {
                setTaskNotifications(e.target.checked);
                localStorage.setItem(
                  "flowspace-task-notifications",
                  String(e.target.checked),
                );
              }}
              className="h-4 w-4 accent-[var(--accent-color)]"
            />
          </label>

          <label className="flex items-center justify-between gap-4">
            <span className="text-sm text-[var(--text-primary)]">Project updates</span>
            <input
              type="checkbox"
              checked={projectNotifications}
              onChange={(e) => {
                setProjectNotifications(e.target.checked);
                localStorage.setItem(
                  "flowspace-project-notifications",
                  String(e.target.checked),
                );
              }}
          className="h-4 w-4 accent-[var(--accent-color)]"
            />
          </label>
        </div>
      </div>
    </div>
  );
}

export default Settings;
