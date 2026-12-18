import { useEffect, useState } from "react";
import { Pencil } from "lucide-react";
import { addActivity } from "../utils/activity";
import { useNavigate } from "react-router-dom";

interface Task {
  id: number;
  projectId: number;
  title: string;
  status: "To Do" | "In Progress" | "Done";
  priority?: "Low" | "Medium" | "High";
  dueDate?: string;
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
  const [priorityFilter, setPriorityFilter] = useState<
    "All" | "Low" | "Medium" | "High"
  >("All");

  const [selectedProjectId, setSelectedProjectid] = useState("all");

  const [isAddTaskOpen, setIsAddTaskOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const [newTaskTitle, setNewTaskTitle] = useState("");

  const [newTaskProjectId, setNewTaskProjectId] = useState("");

  const [newTaskStatus, setNewTaskStatus] = useState<
    "To Do" | "In Progress" | "Done"
  >("To Do");
  const [newTaskPriority, setNewTaskPriority] = useState<
    "Low" | "Medium" | "High"
  >("Medium");

  const [newTaskDueDate, setNewTaskDueDate] = useState("");
  const navigate = useNavigate();

  const [showMoreFilters, setShowMoreFilters] = useState(false);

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
      priority: newTaskPriority,
      dueDate: newTaskDueDate,
    };

    
    setTasks((currentTasks) => [...currentTasks, newTask]);

    setNewTaskTitle("");
    setNewTaskProjectId("");
    setNewTaskStatus("To Do");
    setIsAddTaskOpen(false);
    setNewTaskPriority("Medium");
    setNewTaskDueDate("");
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setNewTaskTitle(task.title);
    setNewTaskProjectId(String(task.projectId));
    setNewTaskStatus(task.status);
    setNewTaskPriority(task.priority ?? "Medium");
    setNewTaskDueDate(task.dueDate ?? "");
    setIsAddTaskOpen(true);
  };

  const handleUpdateTask = () => {
    if (!newTaskTitle.trim() || !newTaskProjectId) return;

    addActivity("task-updated", `Updated task: ${editingTask?.title}`);
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === editingTask?.id
          ? {
              ...task,
              title: newTaskTitle.trim(),
              projectId: Number(newTaskProjectId),
              status: newTaskStatus,
              priority: newTaskPriority,
              dueDate: newTaskDueDate,
            }
          : task,
      ),
    );

    setEditingTask(null);
    setIsAddTaskOpen(false);
    setNewTaskTitle("");
    setNewTaskProjectId("");
    setNewTaskStatus("To Do");
    setNewTaskPriority("Medium");
    setNewTaskDueDate("");
  };

  const handleDeleteTask = (taskId: number) => {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId),
    );
  };
  const handleUpdateTaskStatus = (
    taskId: number,
    newStatus: Task["status"],
  ) => {
    const task = tasks.find((task) => task.id === taskId);

    if (!task || task.status === newStatus) return;

    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, status: newStatus } : task,
      ),
    );

    if (newStatus === "Done") {
      addActivity("task-completed", `Completed task: ${task.title}`);
    } else {
      addActivity(
        "task-status-changed",
        `Changed "${task.title}" to ${newStatus}`,
      );
    }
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
    const matchesPriority =
      priorityFilter === "All" ||
      (task.priority ?? "Medium") === priorityFilter;

    return matchesFilter && matchesSearch && matchesProject && matchesPriority;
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
         onClick={() => {
  setEditingTask(null);
  setIsAddTaskOpen(true);
}}
          className="cursor-pointer rounded-lg bg-[var(--accent-color)] px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-hover)] hover:brightness-110 hover:shadow-lg hover:shadow-[var(--accent-color)]/25 active:translate-y-0"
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

      <div className="mt-5">
  <button
    type="button"
    onClick={() => setShowMoreFilters(!showMoreFilters)}
    className="flex w-full items-center justify-between rounded-lg border border-[var(--border-color)] bg-[var(--card-bg)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] sm:hidden"
  >
    More Filters
    <span>{showMoreFilters ? "−" : "+"}</span>
  </button>

  <div className={`${showMoreFilters ? "block" : "hidden"} mt-3 space-y-4 sm:block`}>
        <label className="text-sm text-[var(--text-secondary)]">
          Filter by priority:
        </label>

        <select
          value={priorityFilter}
          onChange={(e) =>
            setPriorityFilter(
              e.target.value as "All" | "Low" | "Medium" | "High",
            )
          }
          className="rounded-lg border border-[var(--border-color)] bg-[var(--card-bg)] px-4 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-color)]"
        >
          <option value="All">All Priorities</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
  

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
        </div>
        </div>
      <div className="mt-8 space-y-4">
       {tasks.length === 0 ? (
  <div className="rounded-xl border border-dashed border-[var(--border-color)] bg-[var(--card-bg)] p-10 text-center">
    <h2 className="text-lg font-semibold text-[var(--text-primary)]">
      {projects.length === 0
  ? "Create a project first"
  : "No tasks yet"}
    </h2>

   <p className="mt-2 text-sm text-[var(--text-secondary)]">
  {projects.length === 0
    ? "Tasks belong to projects. Create your first project to start adding and organizing tasks."
    : "Get started by creating your first task and organizing your work."}
</p>

    <button
     onClick={() => {
  if (projects.length === 0) {
    navigate("/projects?new=1");
    return;
  }

  setEditingTask(null);
  setIsAddTaskOpen(true);
}}
      className="mt-5 rounded-lg bg-[var(--accent-color)] px-4 py-2 text-sm font-medium text-white transition hover:bg-[var(--accent-hover)]"
    >
      {projects.length === 0
  ? "+ Create your first project"
  : "+ Add your first task"}
    </button>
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
              className="flex flex-col gap-4 rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-4 sm:p-5 transition-all duration-200 hover:border-[var(--accent-color)] hover:shadow-md hover:shadow-[var(--accent-color)]/10 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 items-start gap-3 sm:flex-1">
                <input
                  type="checkbox"
                  checked={task.status === "Done"}
                  onChange={(e) =>
                    handleUpdateTaskStatus(
                      task.id,
                      e.target.checked ? "Done" : "To Do",
                    )
                  }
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
              </div>

              <div className="flex items-center gap-3">
                <span className="rounded-full bg-[var(--surface-bg)] px-3 py-1 text-xs text-[var(--accent-color)]">
                  {task.status}
                </span>
                <button
                  type="button"
                  onClick={() => handleEditTask(task)}
                  className="text-[var(--text-secondary)] hover:text-[var(--accent-color)] transition-colors"
                  aria-label={`Edit ${task.title}`}
                >
                  <Pencil size={16} />
                </button>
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
            <h2 className="text-xl font-semibold text-[var(--text-primary)]">
              {editingTask ? "Edit Task" : "Add New Task"}
            </h2>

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

              {/* Priority */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[var(--text-primary)]">
                  Priority
                </label>
                <select
                  value={newTaskPriority}
                  onChange={(e) =>
                    setNewTaskPriority(
                      e.target.value as "Low" | "Medium" | "High",
                    )
                  }
                  className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--app-bg)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-color)]"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>

              {/* Due Date */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[var(--text-primary)]">
                  Due Date
                </label>
                <input
                  type="date"
                  value={newTaskDueDate}
                  onChange={(e) => setNewTaskDueDate(e.target.value)}
                  className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--app-bg)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-color)]"
                />
              </div>
            </div>

            <div className="mt-8 flex justify-end gap-3">
              <button
                onClick={() => {
                  setIsAddTaskOpen(false);
                  setEditingTask(null);
                }}
                className="cursor-pointer rounded-lg border border-[var(--border-color)] px-4 py-2 text-sm text-[var(--text-secondary)] transition-all duration-200 hover:bg-[var(--surface-bg)] hover:text-[var(--text-primary)] active:scale-95"
              >
                Cancel
              </button>

              <button
                onClick={editingTask ? handleUpdateTask : handleAddTask}
                className="cursor-pointer rounded-lg bg-[var(--accent-color)] px-4 py-2 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-hover)] hover:brightness-110 hover:shadow-md hover:shadow-[var(--accent-color)]/25 active:translate-y-0"
              >
                {editingTask ? "Save Changes" : "Save Task"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Tasks;
