import type { ReactNode } from "react";

import { SidebarNav } from "@/components/sidebar-nav";
import { Topbar } from "@/components/topbar";
import { interviewRoles } from "@/lib/interview-bank";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="flex min-h-screen">
        <SidebarNav roles={interviewRoles} />

        <div className="flex min-h-screen flex-1 flex-col">
          <Topbar />
          <div className="flex-1 px-4 py-6 sm:px-6">{children}</div>
        </div>
      </div>
    </div>
  );
}

