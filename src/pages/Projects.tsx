import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import { Plus, Search, Trash2, Pencil, FolderKanban } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { addActivity } from "../utils/activity";

interface Project {
  id: number;
  name: string;
  description: string;
  status: "On Track" | "At Risk" | "Completed";
  progress: number;
  dueDate: string;
  color?: string;
}

interface Task {
  id: number;
  projectId: number;
  title: string;
  status: "To Do" | "In Progress" | "Done";
}

const initialProjects: Project[] = [
  {
    id: 1,
    name: "Website Redesign",
    description: "Redesign company website",
    status: "On Track",
    progress: 75,
    dueDate: "Dec 15, 2026",
    color: "#A3C4A9",
  },
  {
    id: 2,
    name: "Marketing Campaign",
    description: "Launch upcoming campaign",
    status: "At Risk",
    progress: 45,
    dueDate: "Dec 20, 2026",
    color: "#D6AD65",
  },
  {
    id: 3,
    name: "Mobile App",
    description: "Build mobile experience",
    status: "Completed",
    progress: 100,
    dueDate: "Nov 28, 2026",
    color: "#C49ACB",
  },
  {
    id: 4,
    name: "Customer Dashboard",
    description: "Create analytics dashboard",
    status: "On Track",
    progress: 30,
    dueDate: "Dec 30, 2026",
    color: "#8FAED6",
  },
];

function Projects() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [projects, setProjects] = useState<Project[]>(() => {
    const savedProjects = localStorage.getItem("flowspace-projects");

    if (savedProjects) {
      const parsedProjects = JSON.parse(savedProjects) as Project[];

      return parsedProjects.map((project) => {
        const initialProject = initialProjects.find(
          (item) => item.id === project.id,
        );

        return {
          ...project,
          color: project.color || initialProject?.color,
        };
      });
    }

    return initialProjects;
  });
  const [tasks] = useState<Task[]>(() => {
    const savedTasks = localStorage.getItem("flowspace-tasks");

    return savedTasks ? (JSON.parse(savedTasks) as Task[]) : [];
  });

  useEffect(() => {
    localStorage.setItem("flowspace-projects", JSON.stringify(projects));

    window.dispatchEvent(new Event("flowspace-projects-updated"));
  }, [projects]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  const [newProject, setNewProject] = useState({
    name: "",
    description: "",
    status: "On Track" as Project["status"],
    dueDate: "",
  });

  const getProjectProgress = (projectId: number) => {
    const projectTasks = tasks.filter((task) => task.projectId === projectId);

    if (projectTasks.length === 0) return 0;

    const completedTasks = projectTasks.filter(
      (task) => task.status === "Done",
    ).length;

    return Math.round((completedTasks / projectTasks.length) * 100);
  };

  function handleAddProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (editingProject) {
        addActivity(
            "project-updated", 
            `Updated project: ${editingProject.name}`,
        );
      // Update the existing project
      setProjects((currentProjects) =>
        currentProjects.map((project) =>
          project.id === editingProject.id
            ? {
                ...project,
                name: newProject.name.trim(),
                description: newProject.description.trim(),
                status: newProject.status,
                dueDate: newProject.dueDate,
              }
            : project,
        ),
      );
    } else {
      // Create a brand-new project
      addActivity(
      "project-created",
      `Created project: ${newProject.name.trim()}`,
      );
      const projectColors = [
        "#A3C4A9",
        "#D6AD65",
        "#8FAED6",
        "#C49ACB",
        "#D68F8F",
        "#83B8B0",
      ];

      const project: Project = {
        id: Date.now(),
        name: newProject.name.trim(),
        description: newProject.description.trim(),
        status: newProject.status,
        progress: 0,
        dueDate: newProject.dueDate,
        color: projectColors[projects.length % projectColors.length],
      };

      setProjects((currentProjects) => [...currentProjects, project]);
    }

    setNewProject({
      name: "",
      description: "",
      status: "On Track",
      dueDate: "",
    });

    setEditingProject(null);
    setIsModalOpen(false);
  }
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredProjects = projects.filter((project) => {
    const matchesSearch = project.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter = filter === "All" || project.status === filter;

    return matchesSearch && matchesFilter;
  });

  const statusColors = {
    "On Track": "bg-[#527A60]/20 text-[#A3C4A9]",
    "At Risk": "bg-amber-500/10 text-amber-400",
    Completed: "bg-sky-500/10 text-sky-400",
  };

  function handleDeleteProject(id: number) {
    setProjects((currentProjects) =>
      currentProjects.filter((project) => project.id !== id),
    );
  }
  function handleEditProject(project: Project) {
    setEditingProject(project);

    setNewProject({
      name: project.name,
      description: project.description,
      status: project.status,
      dueDate: project.dueDate,
    });

    setIsModalOpen(true);
  }

  const emptyState = (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border-color)] bg-[var(--card-bg)] px-6 py-10 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[var(--surface-bg)]">
        <FolderKanban size={26} className="text-[var(--accent-color)]" />
      </div>

      <h3 className="text-lg font-semibold text-[var(--text-primary)]">
        No projects yet
      </h3>

      <p className="mt-2 max-w-sm text-sm text-[var(--text-secondary)]">
        Create your first project to start organizing your work.
      </p>

      <button
        onClick={() => {
          setEditingProject(null);
          setNewProject({
            name: "",
            description: "",
            status: "On Track",
            dueDate: "",
          });
          setIsModalOpen(true);
        }}
        className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[var(--accent-color)] px-4 py-2 text-sm font-medium text-white transition hover:bg-[var(--accent-hover)]"
      >
        <Plus size={16} />
        Create Project
      </button>
    </div>
  );

  return (
    <div className="p-8">
      {/* Heading */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--text-primary)]">
            Projects
          </h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            View and manage all your workspace projects.
          </p>
        </div>

        <button
          onClick={() => {
            setEditingProject(null);
            setNewProject({
              name: "",
              description: "",
              status: "On Track",
              dueDate: "",
            });
            setIsModalOpen(true);
          }}
          className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[var(--accent-color)] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[var(--accent-hover)]"
        >
          <Plus size={17} />
          Add Project
        </button>
      </div>

    {/* Search and filters */}
{projects.length > 0 && (
  <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
    <div className="flex w-full max-w-sm items-center gap-3 rounded-lg border border-[var(--border-color)] bg-[var(--card-bg)] px-3 py-2.5">
      <Search size={17} className="text-[var(--text-secondary)]" />
      <input
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search projects..."
        className="w-full bg-transparent text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-secondary)]"
      />
    </div>

    <select
      value={filter}
      onChange={(event) => setFilter(event.target.value)}
      className="rounded-lg border border-[var(--border-color)] bg-[var(--card-bg)] px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none"
    >
      <option value="All">All Projects</option>
      <option value="On Track">On Track</option>
      <option value="At Risk">At Risk</option>
      <option value="Completed">Completed</option>
    </select>
  </div>
)}

      {/* Projects table */}

      {/* Mobile Project Cards */}
      <div className="space-y-4 md:hidden">
        {filteredProjects.length === 0
          ? emptyState
          : filteredProjects.map((project) => (
              <div
                key={project.id}
                className="rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <Link
                      to={`/projects/${project.id}`}
                      className="font-medium text-[var(--text-primary)] hover:text-[var(--accent-color)]"
                    >
                      {project.name}
                    </Link>

                    <p className="mt-1 text-sm text-[var(--text-secondary)]">
                      {project.description}
                    </p>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${statusColors[project.status]}`}
                  >
                    {project.status}
                  </span>
                </div>

                {/* Progress */}
                <div className="mt-5">
                  <div className="mb-2 flex justify-between text-xs text-[var(--text-secondary)]">
                    <span>Progress</span>
                    <span>{getProjectProgress(project.id)}%</span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-[var(--surface-bg)]">
                    <div
                      className="h-full rounded-full bg-[var(--accent-color)]"
                      style={{ width: `${getProjectProgress(project.id)}%` }}
                    />
                  </div>
                </div>

                {/* Due Date and Actions */}
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--border-color)] pt-4">
                  <div>
                    <p className="text-xs text-[var(--text-secondary)]">
                      Due date
                    </p>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">
                      {project.dueDate
                        ? new Date(
                            `${project.dueDate}T12:00:00`,
                          ).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })
                        : "No due date"}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleEditProject(project)}
                      className="flex h-11 w-11 items-center justify-center rounded-lg text-[var(--text-secondary)] transition hover:bg-[var(--surface-bg)] hover:text-[var(--accent-color)]"
                      title="Edit project"
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDeleteProject(project.id)}
                      className="flex h-11 w-11 items-center justify-center rounded-lg text-[#829187] transition hover:bg-red-500/10 hover:text-red-400"
                      title="Delete project"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
      </div>

      {/* Desktop Project Table */}
      <div className="hidden overflow-x-auto rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] md:block">
        <table className="w-full text-left">
          <thead className="border-b border-[var(--border-color)]">
            <tr className="text-xs uppercase tracking-wider text-[var(--text-secondary)]">
              <th className="px-6 py-4 font-medium">Project</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium">Progress</th>
              <th className="px-6 py-4 font-medium">Due Date</th>
              <th className="px-6 py-4 font-medium">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[var(--border-color)]">
            {filteredProjects.map((project) => (
              <tr
                key={project.id}
                className="transition hover:bg-[var(--surface-bg)]"
              >
                <td className="px-6 py-4">
                  <Link
                    to={`/projects/${project.id}`}
                    className="text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-color)]"
                  >
                    {project.name}
                  </Link>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {project.description}
                  </p>
                </td>

                <td className="px-6 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${statusColors[project.status]}`}
                  >
                    {project.status}
                  </span>
                </td>

                <td className="min-w-48 px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--surface-bg)]">
                      <div
                        className="h-full rounded-full bg-[var(--accent-color)]"
                        style={{ width: `${getProjectProgress(project.id)}%` }}
                      />
                    </div>
                    <span className="text-xs text-[var(--text-primary)]">
                      {getProjectProgress(project.id)}%
                    </span>
                  </div>
                </td>

                <td className="whitespace-nowrap px-6 py-4 text-sm text-[var(--text-secondary)]">
                  {project.dueDate
                    ? new Date(
                        `${project.dueDate}T12:00:00`,
                      ).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })
                    : "No due date"}
                </td>

                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleEditProject(project)}
                      className="rounded-lg p-2 text-[var(--text-secondary)] transition hover:bg-[var(--surface-bg)] hover:text-[var(--accent-color)]"
                      title="Edit project"
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDeleteProject(project.id)}
                      className="rounded-lg p-2 text-[#829187] transition hover:bg-red-500/10 hover:text-red-400"
                      title="Delete project"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {filteredProjects.length === 0 && (
              <tr>
                <td colSpan={5} className="p-6">
                  {emptyState}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-xs text-[var(--text-secondary)]">
        Showing {filteredProjects.length} of {projects.length} projects
      </p>
      {(isModalOpen || searchParams.get("new") === "1") && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-lg rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-6 shadow-2xl">
            <h2 className="mb-6 text-xl font-semibold text-[var(--text-primary)]">
              {editingProject ? "Edit Project" : "Create Project"}
            </h2>

            <form onSubmit={handleAddProject} className="space-y-4">
              <input
                required
                value={newProject.name}
                onChange={(event) =>
                  setNewProject({ ...newProject, name: event.target.value })
                }
                placeholder="Project name"
                className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--app-bg)] p-3 text-sm text-[var(--text-primary)]"
              />

              <textarea
                value={newProject.description}
                onChange={(event) =>
                  setNewProject({
                    ...newProject,
                    description: event.target.value,
                  })
                }
                placeholder="Project description"
                className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--app-bg)] p-3 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-color)]"
              />

              <select
                value={newProject.status}
                onChange={(event) =>
                  setNewProject({
                    ...newProject,
                    status: event.target.value as Project["status"],
                  })
                }
                className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--app-bg)] p-3 text-sm - text-[var(--text-primary)]"
              >
                <option value="On Track">On Track</option>
                <option value="At Risk">At Risk</option>
                <option value="Completed">Completed</option>
              </select>

              <input
                required
                type="date"
                value={newProject.dueDate}
                onChange={(event) =>
                  setNewProject({ ...newProject, dueDate: event.target.value })
                }
                className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--app-bg)] p-3 text-sm - text-[var(--text-primary)]"
              />

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsModalOpen(false);
                    setSearchParams({}, { replace: true });
                  }}
                  className="cursor-pointer rounded-lg px-4 py-2 text-sm text-[var(--text-secondary)] transition-all duration-200 hover:bg-[var(--surface-bg)] hover:text-[var(--text-primary)] active:scale-95"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="cursor-pointer rounded-lg bg-[var(--accent-color)] px-4 py-2 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-hover)] hover:brightness-110 hover:shadow-md hover:shadow-[var(--accent-color)]/25 active:translate-y-0"
                >
                  {editingProject ? "Save Changes" : "Create Project"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Projects;
