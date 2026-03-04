"use client";

import { useState } from "react";
import { ConversationDialog } from "@/components/features/conversation-dialog";
import { AutopilotBadge } from "@/components/ui/autopilot-badge";
import { conversationExamples } from "./conversation-examples";
import { cn } from "@/lib/utils";

interface TicketCategory {
  category: string;
  percentage: number;
  /** If false, shown under "Requires Human Review". Defaults to true (Autopilot). */
  autopilot?: boolean;
}

interface CaseTicketDistributionProps {
  data: TicketCategory[];
}

// Generate teal color based on percentage - darker for larger, lighter for smaller
const getWilmoColorByPercentage = (
  percentage: number,
  maxPercentage: number,
) => {
  // Normalize percentage to 0-1 range based on max
  const ratio = percentage / maxPercentage;
  // Lightness goes from 0.35 (darkest/largest) to 0.60 (lightest/smallest)
  const lightness = 0.6 - ratio * 0.25;
  // Chroma slightly decreases for lighter colors
  const chroma = 0.1 + ratio * 0.04;
  return `oklch(${lightness} ${chroma} 175)`;
};

function createPieChartPath(
  percentage: number,
  startAngle: number,
  radius: number,
  centerX: number,
  centerY: number,
): string {
  const angle = (percentage / 100) * 360;
  const endAngle = startAngle + angle;

  const startAngleRad = ((startAngle - 90) * Math.PI) / 180;
  const endAngleRad = ((endAngle - 90) * Math.PI) / 180;

  // Round coordinates to 2 decimal places to ensure consistent server/client rendering
  const x1 =
    Math.round((centerX + radius * Math.cos(startAngleRad)) * 100) / 100;
  const y1 =
    Math.round((centerY + radius * Math.sin(startAngleRad)) * 100) / 100;
  const x2 = Math.round((centerX + radius * Math.cos(endAngleRad)) * 100) / 100;
  const y2 = Math.round((centerY + radius * Math.sin(endAngleRad)) * 100) / 100;

  const largeArcFlag = angle > 180 ? 1 : 0;

  return `M ${centerX} ${centerY} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;
}

export function CaseTicketDistribution({ data }: CaseTicketDistributionProps) {
  const [hoveredSegment, setHoveredSegment] = useState<string | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleCategoryClick = (category: string) => {
    // Only open dialog if conversation example exists for this category
    if (conversationExamples[category]) {
      setSelectedCategory(category);
      setDialogOpen(true);
    }
  };

  const radius = 180;
  const centerX = 225;
  const centerY = 225;
  const size = 450;

  // Split by autopilot status (default autopilot: true for backwards compatibility)
  const autopilotItems = data.filter((item) => item.autopilot !== false);
  const manualItems = data.filter((item) => item.autopilot === false);
  const totalPercentage = data.reduce((sum, item) => sum + item.percentage, 0);
  const remainingPercentage = Math.max(0, 100 - totalPercentage);

  // Sort by percentage descending (largest first = darkest color)
  const sortedAutopilot = [...autopilotItems].sort(
    (a, b) => b.percentage - a.percentage,
  );

  // Merge manual items with same category (e.g. multiple "Other") and add remainder to "Other"
  const manualByCategory = manualItems.reduce(
    (acc, item) => {
      const key = item.category;
      acc[key] = (acc[key] ?? 0) + item.percentage;
      return acc;
    },
    {} as Record<string, number>,
  );
  if (remainingPercentage > 0) {
    manualByCategory["Other"] =
      (manualByCategory["Other"] ?? 0) + remainingPercentage;
  }
  const sortedManual = Object.entries(manualByCategory)
    .map(([category, percentage]) => ({
      category,
      percentage,
      autopilot: false as const,
    }))
    .sort((a, b) => b.percentage - a.percentage);

  const maxPercentage = Math.max(
    sortedAutopilot[0]?.percentage || 1,
    sortedManual[0]?.percentage || 1,
  );

  const allData = [
    ...sortedAutopilot.map((item) => ({ ...item, autopilot: true as const })),
    ...sortedManual.map((item) => ({ ...item, autopilot: false as const })),
  ];

  let currentAngle = 0;
  const segments = allData.map((item, i) => {
    const path = createPieChartPath(
      item.percentage,
      currentAngle,
      radius,
      centerX,
      centerY,
    );
    const angle = currentAngle;
    currentAngle += (item.percentage / 100) * 360;
    const isManual = item.autopilot === false;
    return {
      ...item,
      path,
      angle,
      colorIndex: i,
      isRemaining: isManual,
      color: !isManual
        ? getWilmoColorByPercentage(item.percentage, maxPercentage)
        : null,
    };
  });

  const hoveredData = segments.find((s) => s.category === hoveredSegment);

  return (
    <section className="py-24 lg:py-32 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">
            Ticket Distribution
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-serif font-medium tracking-tight text-foreground">
            A breakdown of support volume
          </h2>
          <p className="mt-4 text-muted-foreground">
            Shipping and returns make up the majority of inquiries, all handled
            on Autopilot.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Legend */}
          <div className="order-2 md:order-1">
            {/* Wilmo Autopilot Section */}
            <div className="mb-4">
              <AutopilotBadge className="mb-3">
                Handled by Wilmo Autopilot
              </AutopilotBadge>
              <div className="space-y-2 border border-primary/20 rounded-sm p-3 bg-primary/5">
                {segments
                  .filter((s) => !s.isRemaining)
                  .map((segment) => {
                    const hasConversation =
                      !!conversationExamples[segment.category];
                    return (
                      <div
                        key={segment.category}
                        onClick={() =>
                          hasConversation &&
                          handleCategoryClick(segment.category)
                        }
                        className={cn(
                          "flex items-center justify-between gap-4",
                          hasConversation &&
                            "cursor-pointer hover:bg-primary/10 transition-colors rounded-sm p-2 -m-2",
                        )}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className="w-3 h-3 rounded-sm shrink-0"
                            style={{
                              backgroundColor: segment.color || undefined,
                            }}
                          />
                          <span className="text-sm text-foreground">
                            {segment.category}
                          </span>
                        </div>
                        <span className="text-sm font-semibold text-primary tabular-nums">
                          {segment.percentage}%
                        </span>
                      </div>
                    );
                  })}
              </div>
            </div>

            {/* Not Automated Section */}
            {segments.some((s) => s.isRemaining) && (
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Requires Human Review
                  </span>
                </div>
                {segments
                  .filter((s) => s.isRemaining)
                  .map((segment) => {
                    const hasConversation =
                      !!conversationExamples[segment.category];
                    return (
                      <div
                        key={segment.category}
                        onClick={() =>
                          hasConversation &&
                          handleCategoryClick(segment.category)
                        }
                        className={cn(
                          "flex items-center justify-between gap-4 p-3 border border-dashed border-border rounded-sm bg-secondary/30",
                          hasConversation &&
                            "cursor-pointer hover:bg-secondary/50 transition-colors",
                        )}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-3 h-3 rounded-sm shrink-0 bg-muted-foreground/40" />
                          <span className="text-sm text-muted-foreground">
                            {segment.category}
                          </span>
                        </div>
                        <span className="text-sm font-semibold text-muted-foreground tabular-nums">
                          {segment.percentage}%
                        </span>
                      </div>
                    );
                  })}
              </div>
            )}
          </div>

          {/* Pie Chart */}
          <div className="flex justify-center md:justify-end order-1 md:order-2 w-full">
            <div
              className="relative w-full max-w-[300px] sm:max-w-[350px] md:max-w-[400px] lg:max-w-[450px] aspect-square"
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                setMousePosition({
                  x: e.clientX - rect.left,
                  y: e.clientY - rect.top,
                });
              }}
            >
              <svg
                width="100%"
                height="100%"
                viewBox={`0 0 ${size} ${size}`}
                className="overflow-visible"
              >
                {segments.map((segment) => {
                  const hasConversation =
                    !!conversationExamples[segment.category];
                  return (
                    <path
                      key={segment.category}
                      d={segment.path}
                      style={{
                        fill: segment.isRemaining
                          ? "oklch(0.6 0.01 250 / 0.3)"
                          : segment.color || undefined,
                      }}
                      stroke="var(--background)"
                      strokeWidth="3"
                      className={cn(
                        "transition-opacity",
                        hasConversation && "hover:opacity-80 cursor-pointer",
                      )}
                      onMouseEnter={() => setHoveredSegment(segment.category)}
                      onMouseLeave={() => setHoveredSegment(null)}
                      onClick={() =>
                        hasConversation && handleCategoryClick(segment.category)
                      }
                    />
                  );
                })}
              </svg>

              {/* Tooltip */}
              {hoveredSegment && hoveredData && (
                <div
                  className="absolute pointer-events-none z-10 bg-card border border-border rounded-sm px-3 py-2 shadow-lg"
                  style={{
                    left: `${mousePosition.x + 10}px`,
                    top: `${mousePosition.y - 10}px`,
                    transform: "translateY(-100%)",
                  }}
                >
                  <p className="text-sm font-semibold text-foreground">
                    {hoveredData.category}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {hoveredData.percentage}%
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <ConversationDialog
        category={selectedCategory}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      />
    </section>
  );
}

//fix pie chart
