import {
  FolderKanban,
  CheckCircle2,
  Clock3,
  AlertCircle,
  Plus,
  FolderPlus,
  Pencil,
  RefreshCw,
  Trash2,
} from "lucide-react";

import { useEffect, useState } from "react";
import ProjectCard from "./ProjectCard";
import StatCard from "./StatCard";
import { Link } from "react-router-dom";
import { type Activity } from "../../utils/activity";

interface Project {
  id: number;
  name: string;
  description: string;
  status: "On Track" | "At Risk" | "Completed";
  progress: number;
  dueDate: string;
}

interface Task {
  id: number;
  projectId: number;
  title: string;
  status: "To Do" | "In Progress" | "Done";
  priority?: "Low" | "Medium" | "High";
  dueDate?: string;
}

function Overview() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const overdueTasks = tasks.filter((task) => {
    if (!task.dueDate || task.status === "Done") return false;

    const dueDate = new Date(`${task.dueDate}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return dueDate < today;
  }).length;

  useEffect(() => {
    const savedProjects = localStorage.getItem("flowspace-projects");
    const savedTasks = localStorage.getItem("flowspace-tasks");

    setProjects(savedProjects ? (JSON.parse(savedProjects) as Project[]) : []);
    setTasks(savedTasks ? (JSON.parse(savedTasks) as Task[]) : []);

    const loadActivities = () => {
      const savedActivity = localStorage.getItem("flowspace-activity");

      setActivities(
        savedActivity ? (JSON.parse(savedActivity) as Activity[]) : [],
      );
    };

    loadActivities();

    window.addEventListener("flowspace-activity-updated", loadActivities);

    return () => {
      window.removeEventListener("flowspace-activity-updated", loadActivities);
    };
  }, []);

  const completedTasks = tasks.filter((task) => task.status === "Done").length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "In Progress",
  ).length;

  const overdueProjects = projects.filter((project) => {
  if (!project.dueDate || project.status === "Completed") {
    return false;
  }

  const dueDate = new Date(`${project.dueDate}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return dueDate < today;
}).length;

  const getProjectProgress = (projectId: number) => {
    const projectTasks = tasks.filter((task) => task.projectId === projectId);

    if (projectTasks.length === 0) return 0;

    const completed = projectTasks.filter(
      (task) => task.status === "Done",
    ).length;

    return Math.round((completed / projectTasks.length) * 100);
  };
  const getRelativeTime = (date: string) => {
    const activityDate = new Date(date);
    const now = new Date();

    const seconds = Math.floor((now.getTime() - activityDate.getTime()) / 1000);

    if (seconds < 60) return "Just now";

    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) {
      return `${minutes} ${minutes === 1 ? "minute" : "minutes"} ago`;
    }

    const hours = Math.floor(minutes / 60);
    if (hours < 24) {
      return `${hours} ${hours === 1 ? "hour" : "hours"} ago`;
    }

    const days = Math.floor(hours / 24);
    if (days === 1) return "Yesterday";

    if (days < 7) return `${days} days ago`;

    return activityDate.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Page Heading */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-[var(--text-primary)]">
          Overview
        </h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Welcome back! Here's what's happening in your workspace.
        </p>
      </div>
      {/* statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
        <StatCard
          title="Total Projects"
          value={projects.length}
          icon={FolderKanban}
          description="Across your workspace"
          to="/projects"
        />
        <StatCard
          title="Tasks Completed"
          value={completedTasks}
          icon={CheckCircle2}
          description="Tasks marked as done"
          to="/tasks"
        />
        <StatCard
          title="In Progress"
          value={inProgressTasks}
          icon={Clock3}
          description="Tasks currently underway"
          to="/tasks"
        />
        <StatCard
          title="Overdue Projects"
          value={overdueProjects}
          icon={AlertCircle}
          description="Projects past their due date"
          to="/projects"
        />
        <StatCard
          title="Overdue Tasks"
          value={overdueTasks}
          icon={AlertCircle}
          description="Tasks past their due date"
          to="/tasks"
        />
      </div>

      {/* Recent Projects */}
      <div className="mt-10">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">
              Recent Projects
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Keep track of what's happening across your projects.
            </p>
          </div>

          <Link
            to="/projects"
            className="text-sm font-medium text-[var(--accent-color)] hover:text-[var(--text-primary)]"
          >
            View all
          </Link>
        </div>

        {projects.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {[...projects]
              .reverse()
              .slice(0, 4)
              .map((project) => (
                <ProjectCard
                  key={project.id}
                  id={project.id}
                  name={project.name}
                  description={project.description}
                  progress={
                    project.status === "Completed"
                      ? 100
                      : getProjectProgress(project.id)
                  }
                  status={project.status}
                  dueDate={
                    project.dueDate
                      ? new Date(
                          `${project.dueDate}T12:00:00`,
                        ).toLocaleDateString("en-us", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })
                      : "No due Date"
                  }
                />
              ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border-color)] bg-[var(--card-bg)] px-6 py-12 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[var(--surface-bg)]">
              <FolderKanban size={26} className="text-[var(--accent-color)]" />
            </div>

            <h3 className="text-lg font-semibold text-[var(--text-primary)]">
              No projects yet
            </h3>

            <p className="mt-2 max-w-sm text-sm text-[var(--text-secondary)]">
              Get started by creating your first project and organizing your
              work.
            </p>

            <Link
              to="/projects"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[var(--accent-color)] px-4 py-2 text-sm font-medium text-white transition hover:bg-[var(--accent-hover)]"
            >
              <Plus size={16} />
              Create your first project
            </Link>
          </div>
        )}
      </div>

      {/* Recent Activity */}
      <div className="mt-10">
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-[var(--text-primary)]">
            Recent Activity
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Stay up to date with the latest workspace changes.
          </p>
        </div>

        <div className="rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)]">
          {activities.length > 0 ? (
            <div className="divide-y divide-[var(--border-color)]">
              {activities.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start gap-4 rounded-lg p-4 transition-all duration-200 hover:bg-[var(--surface-bg)] hover:shadow-sm active:scale-[0.995]"
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors duration-200 ${
                      activity.type === "project-created"
                        ? "bg-[#8FAED6]/10 text-[#8FAED6]"
                        : activity.type === "project-updated"
                          ? "bg-[#D6AD65]/10 text-[#D6AD65]"
                          : activity.type === "task-completed"
                            ? "bg-[#A3C4A9]/10 text-[#A3C4A9]"
                            : activity.type === "task-status-changed"
                              ? "bg-[#C49ACB]/10 text-[#C49ACB]"
                              : activity.type === "task-updated"
                                ? "bg-[#D6AD65]/10 text-[#D6AD65]"
                                : "bg-[#D68F8F]/10 text-[#D68F8F]"
                    }`}
                  >
                    {activity.type === "project-created" && (
                      <FolderPlus size={17} />
                    )}
                    {activity.type === "project-updated" && (
                      <Pencil size={17} />
                    )}
                    {activity.type === "task-completed" && (
                      <CheckCircle2 size={17} />
                    )}
                    {activity.type === "task-status-changed" && (
                      <RefreshCw size={17} />
                    )}
                    {activity.type === "task-updated" && <Pencil size={17} />}
                    {activity.type === "project-deleted" && (
                      <Trash2 size={17} />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-[var(--text-primary)]">
                      {activity.message}
                    </p>

                    <p className="mt-1 text-xs text-[var(--text-secondary)]">
                      {getRelativeTime(activity.createdAt)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="px-6 py-10 text-center">
              <p className="text-sm text-[var(--text-secondary)]">
                No recent activity yet. Your project and task updates will
                appear here.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Overview;
