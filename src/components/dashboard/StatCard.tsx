
import type { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

interface StatCardProps {
    title: string;
    value: number;
    icon: LucideIcon;
    description: string;
    to?: string;
}

function StatCard({
    title,
    value,
    icon: Icon,
    description,
    to,
}: StatCardProps) {
    const cardContent = (
        <>
            <div className="flex items-center justify-between">
                <p className="text-sm text-[var(--text-secondary)]">
                    {title}
                </p>
                <div className="rounded-lg bg-[var(--surface-bg)] p-2">
                    <Icon size={18} className="text-[var(--accent-color)]" />
                </div>
            </div>

            <h2 className="mt-4 text-3xl font-semibold text-[var(--text-primary)]">
                {value}
            </h2>

            <p className="mt-2 text-xs text-[var(--text-secondary)]">
                {description}
            </p>
        </>
    );

    if (to) {
        return (
            <Link
                to={to}
                className="group block rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-4 sm:p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--accent-color)] hover:brightness-110 hover:shadow-lg hover:shadow-[var(--accent-color)]/10 focus-visible:outline-2 focus-visible:outline-[var(--accent-color)] active:translate-y-0"
            >
                {cardContent}
            </Link>
        );
    }

    return (
        <div className="rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-4 sm:p-5">
            {cardContent}
        </div>
    );
}

export default StatCard;
