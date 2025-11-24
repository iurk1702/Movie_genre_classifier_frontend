import { useMemo } from "react";

interface HeatmapProps {
  data: Array<{ genre: string; [key: string]: number | string }>;
  size?: "small" | "medium" | "large";
}

export const Heatmap = ({ data, size = "medium" }: HeatmapProps) => {
  const genres = useMemo(() => data.map((d) => d.genre), [data]);
  
  const maxValue = useMemo(() => {
    let max = 0;
    data.forEach((row) => {
      Object.entries(row).forEach(([key, value]) => {
        if (key !== "genre" && typeof value === "number" && value > max) {
          max = value;
        }
      });
    });
    return max;
  }, [data]);

  const getColor = (value: number) => {
    if (value === 100) return "hsl(239, 84%, 67%)"; // Primary - diagonal
    const intensity = value / maxValue;
    if (intensity > 0.6) return "hsl(239, 84%, 75%)"; // Strong co-occurrence
    if (intensity > 0.4) return "hsl(188, 94%, 35%)"; // Medium co-occurrence (accent)
    if (intensity > 0.2) return "hsl(188, 86%, 50%)"; // Weak co-occurrence
    return "hsl(220, 13%, 91%)"; // Very weak (border color)
  };

  const cellSize = size === "small" ? "h-6 w-6" : size === "large" ? "h-12 w-12" : "h-8 w-8";
  const fontSize = size === "small" ? "text-[8px]" : size === "large" ? "text-xs" : "text-[10px]";

  return (
    <div className="overflow-x-auto">
      <div className="inline-block min-w-full">
        {/* Column headers */}
        <div className="flex">
          <div className={`${cellSize} flex-shrink-0`} />
          {genres.map((genre) => (
            <div
              key={genre}
              className={`${cellSize} flex items-center justify-center flex-shrink-0`}
            >
              <span className={`${fontSize} font-medium text-muted-foreground transform -rotate-45 origin-center whitespace-nowrap`}>
                {genre}
              </span>
            </div>
          ))}
        </div>

        {/* Data rows */}
        {data.map((row, rowIndex) => (
          <div key={row.genre} className="flex">
            {/* Row header */}
            <div className={`${cellSize} flex items-center justify-end pr-2 flex-shrink-0`}>
              <span className={`${fontSize} font-medium text-muted-foreground whitespace-nowrap`}>
                {row.genre}
              </span>
            </div>

            {/* Data cells */}
            {genres.map((genre) => {
              const value = row[genre] as number;
              return (
                <div
                  key={`${row.genre}-${genre}`}
                  className={`${cellSize} flex items-center justify-center border border-background flex-shrink-0 transition-transform hover:scale-110 hover:z-10 relative group`}
                  style={{ backgroundColor: getColor(value) }}
                  title={`${row.genre} → ${genre}: ${value}%`}
                >
                  <span className={`${fontSize} font-semibold ${value > 50 ? "text-white" : "text-foreground"}`}>
                    {value}
                  </span>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};
