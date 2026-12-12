import { FolderKanban, CheckCircle2, Clock3, AlertCircle, Plus } from "lucide-react";

import { useEffect, useState } from "react";
import ProjectCard from "./ProjectCard";
import StatCard from "./StatCard";
import { Link } from "react-router-dom";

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
}

function Overview() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    const savedProjects = localStorage.getItem("flowspace-projects");
    const savedTasks = localStorage.getItem("flowspace-tasks");

    setProjects(savedProjects ? (JSON.parse(savedProjects) as Project[]) : []);

    setTasks(savedTasks ? (JSON.parse(savedTasks) as Task[]) : []);
  }, []);

  const completedTasks = tasks.filter((task) => task.status === "Done").length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "In Progress",
  ).length;

  const overdueProjects = projects.filter((project) => {
    return (
      project.dueDate &&
      new Date(`${project.dueDate}T00:00:00`) < new Date() &&
      project.status !== "Completed"
    );
  }).length;

  const getProjectProgress = (projectId: number) => {
    const projectTasks = tasks.filter((task) => task.projectId === projectId);

    if (projectTasks.length === 0) return 0;

    const completed = projectTasks.filter(
      (task) => task.status === "Done",
    ).length;

    return Math.round((completed / projectTasks.length) * 100);
  };

  return (
    <div className="p-8">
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
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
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
        />
        <StatCard
          title="Overdue Projects"
          value={overdueProjects}
          icon={AlertCircle}
          description="Projects past their due date"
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
      Get started by creating your first project and organizing your work.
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
    </div>
  );
}

export default Overview;
