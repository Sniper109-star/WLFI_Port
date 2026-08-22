import React from "react";

interface TableSkeletonProps {
  columns?: number;
  rows?: number;
  showAvatar?: boolean;
}

export const TableSkeleton: React.FC<TableSkeletonProps> = ({
  columns = 6,
  rows = 5,
  showAvatar = false,
}) => {
  return (
    <div className="w-full divide-y divide-zinc-800/60 animate-pulse">
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div
          key={`skeleton-row-${rowIndex}`}
          className="flex items-center justify-between py-4 px-4 gap-4"
        >
          {Array.from({ length: columns }).map((_, colIndex) => {
            // First column with avatar if requested
            if (colIndex === 0 && showAvatar) {
              return (
                <div
                  key={`skeleton-col-${rowIndex}-${colIndex}`}
                  className="flex items-center gap-3 min-w-[160px] flex-1"
                >
                  <div className="w-8 h-8 rounded-full bg-zinc-800/80 shrink-0" />
                  <div className="space-y-1.5 flex-1">
                    <div className="h-3.5 bg-zinc-800 rounded w-28" />
                    <div className="h-2.5 bg-zinc-900 rounded w-20" />
                  </div>
                </div>
              );
            }

            // Normal columns with varying realistic widths
            const widthClass =
              colIndex === 0
                ? "w-20"
                : colIndex === 1
                ? "w-36"
                : colIndex === columns - 1
                ? "w-16 ml-auto"
                : colIndex % 2 === 0
                ? "w-24"
                : "w-28";

            return (
              <div
                key={`skeleton-col-${rowIndex}-${colIndex}`}
                className="flex-1 flex items-center"
              >
                <div className={`h-3.5 bg-zinc-800/80 rounded ${widthClass}`} />
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export const CardSkeleton: React.FC<{ count?: number }> = ({ count = 4 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={`card-skeleton-${i}`}
          className="rounded-2xl bg-[#0c0e14] border border-[#1f2433] p-5 space-y-3"
        >
          <div className="flex justify-between items-center">
            <div className="h-3 bg-zinc-800 rounded w-24" />
            <div className="w-4 h-4 rounded bg-zinc-800" />
          </div>
          <div className="h-7 bg-zinc-800 rounded w-32" />
          <div className="h-2.5 bg-zinc-800/60 rounded w-full pt-2" />
        </div>
      ))}
    </div>
  );
};
