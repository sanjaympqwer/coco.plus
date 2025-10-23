import { PageHeader } from "@/components/page-header";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Bell, AlertTriangle, CheckCircle2, Truck } from "lucide-react";
import { notifications } from "@/lib/data";
import { cn } from "@/lib/utils";
import type { NotificationType } from "@/lib/types";
import { NotificationActions } from "./notification-actions";

const typeConfig: Record<
  NotificationType,
  { icon: React.ElementType; color: string }
> = {
  warning: { icon: AlertTriangle, color: "text-accent" },
  safe: { icon: CheckCircle2, color: "text-safe" },
  movement: { icon: Truck, color: "text-primary" },
};

export default function NotificationsPage() {
  return (
    <div>
      <PageHeader title="Notifications" />
      <Card>
        <CardContent className="p-0">
          <div className="divide-y">
            {notifications.map((notification) => {
              const config = typeConfig[notification.type];
              return (
                <div
                  key={notification.id}
                  className={cn(
                    "flex items-start gap-4 p-4",
                    !notification.isRead && "bg-blue-50"
                  )}
                >
                  <div
                    className={cn(
                      "rounded-full p-2 bg-muted",
                      config.color
                    )}
                  >
                    <config.icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 grid gap-1">
                    <p className="font-medium">{notification.message}</p>
                    <p className="text-sm text-muted-foreground">
                      {notification.timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}{" "}
                      -{" "}
                      {notification.timestamp.toLocaleDateString([], {
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                  {notification.type === 'warning' && (
                     <NotificationActions notification={notification} />
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
