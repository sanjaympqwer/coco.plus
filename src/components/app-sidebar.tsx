import Link from "next/link";
import {
  Bell,
  History,
  Home,
  Map,
  Settings,
  Smartphone,
  User,
  HelpCircle,
  Info,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { Logo } from "@/components/logo";
import { Button } from "./ui/button";

const menuItems = [
  { href: "/home", label: "Home", icon: Home },
  { href: "/map", label: "Live Map", icon: Map },
  { href: "/devices", label: "Devices", icon: Smartphone },
  { href: "/history", label: "History", icon: History },
  { href: "/notifications", label: "Notifications", icon: Bell, badge: "2" },
];

const bottomMenuItems = [
    { href: "/profile", label: "Profile", icon: User },
    { href: "/settings", label: "Settings", icon: Settings },
    { href: "/help", label: "Help", icon: HelpCircle },
    { href: "/about", label: "About", icon: Info },
]

export function AppSidebar() {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <Logo className="text-foreground h-7 w-auto" />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <Button
                variant="ghost"
                className="w-full justify-start gap-2"
                asChild
              >
                <Link href={item.href}>
                  <item.icon className="size-4" />
                  <span className="group-data-[collapsible=icon]:hidden">
                    {item.label}
                  </span>
                  {item.badge && (
                     <span className="ml-auto bg-primary text-primary-foreground text-xs rounded-full px-2 py-0.5 group-data-[collapsible=icon]:hidden">{item.badge}</span>
                  )}
                </Link>
              </Button>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="mt-auto">
        <SidebarSeparator />
         <SidebarMenu>
          {bottomMenuItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <Button
                variant="ghost"
                className="w-full justify-start gap-2"
                asChild
              >
                <Link href={item.href}>
                  <item.icon className="size-4" />
                  <span className="group-data-[collapsible=icon]:hidden">
                    {item.label}
                  </span>
                </Link>
              </Button>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
