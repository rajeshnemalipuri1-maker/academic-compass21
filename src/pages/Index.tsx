import { BookOpen, CalendarClock, AlertTriangle, TrendingUp, Clock, Library } from "lucide-react";
import { StatCard } from "@/components/StatCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const borrowedBooks = [
  { title: "Clean Code", author: "Robert C. Martin", due: "Mar 22, 2026", status: "active" as const },
  { title: "Atomic Habits", author: "James Clear", due: "Mar 18, 2026", status: "due-soon" as const },
  { title: "Introduction to Algorithms", author: "Thomas Cormen", due: "Mar 10, 2026", status: "overdue" as const },
];

const recentActivity = [
  { action: "Borrowed", book: "Deep Learning", time: "2 hours ago" },
  { action: "Returned", book: "The Pragmatic Programmer", time: "1 day ago" },
  { action: "Reserved", book: "Design Patterns", time: "3 days ago" },
  { action: "Fine Paid", book: "Data Structures", time: "5 days ago" },
];

const statusBadge = {
  active: { label: "Active", className: "badge-available" },
  "due-soon": { label: "Due Soon", className: "bg-amber-50 text-amber-700 border-amber-200" },
  overdue: { label: "Overdue", className: "badge-overdue" },
};

export default function Dashboard() {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Welcome back. You have 3 books currently borrowed.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Books Borrowed" value={3} subtitle="Max: 3 books" icon={BookOpen} variant="default" />
        <StatCard title="Reservations" value={1} subtitle="Pending pickup" icon={CalendarClock} variant="accent" />
        <StatCard title="Overdue" value={1} subtitle="Fine: ₹75.00" icon={AlertTriangle} variant="destructive" />
        <StatCard title="Books Read" value={24} subtitle="This semester" icon={TrendingUp} trend="+12% vs last sem" variant="available" />
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Borrowed Books */}
        <div className="lg:col-span-2 rounded-lg border bg-card">
          <div className="flex items-center justify-between px-5 py-4 border-b">
            <h2 className="font-serif font-semibold">Current Loans</h2>
            <Button variant="ghost" size="sm" className="text-xs text-muted-foreground">
              View All
            </Button>
          </div>
          <div className="divide-y">
            {borrowedBooks.map((book) => {
              const s = statusBadge[book.status];
              return (
                <div key={book.title} className="flex items-center justify-between px-5 py-3.5 transition-mechanical hover:bg-muted/30">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="h-10 w-7 rounded-sm bg-muted flex items-center justify-center shrink-0">
                      <BookOpen className="h-3.5 w-3.5 text-muted-foreground" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate">{book.title}</p>
                      <p className="text-xs text-muted-foreground">{book.author}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-right hidden sm:block">
                      <p className="text-xs text-muted-foreground tabular">Due: {book.due}</p>
                    </div>
                    <Badge variant="outline" className={cn("text-[10px] font-bold uppercase tracking-wider", s.className)}>
                      {s.label}
                    </Badge>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Activity Feed */}
        <div className="rounded-lg border bg-card">
          <div className="px-5 py-4 border-b">
            <h2 className="font-serif font-semibold">Recent Activity</h2>
          </div>
          <div className="p-5 space-y-4">
            {recentActivity.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="mt-0.5 h-6 w-6 rounded-full bg-muted flex items-center justify-center shrink-0">
                  <Clock className="h-3 w-3 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm">
                    <span className="font-medium">{item.action}</span>{" "}
                    <span className="text-muted-foreground">{item.book}</span>
                  </p>
                  <p className="text-[11px] text-muted-foreground">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Terms Notice */}
      <div className="rounded-lg border bg-muted/30 p-5">
        <div className="flex items-start gap-3">
          <Library className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
          <div className="text-xs text-muted-foreground space-y-1">
            <p className="font-medium text-foreground">Library Terms</p>
            <p>Maximum 3 books borrowed simultaneously · 14-day return period · ₹5/day late fine · One renewal allowed if no reservations exist</p>
          </div>
        </div>
      </div>
    </div>
  );
}
