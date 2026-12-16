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

import { Link, useParams } from "react-router-dom";
import { useState, useEffect } from "react";

function ProjectDetails() {
  const { projectId } = useParams();
  const [tasks, setTasks] = useState<Task[]>(() => {
    const savedTasks = localStorage.getItem("flowspace-tasks");

    return savedTasks ? (JSON.parse(savedTasks) as Task[]) : [];
  });
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskStatus, setNewTaskStatus] = useState<
    "To Do" | "In Progress" | "Done"
  >("To Do");

  useEffect(() => {
    localStorage.setItem("flowspace-tasks", JSON.stringify(tasks));
  }, [tasks]);

  const savedProjects = localStorage.getItem("flowspace-projects");

  const projects: Project[] = savedProjects ? JSON.parse(savedProjects) : [];

  const project = projects.find((project) => project.id === Number(projectId));

  const projectTasks = tasks.filter(
    (task) => task.projectId === Number(projectId),
  );
  const completedTasks = projectTasks.filter(
    (task) => task.status === "Done",
  ).length;
  const totalTasks = projectTasks.length;

  const completionPercentage =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  const handleAddTask = () => {
    if (!newTaskTitle.trim()) return;

    const newTask: Task = {
      id: Date.now(),
      projectId: Number(projectId),
      title: newTaskTitle,
      status: newTaskStatus,
    };

    setTasks([...tasks, newTask]);
    setNewTaskTitle("");
    setNewTaskStatus("To Do");
  };

  const handleDeleteTask = (taskId: number) => {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId),
    );
  };
  return (
    <div className="p-8">
      <Link
        to="/projects"
        className="text-sm text-[var(--accent-color)] transition-colors hover:opacity-75"
      >
        ← Back to Projects
      </Link>

      {project ? (
        <div className="mt-6">
          <div className="rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-6">
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
              <h1 className="min-w-0 break-words text-2xl font-semibold text-[var(--text-primary)]">
                {project.name}
              </h1>

              <span className="rounded-full bg-[var(--surface-bg)] px-3 py-1 text-sm text-[var(--accent-color)]">
                {project.status}
              </span>
            </div>

            <p className="mt-4 text-[var(--text-secondary)]">
              {project.description}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <p className="text-sm text-[var(--text-secondary)]">Progress</p>
                <p className="mt-1 text-xl font-semibold text-[var(--text-primary)]">
                  {project.progress}%
                </p>
              </div>

              <div>
                <p className="text-sm text-[var(--text-secondary)]">Due Date</p>
                <p className="mt-1 text-xl font-semibold text-[var(--text-primary)]">
                  {project.dueDate
                    ? new Date(
                        `${project.dueDate}T12:00:00`,
                      ).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })
                    : "No due date"}
                </p>
              </div>
            </div>
          </div>
          <div className="mt-6 rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-6">
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">
              Tasks
            </h2>
            <div className="mt-4">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-sm text-[var(--text-secondary)]">
                  Task Progress
                </p>
                <p className="text-sm font-medium text-[var(--accent-color)]">
                  {completedTasks} / {totalTasks} completed
                </p>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--surface-bg)]">
                <div
                  className="h-full rounded-full bg-[var(--accent-color)] transition-all duration-300"
                  style={{ width: `${completionPercentage}%` }}
                />
              </div>

              <p className="mt-2 text-xs text-[var(--text-secondary)]">
                {completionPercentage}% complete
              </p>
            </div>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                placeholder="Enter a new task..."
                className="w-full rounded-lg bg-[var(--accent-color)] px-4 py-3 text-sm font-medium text-white transition hover:bg-[var(--accent-hover)] sm:w-auto"
              />

              <button
                type="button"
                onClick={handleAddTask}
                className="w-full min-w-0 flex-1 rounded-lg border border-[var(--border-color)] bg-[var(--app-bg)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-color)]"
              >
                Add Task
              </button>

              <select
                value={newTaskStatus}
                onChange={(e) =>
                  setNewTaskStatus(
                    e.target.value as "To Do" | "In Progress" | "Done",
                  )
                }
                className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--app-bg)] px-3 py-3 text-sm text-[var(--text-primary)] sm:w-auto"
              >
                <option value="To Do">To Do</option>
                <option value="In Progress">In Progress</option>
                <option value="Done">Done</option>
              </select>
            </div>

            {projectTasks.length > 0 ? (
              <div className="mt-4 space-y-3">
                {projectTasks.map((task) => (
                  <div
                    key={task.id}
                   className="flex flex-col gap-3 rounded-lg border border-transparent bg-[var(--surface-bg)] p-4 transition-all duration-200 hover:border-[var(--accent-color)] hover:shadow-md hover:shadow-[var(--accent-color)]/10 sm:grid sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-4"
                  >
                    <div className="min-w-0 text-left">
                      <p className="break-words text-sm text-[var(--text-primary)]">
                        {task.title}
                      </p>
                   
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                          (task.priority ?? "Medium") === "High"
                            ? "bg-red-400/10 text-red-400"
                            : (task.priority ?? "Medium") === "Medium"
                              ? "bg-amber-400/10 text-amber-400"
                              : "bg-emerald-400/10 text-emerald-400"
                        }`}
                      >
                        {task.priority ?? "Medium"} Priority
                      </span>

                      {task.dueDate && (
                        <span
                          className={`text-xs ${
                            task.status !== "Done" &&
                            new Date(`${task.dueDate}T00:00:00`) <
                              new Date(new Date().toDateString())
                              ? "font-medium text-red-400"
                              : "text-[var(--text-secondary)]"
                          }`}
                        >
                          {task.status !== "Done" &&
                          new Date(`${task.dueDate}T00:00:00`) <
                            new Date(new Date().toDateString())
                            ? "Overdue · "
                            : "Due · "}
                          {new Date(
                            `${task.dueDate}T00:00:00`,
                          ).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                    </div>
                    <div className="flex items-center gap-3 sm:w-56 sm:justify-self-end">
                      <select
                        value={task.status}
                        onChange={(e) => {
                          const updatedTasks = tasks.map((t) =>
                            t.id === task.id
                              ? {
                                  ...t,
                                  status: e.target.value as Task["status"],
                                }
                              : t,
                          );
                          setTasks(updatedTasks);
                        }}
                        className="min-w-0 flex-1 appearance-none rounded-lg border border-[var(--border-color)] bg-[var(--card-bg)] px-3 py-2 text-xs text-[var(--text-primary)]"
                      >
                        <option
                          className="bg-[var(--card-bg)] text-[var(--text-primary)]"
                          value="To Do"
                        >
                          To Do
                        </option>
                        <option
                          className="bg-[var(--card-bg)] text-[var(--text-primary)]"
                          value="In Progress"
                        >
                          In Progress
                        </option>
                        <option
                          className="bg-[var(--card-bg)] text-[var(--text-primary)]"
                          value="Done"
                        >
                          Done
                        </option>
                      </select>

                      <button
                        type="button"
                        onClick={() => handleDeleteTask(task.id)}
                        className="shrink-0 cursor-pointer rounded-lg px-3 py-2 text-xs text-red-400 transition-all duration-200 hover:bg-red-400/15 hover:text-red-300 hover:shadow-sm active:scale-95"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-[var(--text-secondary)]">
                No tasks yet. Add your first task soon!
              </p>
            )}
          </div>
        </div>
      ) : (
        <p className="mt-6 text-[var(--text-secondary)]">Project not found.</p>
      )}
    </div>
  );
}

export default ProjectDetails;
