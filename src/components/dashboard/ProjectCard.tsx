
import { Link } from "react-router-dom";

interface ProjectCardProps {
  id: number;
  name: string;
  description: string;
  progress: number;
  status: "On Track" | "At Risk" | "Completed";
  dueDate: string;
}

function ProjectCard({
  id,
  name,
  description,
  progress,
  status,
  dueDate,
}: ProjectCardProps) {
  const statusColors = {
    "On Track": "bg-[var(--surface-bg)] text-[var(--accent-color)]",
    "At Risk": "bg-amber-500/10 text-amber-500",
    Completed: "bg-sky-500/10 text-sky-500",
  };

  return (
    <Link
      to={`/projects/${id}`}
      className="group block rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--accent-color)] hover:brightness-110 hover:shadow-lg hover:shadow-[var(--accent-color)]/10 focus-visible:outline-2 focus-visible:outline-[var(--accent-color)] active:translate-y-0"    >
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-medium text-[var(--text-primary)]">{name}</h3>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            {description}
          </p>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${statusColors[status]}`}
        >
          {status}
        </span>
      </div>

      <div className="mt-6">
        <div className="mb-2 flex justify-between text-sm">
          <span className="text-[var(--text-secondary)]">Progress</span>
          <span className="text-[var(--text-primary)]">{progress}%</span>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-[var(--surface-bg)]">
          <div
            className="h-full rounded-full bg-[var(--accent-color)] transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="mt-5 border-t border-[var(--border-color)] pt-4">
        <p className="text-xs text-[var(--text-secondary)]">
          Due date: <span className="text-[var(--text-primary)]">{dueDate}</span>
        </p>
      </div>
    </Link>
  );
}

export default ProjectCard;
