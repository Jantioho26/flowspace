
export interface Activity {
  id: number;
  type: "project-created" | "project-updated" | "task-completed" | "task-status-changed" | "task-updated" | "project-deleted";
  message: string;
  createdAt: string;
}

export function addActivity(
  type: Activity["type"],
  message: string,
) {
  const savedActivity = localStorage.getItem("flowspace-activity");

  const activities: Activity[] = savedActivity
    ? JSON.parse(savedActivity)
    : [];

  const newActivity: Activity = {
    id: Date.now(),
    type,
    message,
    createdAt: new Date().toISOString(),
  };

  const updatedActivities = [newActivity, ...activities].slice(0, 20);

  localStorage.setItem(
    "flowspace-activity",
    JSON.stringify(updatedActivities),
  );

  window.dispatchEvent(new Event("flowspace-activity-updated"));
}
