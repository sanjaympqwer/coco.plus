import { cn } from "@/lib/utils";
import type { DeviceStatus } from "@/lib/types";
import { Badge } from "@/components/ui/badge";

type StatusBadgeProps = {
  status: DeviceStatus;
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const statusConfig = {
    Active: {
      className: "bg-safe text-safe-foreground border-safe",
      dotClassName: "bg-safe-foreground",
    },
    Stopped: {
      className: "bg-accent text-accent-foreground border-accent",
      dotClassName: "bg-accent-foreground",
    },
    Offline: {
      className: "bg-muted text-muted-foreground border-muted-foreground/20",
      dotClassName: "bg-muted-foreground",
    },
  };

  const config = statusConfig[status];
  const isPulsing = status === "Active";

  return (
    <Badge
      variant="outline"
      className={cn("whitespace-nowrap", config.className)}
    >
      <div className="flex items-center gap-2">
        <span className="relative flex h-2 w-2">
          {isPulsing && (
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{backgroundColor: "currentColor"}}/>
          )}
          <span className="relative inline-flex rounded-full h-2 w-2" style={{backgroundColor: "currentColor"}}/>
        </span>
        {status}
      </div>
    </Badge>
  );
}
