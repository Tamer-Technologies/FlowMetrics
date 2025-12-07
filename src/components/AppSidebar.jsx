import { Separator } from "@/components/ui/separator";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "./ui/sidebar";
import Logo from "@/assets/logo.svg?react";
import { Link } from "react-router-dom";
import { navLinks } from "@/constants/data";

const AppSidebar = () => {
  return (
    <Sidebar>
      <SidebarHeader>
        <Logo className="w-[60%] mx-auto text-primary" />
      </SidebarHeader>
      <Separator />
      <SidebarContent className="p-5">
        <SidebarGroup>
          <SidebarGroupLabel className="mb-2">Application</SidebarGroupLabel>
          <SidebarGroupContent className="flex items-center gap-3">
            <Separator orientation="vertical" />

            <SidebarMenu>
              {navLinks.map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton asChild>
                    <Link to={item.href}>
                      <item.icon />
                      {item.name}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>Hello3</SidebarFooter>
    </Sidebar>
  );
};

export default AppSidebar;
