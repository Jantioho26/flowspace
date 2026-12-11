import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Bell, ChevronDown, X } from "lucide-react";

interface SearchProject {
  id: number;
  name: string;
  description: string;
  status: "On Track" | "At Risk" | "Completed";
}

interface SearchTask {
  id: number;
  projectId: number;
  title: string;
  status: "To Do" | "In Progress" | "Done";
}


function Header() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const navigate = useNavigate();
  const searchRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if ( 
        searchRef.current && 
        !searchRef.current.contains(event.target as Node)
      ) {
        setSearchQuery("");
      }
  }
  document.addEventListener("mousedown", handleClickOutside);
  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };
  }, []);

  const projects: SearchProject[] = JSON.parse(
  localStorage.getItem("flowspace-projects") || "[]",
);

const tasks: SearchTask[] = JSON.parse(
  localStorage.getItem("flowspace-tasks") || "[]",
);

const inProgressTasks = tasks.filter(
  (task) => task.status === "In Progress"
);

const completedTasks = tasks.filter(
  (task) => task.status === "Done"
);

const atRiskProjects = projects.filter(
  (project) => project.status === "At Risk"
);

const filteredProjects = projects.filter((project) =>
  `${project.name} ${project.description}`
    .toLowerCase()
    .includes(searchQuery.toLowerCase())
);

const filteredTasks = tasks.filter((task) =>
  task.title.toLowerCase().includes(searchQuery.toLowerCase())
);

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between gap-3 border-b border-[var(--border-color)] bg-[var(--sidebar-bg)] px-4 md:px-8">
      {/* Search */}
      <div 
      ref={searchRef}
      className="relative ml-14 flex min-w-0 flex-1 md:ml-0 md:w-80 md:flex-none">
        <div className="flex items-center gap-2 rounded-lg border border-[var(--border-color)] bg-[var(--app-bg)] px-3 py-2">
          <Search size={17} className="shrink-0 text-[var(--text-secondary)]" />

          <input
            type="text"
            placeholder="Search anything..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full min-w-0 bg-transparent text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-secondary)]"
          />

          {searchQuery && (
  <button
    onClick={() => setSearchQuery("")}
    className="shrink-0 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
    aria-label="Clear search"
  >
    <X size={16} />
  </button>
)}

<span className="hidden shrink-0 rounded border border-[var(--border-color)] px-1.5 py-0.5 text-xs text-[var(--text-secondary)] sm:inline">
  ⌘ K
</span>
        </div>
        {searchQuery && (
          <div className="absolute left-0 top-full z-50 mt-2 w-full rounded-lg border border-[var(--border-color)] bg-[var(--card-bg)] p-3 shadow-xl">
            {filteredProjects.length === 0 && filteredTasks.length === 0 ? (
              <p className="text-sm text-[var(--text-secondary)]">No results found.</p>
            ) : (
              <>
                {filteredProjects.map((project) => (
                  <button
                    key={project.id}
                    onClick={() => {
                      navigate(`/projects/${project.id}`);
                      setSearchQuery("");
                    }}
                    className="block w-full rounded-lg p-3 text-left text-sm text-[var(--text-primary)] hover:bg-[var(--surface-bg)]"
                  >
                    <span className="block text-[var(--accent-color)]">Project</span>
                    {project.name}
                  </button>
                ))}

                {filteredTasks.map((task) => (
                  <button
                    key={task.id}
                    onClick={() => {
                      navigate("/tasks");
                      setSearchQuery("");
                    }}
                    className="block w-full rounded-lg p-3 text-left text-sm text-[var(--text-primary)] hover:bg-[var(--surface-bg)]"
                  >
                    <span className="block text-[var(--accent-color)]">Task</span>
                    {task.title}
                  </button>
                ))}
              </>
            )}
          </div>
        )}
      </div>

      {/* User actions */}
      <div className="flex shrink-0 items-center gap-3 md:gap-5">
        <button
  onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
  className="relative text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
  aria-label="Notifications"
>
  <Bell size={20} />
{atRiskProjects.length + inProgressTasks.length + completedTasks.length > 0 && (
  <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-[var(--accent-color)]" />
)}
</button>
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent-color)] text-sm font-semibold text-[var(--text-primary)] md:h-9 md:w-9">
            J
          </div>

          <span className="hidden text-sm text-[var(--text-primary)] sm:inline">Joy</span>
          <ChevronDown size={15} className="hidden text-[var(--text-secondary)] sm:block" />
        </div>
        {isNotificationsOpen && (
  <div className="absolute right-4 top-16 z-50 w-80 rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-4 shadow-xl md:right-8">

    <h3 className="mb-4 font-semibold text-[var(--text-primary)]">
      Notifications
    </h3>

    {atRiskProjects.length === 0 &&
    inProgressTasks.length === 0 &&
    completedTasks.length === 0 ? (
      <p className="text-sm text-[var(--text-secondary)]">
        You're all caught up!
      </p>
    ) : (
      <div className="space-y-4">

       {atRiskProjects.map((project) => (
  <button
    key={project.id}
    onClick={() => {
      navigate(`/projects/${project.id}`);
      setIsNotificationsOpen(false);
    }}
    className="w-full rounded-lg p-3 text-left text-sm hover:bg-[var(--surface-bg)]"
  >
    <p className="font-medium text-[var(--accent-color)]">
      Project at risk
    </p>
    <p className="text-[var(--text-primary)]">{project.name}</p>
    <p className="mt-1 text-xs text-[var(--text-secondary)]">
      Click to view project →
    </p>
  </button>
))}

       {inProgressTasks.map((task) => (
  <button
    key={task.id}
    onClick={() => {
      navigate("/tasks");
      setIsNotificationsOpen(false);
    }}
    className="w-full rounded-lg p-3 text-left text-sm hover:bg-[var(--surface-bg)]"
  >
    <p className="font-medium text-[var(--accent-color)]">
      Task in progress
    </p>
    <p className="text-[var(--text-primary)]">{task.title}</p>
    <p className="mt-1 text-xs text-[var(--text-secondary)]">
      Click to view tasks →
    </p>
  </button>
))}

      {completedTasks.map((task) => (
  <button
    key={task.id}
    onClick={() => {
      navigate("/tasks");
      setIsNotificationsOpen(false);
    }}
    className="w-full rounded-lg p-3 text-left text-sm hover:bg-[var(--surface-bg)]"
  >
    <p className="font-medium text-[var(--accent-color)]">
      Task completed
    </p>
    <p className="text-[var(--text-primary)]">{task.title}</p>
    <p className="mt-1 text-xs text-[var(--text-secondary)]">
      Click to view tasks →
    </p>
  </button>
))}
      </div>
    )}
  </div>
)}
      </div>
    </header>
  );
}

export default Header;
