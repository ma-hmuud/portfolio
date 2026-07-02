"use client";

import { format } from "date-fns";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type Week = {
  firstDay: string;
  contributionDays: {
    date: string;
    contributionCount: number;
    color: string;
    weekday: number;
  }[];
};

type CalendarData = {
  totalContributions: number;
  weeks: Week[];
};

export function GithubCalendar({ calendar }: { calendar: CalendarData }) {
  const monthsSet = new Set<string>();

  function getHeatColor(contributionCount: number) {
    if (contributionCount === 0) return "var(--heat-0)";
    if (contributionCount > 25) return "var(--heat-4)";
    if (contributionCount > 15) return "var(--heat-3)";
    if (contributionCount > 7) return "var(--heat-2)";
    if (contributionCount > 0) return "var(--heat-1)";
    return `var(--heat-${contributionCount})`;
  }

  return (
    <div className="flex w-full max-w-5xl flex-col gap-3 justify-center overflow-x-auto">
      <TooltipProvider delayDuration={0}>
        <div className="flex gap-1">
          {calendar.weeks.map((week) => {
            // Using explicit date parsing to avoid timezone-related hydration mismatches
            const firstDayDate = new Date(week.firstDay);
            const month = format(firstDayDate, "MMM");

            function renderMonth() {
              if (monthsSet.has(month)) {
                return <p className="mb-1 h-4 text-xs opacity-0" />;
              }
              monthsSet.add(month);
              return (
                <p className="mb-1 h-4 text-xs text-muted-foreground">
                  {month}
                </p>
              );
            }

            return (
              <div
                key={firstDayDate.getTime()}
                className="flex w-3 flex-col gap-1"
              >
                {renderMonth()}

                {week.contributionDays.map((day) => {
                  const dayDate = new Date(day.date);
                  return (
                    <Tooltip key={`${day.contributionCount}-${dayDate.getTime()}`}>
                      <TooltipTrigger asChild>
                        <div
                          className="hover:scale-150 hover:z-10 transition-transform cursor-pointer"
                          style={{
                            backgroundColor: getHeatColor(day.contributionCount),
                            width: "12px",
                            height: "12px",
                            borderRadius: "0px",
                          }}
                        />
                      </TooltipTrigger>
                      <TooltipContent className="rounded-none border-border">
                        <p>
                          <span className="font-bold text-accent-foreground">
                            {day.contributionCount}
                          </span>{" "}
                          contributions on{" "}
                          <span className="text-muted-foreground">
                            {format(dayDate, "MMM d, yyyy")}
                          </span>
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  );
                })}
              </div>
            );
          })}
        </div>
      </TooltipProvider>

      <div className="flex w-full flex-col items-center justify-between gap-4 sm:flex-row mt-4">
        <p className="text-muted-foreground text-sm font-medium">
          {calendar.totalContributions} contributions in the last year
        </p>

        <div className="flex items-center gap-2">
          <p className="text-muted-foreground text-xs uppercase tracking-wider">
            Less
          </p>
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="w-3 h-3 rounded-none"
              style={{ backgroundColor: `var(--heat-${index})` }}
            />
          ))}
          <p className="text-muted-foreground text-xs uppercase tracking-wider">
            More
          </p>
        </div>
      </div>
    </div>
  );
}
