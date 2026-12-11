import { useEffect, useState } from "react";

interface Task {
  id: number;
  projectId: number;
  title: string;
  status: "To Do" | "In Progress" | "Done";
}

interface Project {
  id: number;
  name: string;
  description: string;
  status: "On Track" | "At Risk" | "Completed";
  progress: number;
  dueDate: string;
}

function Tasks() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const savedTasks = localStorage.getItem("flowspace-tasks");
    return savedTasks ? (JSON.parse(savedTasks) as Task[]) : [];
  });

  const [projects] = useState<Project[]>(() => {
    const savedProjects = localStorage.getItem("flowspace-projects");
    return savedProjects ? (JSON.parse(savedProjects) as Project[]) : [];
  });

  const [activeFilter, setActiveFilter] = useState<
    "All" | "To Do" | "In Progress" | "Completed"
  >("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "name">("newest");

  const [selectedProjectId, setSelectedProjectid] = useState("all");

  const [isAddTaskOpen, setIsAddTaskOpen] = useState(false);

  const [newTaskTitle, setNewTaskTitle] = useState("");

  const [newTaskProjectId, setNewTaskProjectId] = useState("");

  const [newTaskStatus, setNewTaskStatus] = useState<
    "To Do" | "In Progress" | "Done"
  >("To Do");

  useEffect(() => {
    localStorage.setItem("flowspace-tasks", JSON.stringify(tasks));
  }, [tasks]);

  const getProjectName = (projectId: number) => {
    const project = projects.find((project) => project.id === projectId);

    return project ? project.name : "Unknown project";
  };

  const handleAddTask = () => {
    if (!newTaskTitle.trim() || !newTaskProjectId) return;

    const newTask: Task = {
      id: Date.now(),
      projectId: Number(newTaskProjectId),
      title: newTaskTitle.trim(),
      status: newTaskStatus,
    };

    setTasks((currentTasks) => [...currentTasks, newTask]);

    setNewTaskTitle("");
    setNewTaskProjectId("");
    setNewTaskStatus("To Do");
    setIsAddTaskOpen(false);
  };

  const handleDeleteTask = (taskId: number) => {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId),
    );
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesFilter =
      activeFilter === "All" ||
      (activeFilter === "Completed"
        ? task.status === "Done"
        : task.status === activeFilter);

    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesProject =
      selectedProjectId === "all" ||
      task.projectId === Number(selectedProjectId);

    return matchesFilter && matchesSearch && matchesProject;
  });
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (sortBy === "newest") {
      return b.id - a.id;
    }
    if (sortBy === "oldest") {
      return a.id - b.id;
    }
    return a.title.localeCompare(b.title);
  });

  return (
    <div className="p-8">
      <h1 className="text-2xl font-semibold text-[var(--text-primary)]">
        My Tasks
      </h1>

      <p className="mt-2 text-sm text-[var(--text-secondary)]">
        Manage and track your assigned tasks.
      </p>
      <div className="mt-6 flex justify-end">
        <button
          onClick={() => setIsAddTaskOpen(true)}
          className="cursor-pointer rounded-lg bg-[var(--accent-color)] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[var(--accent-hover)]"
        >
          + Add Task
        </button>
      </div>

      {/* Search */}
      <div className="mt-8">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search tasks..."
          className="w-full max-w-md rounded-lg border border-[var(--border-color)] bg-[var(--card-bg)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-secondary)] focus:border-[var(--accent-color)]"
        />
      </div>

      {/* Status Filters */}
      <div className="mt-5 flex flex-wrap gap-3">
        {(["All", "To Do", "In Progress", "Completed"] as const).map(
          (filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                activeFilter === filter
                  ? "bg-[var(--accent-color)] text-white"
                  : "border border-[var(--border-color)] bg-[var(--card-bg)] text-[var(--text-secondary)] hover:bg-[var(--surface-bg)]"
              }`}
            >
              {filter}
            </button>
          ),
        )}
      </div>

      {/* Project and Sort */}
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <select
          value={selectedProjectId}
          onChange={(e) => setSelectedProjectid(e.target.value)}
          className="rounded-lg border border-[var(--border-color)] bg-[var(--card-bg)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-color)]"
        >
          <option value="all">All projects</option>
          {projects.map((project) => (
            <option key={project.id} value={project.id}>
              {project.name}
            </option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(e) =>
            setSortBy(e.target.value as "newest" | "oldest" | "name")
          }
          className="rounded-lg border border-[var(--border-color)] bg-[var(--card-bg)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-color)]"
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="name">Task name (A–Z)</option>
        </select>
      </div>

      <div className="mt-8 space-y-4">
        {tasks.length === 0 ? (
          <div className="rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-8 text-center">
            <h2 className="text-lg font-medium text-[var(--text-primary)]">
              No tasks yet
            </h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Your tasks will appear here.
            </p>
          </div>
        ) : filteredTasks.length === 0 ? (
          <div className="rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-8 text-center">
            <h2 className="text-lg font-medium text-[var(--text-primary)]">
              No matching tasks
            </h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Try changing your search or filter.
            </p>
          </div>
        ) : (
          sortedTasks.map((task) => (
            <div
              key={task.id}
              className="flex items-center justify-between rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-5"
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={task.status === "Done"}
                  onChange={(e) => {
                    setTasks((currentTasks) =>
                      currentTasks.map((currentTask) =>
                        currentTask.id === task.id
                          ? {
                              ...currentTask,
                              status: e.target.checked ? "Done" : "To Do",
                            }
                          : currentTask,
                      ),
                    );
                  }}
                  className="h-4 w-4 cursor-pointer accent-[var(--accent-color)]"
                />

                <div>
                  <p
                    className={`font-medium ${
                      task.status === "Done"
                        ? "text-[var(--text-secondary)] line-through"
                        : "text-[var(--text-primary)]"
                    }`}
                  >
                    {task.title}
                  </p>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {getProjectName(task.projectId)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="rounded-full bg-[var(--surface-bg)] px-3 py-1 text-xs text-[var(--accent-color)]">
                  {task.status}
                </span>

                <button
                  type="button"
                  onClick={() => handleDeleteTask(task.id)}
                  className="cursor-pointer rounded-lg px-3 py-2 text-sm text-red-400 transition hover:bg-red-400/10"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
      {isAddTaskOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-6">
            <h2 className="text-xl font-semibold text-[var(--text-primary)]">Add New Task</h2>

            <div className="mt-6 space-y-4">
              <div>
                <label className="mb-2 block text-sm text-[var(--text-secondary)]">
                  Task Name
                </label>
                <input
                  type="text"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  placeholder="Enter task name"
                  className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--app-bg)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-color)]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-[var(--text-secondary)]">
                  Project
                </label>
                <select
                  value={newTaskProjectId}
                  onChange={(e) => setNewTaskProjectId(e.target.value)}
                  className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--app-bg)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-color)]"
                >
                  <option value="">Select a project</option>
                  {projects.map((project) => (
                    <option key={project.id} value={project.id}>
                      {project.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-[var(--text-secondary)]">
                  Status
                </label>
                <select
                  value={newTaskStatus}
                  onChange={(e) =>
                    setNewTaskStatus(e.target.value as Task["status"])
                  }
                  className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--app-bg)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-color)]"
                >
                  <option value="To Do">To Do</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Done">Done</option>
                </select>
              </div>
            </div>

            <div className="mt-8 flex justify-end gap-3">
              <button
                onClick={() => setIsAddTaskOpen(false)}
                className="cursor-pointer rounded-lg border border-[var(--border-color)] px-4 py-2 text-sm text-[var(--text-secondary)] hover:bg-[var(--surface-bg)]"
              >
                Cancel
              </button>

              <button
                onClick={handleAddTask}
                className="cursor-pointer rounded-lg bg-[var(--accent-color)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--accent-hover)]"
              >
                Save Task
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Tasks;
