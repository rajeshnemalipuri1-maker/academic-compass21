import { Outlet, useLocation } from "react-router-dom";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Bell, Search, User, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const pageTitles: Record<string, string> = {
  "/": "Dashboard",
  "/search": "Search Books",
  "/borrowed": "Borrowed Books",
  "/reservations": "Reservations",
  "/catalog": "Library Catalog",
  "/students": "Students",
  "/reports": "Reports",
  "/settings": "Settings",
};

export function AppLayout() {
  const location = useLocation();
  const pageTitle = pageTitles[location.pathname] || "Library";

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          {/* Header */}
          <header className="h-16 flex items-center justify-between px-4 md:px-8 border-b bg-card/80 backdrop-blur-md sticky top-0 z-30">
            <div className="flex items-center gap-3">
              <SidebarTrigger className="text-muted-foreground" />
              <nav className="hidden md:flex items-center gap-1 text-sm text-muted-foreground">
                <span>Library</span>
                <ChevronRight className="h-3 w-3" />
                <span className="text-foreground font-medium">{pageTitle}</span>
              </nav>
            </div>

            <div className="flex items-center gap-2">
              {/* Quick Search */}
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search books, students..."
                  className="pl-9 w-64 h-9 bg-muted/50 border-0 text-sm"
                />
                <kbd className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-medium text-muted-foreground bg-background border rounded px-1.5 py-0.5">
                  ⌘K
                </kbd>
              </div>

              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-4 w-4" />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-accent" />
              </Button>

              <Button variant="ghost" size="icon" className="rounded-full bg-primary/10">
                <User className="h-4 w-4 text-primary" />
              </Button>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 p-4 md:p-8 max-w-[1400px] w-full">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
