
import { useState, useEffect } from "react";

import {
  LayoutDashboard,
  CheckSquare,
  FolderKanban,
  Settings,
  Plus,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";
import type { LucideIcon } from "lucide-react";

interface Project {
  id: number;
  name: string;
  color?: string;
}

interface NavItemProps {
  label: string;
  icon: LucideIcon;
  to: string;
  onNavigate?: () => void;
}

function NavItem({ label, icon: Icon, to, onNavigate }: NavItemProps) {
  return (
    <NavLink
      to={to}
      end={to === "/"}
      onClick={onNavigate}
     className={({ isActive }) =>
  `flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all duration-200 ${
    isActive
      ? "bg-[var(--surface-bg)] text-[var(--accent-color)] shadow-sm"
      : "text-[var(--text-secondary)] hover:-translate-y-0.5 hover:bg-[var(--surface-bg)] hover:text-[var(--text-primary)] hover:brightness-110 hover:shadow-sm"
  }`
}
    >
      <Icon size={18} />
      <span>{label}</span>
    </NavLink>
  );
}

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
  const loadProjects = () => {
    const savedProjects = localStorage.getItem("flowspace-projects");

    setProjects(savedProjects ? JSON.parse(savedProjects) : []);
  };

  loadProjects();

  window.addEventListener("storage", loadProjects);
  window.addEventListener("flowspace-projects-updated", loadProjects);

  return () => {
    window.removeEventListener("storage", loadProjects);
    window.removeEventListener("flowspace-projects-updated", loadProjects);
  };
}, []);

  return (
    <div className="flex h-full flex-col p-4">
      {/* Logo */}
      <div className="mb-8 flex items-center gap-2 px-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg 	bg-[var(--accent-color)]]">
          <LayoutDashboard size={20} color="white" />
        </div>
        <span className="text-xl font-semibold text-[var(--text-primary)]">FlowSpace</span>
      </div>

      {/* Workspace */}
      <button className="mb-8 flex items-center justify-between rounded-lg border border-[var(--border-color)] p-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-md 	bg-[var(--accent-color)]/30 text-sm font-semibold text-[var(--accent-color)]">
            F
          </div>
          <div className="text-left">
            <p className="text-sm font-medium text-[var(--text-primary)]">My Workspace</p>
            <p className="text-xs text-[var(--text-secondary)]">Free Plan</p>
          </div>
        </div>
        <ChevronDown size={16} className="text-[var(--text-secondary)]" />
      </button>

      {/* Navigation */}
      <div className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
        Workspace
      </div>

      <nav className="space-y-1">
        <NavItem label="Overview" icon={LayoutDashboard} to="/" onNavigate={onNavigate} />
        <NavItem label="My Tasks" icon={CheckSquare} to="/tasks" onNavigate={onNavigate} />
        <NavItem label="Projects" icon={FolderKanban} to="/projects" onNavigate={onNavigate} />
      </nav>

      {/* Projects */}
      <div className="mb-3 mt-9 flex items-center justify-between px-3">
        <span className="text-sm font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
          Projects
        </span>
        <button
  type="button"
  onClick={() => {
    navigate("/projects?new=1");
    onNavigate?.();
  }}
  aria-label="Create a new project"
  title="Create a new project"
  className="rounded-md p-1 text-[var(--text-secondary)] transition hover:bg-[var(--surface-bg)] hover:text-[var(--text-primary)]"
>
  <Plus size={16} />
</button>
      </div>

     <div className="space-y-1">
  {projects.map((project) => (
    <NavLink
      key={project.id}
      to={`/projects/${project.id}`}
      onClick={onNavigate}
      className={({ isActive }) =>
  `flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all duration-200 ${
    isActive
      ? "bg-[var(--surface-bg)] text-[var(--accent-color)] shadow-sm"
      : "text-[var(--text-secondary)] hover:-translate-y-0.5 hover:bg-[var(--surface-bg)] hover:text-[var(--text-primary)] hover:brightness-110 hover:shadow-sm"
  }`
}
    >
     <span
  className="h-2 w-2 shrink-0 rounded-full"
  style={{ backgroundColor: project.color || "var(--accent-color)" }}
/>
      <span className="truncate">{project.name}</span>
    </NavLink>
  ))}
</div>

      {/* Settings */}
      <div className="mt-auto">
        <NavItem label="Settings" icon={Settings} to="/settings" onNavigate={onNavigate} />
      </div>
    </div>
  );
}

function Sidebar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const closeMobileMenu = () => setIsMobileOpen(false);

  return (
    <>
      {/* Desktop Sidebar */}
      {/* Desktop Sidebar */}
{/* Desktop Sidebar */}
<aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-[var(--border-color)] bg-[var(--sidebar-bg)] md:flex">
  <SidebarContent />
</aside>

      {/* Mobile Menu Button */}
      <button
        type="button"
        onClick={() => setIsMobileOpen(true)}
        aria-label="Open navigation menu"
       className="fixed left-4 top-3 z-50 rounded-lg border border-[var(--border-color)] bg-[var(--sidebar-bg)] p-2 text-[var(--text-primary)] md:hidden"
      >
        <Menu size={22} />
      </button>

      {/* Mobile Sidebar */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-[60] md:hidden">
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={closeMobileMenu}
            className="absolute inset-0 bg-black/60"
          />

          <aside className="absolute inset-y-0 left-0 w-72 border-r border-[var(--border-color)] bg-[var(--sidebar-bg)]">
            <button
              type="button"
              onClick={closeMobileMenu}
              aria-label="Close menu"
              className="absolute right-4 top-4 z-10 rounded-lg p-2 text-[#9BAA9F] hover:bg-[var(--surface-bg)] hover:text-[var(--text-primary)]"
            >
              <X size={20} />
            </button>

            <SidebarContent onNavigate={closeMobileMenu} />
          </aside>
        </div>
      )}
    </>
  );
}

export default Sidebar;
