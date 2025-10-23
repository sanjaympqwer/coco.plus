import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Activity,
  Car,
  ChevronRight,
  Plus,
  Bell,
  Map,
} from "lucide-react";
import Link from "next/link";
import { devices } from "@/lib/data";
import { StatusBadge } from "@/components/status-badge";
import { Logo } from "@/components/logo";

export default function HomePage() {
  const statusCounts = devices.reduce(
    (acc, device) => {
      acc[device.status] = (acc[device.status] || 0) + 1;
      return acc;
    },
    {} as Record<"Active" | "Stopped" | "Offline", number>
  );

  const quickActions = [
    {
      label: "Add Device",
      icon: Plus,
      href: "/devices",
      variant: "default",
    },
    {
      label: "Live Map",
      icon: Map,
      href: "/map",
      className: "bg-safe hover:bg-safe/90 text-safe-foreground",
    },
    {
      label: "Notifications",
      icon: Bell,
      href: "/notifications",
      className: "bg-accent hover:bg-accent/90 text-accent-foreground",
    },
  ];

  return (
    <div className="container mx-auto p-0">
      <div className="flex flex-col items-center justify-center text-center py-12 px-4">
        <Logo className="h-auto w-48 text-primary mb-2"/>
        <p className="text-muted-foreground max-w-md">
          Track & Count What Matters.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {quickActions.map((action) => (
          <Button
            key={action.label}
            className={`w-full h-14 text-base font-medium ${action.className || ''}`}
            variant={action.variant as any || 'default'}
            asChild
          >
            <Link href={action.href}>
              <action.icon className="mr-2 h-5 w-5" />
              {action.label}
            </Link>
          </Button>
        ))}
      </div>

      <div className="mb-6">
        <h2 className="text-2xl font-bold tracking-tight font-headline mb-4">
          Status Snapshot
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Devices</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-safe">
                {statusCounts.Active || 0}
              </div>
              <p className="text-xs text-muted-foreground">
                Currently moving
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Stopped Devices</CardTitle>
              <Car className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-accent">
                {statusCounts.Stopped || 0}
              </div>
              <p className="text-xs text-muted-foreground">
                Currently idle
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Offline Devices</CardTitle>
              <Car className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-muted-foreground">
                {statusCounts.Offline || 0}
              </div>
              <p className="text-xs text-muted-foreground">
                No signal
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

       <div>
        <h2 className="text-2xl font-bold tracking-tight font-headline mb-4">
          Recent Activity
        </h2>
        <Card>
          <CardContent className="p-0">
            <div className="divide-y">
            {devices.slice(0, 3).map((device) => (
              <div key={device.id} className="flex items-center p-4">
                <div className="flex-1">
                  <p className="font-medium">{device.name}</p>
                  <p className="text-sm text-muted-foreground">Last stop: {device.lastStop}</p>
                </div>
                <StatusBadge status={device.status} />
                <Button variant="ghost" size="icon" className="ml-2" asChild>
                    <Link href={`/devices/${device.id}`}><ChevronRight className="h-4 w-4" /></Link>
                </Button>
              </div>
            ))}
            </div>
          </CardContent>
        </Card>
      </div>

    </div>
  );
}
