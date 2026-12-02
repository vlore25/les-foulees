"use client";

import { cn } from "@/src/lib/utils";

export type EventFilterType = "future" | "past";

interface EventFilterProps {
    filter: EventFilterType;
    onFilterChange: (filter: EventFilterType) => void;
    futureCount?: number;
    pastCount?: number;
    className?: string;
}

export default function EventFilter({
    filter,
    onFilterChange,
    futureCount,
    pastCount,
    className,
}: EventFilterProps) {
    return (
        <div className={cn("flex", className)}>
            <div className="inline-flex">
                <button
                    type="button"
                    onClick={() => onFilterChange("future")}
                    className={cn(
                        "px-3 py-2.5 text-sm sm:text-lg transition-all duration-300 font-bold hover:cursor-pointer",
                        filter === "future"
                            ? "bg-primary text-primary-foreground rounded-sm"
                            : "text-muted-foreground hover:text-primary"
                    )}
                >
                    À venir {futureCount !== undefined ? `(${futureCount})` : null}
                </button>
                <button
                    type="button"
                    onClick={() => onFilterChange("past")}
                    className={cn(
                        "px-3 py-2.5 text-sm sm:text-lg transition-all duration-300 font-bold hover:cursor-pointer",
                        filter === "past"
                            ? "bg-primary text-primary-foreground rounded-sm"
                            : "text-muted-foreground hover:text-primary"
                    )}
                >
                    Passés {pastCount !== undefined ? `(${pastCount})` : null}
                </button>
            </div>
        </div>
    );
}
