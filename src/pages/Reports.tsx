import { StatCard } from "@/components/StatCard";
import { BookOpen, Users, AlertTriangle, Library, TrendingUp, BarChart3 } from "lucide-react";

const topBooks = [
  { title: "Clean Code", borrows: 342 },
  { title: "Atomic Habits", borrows: 289 },
  { title: "Introduction to Algorithms", borrows: 256 },
  { title: "Deep Learning", borrows: 198 },
  { title: "Design Patterns", borrows: 176 },
];

export default function Reports() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">Reports & Analytics</h1>
        <p className="text-sm text-muted-foreground mt-1">System-wide library performance overview.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Volumes" value="842,109" icon={Library} variant="default" />
        <StatCard title="Active Users" value="12,847" icon={Users} trend="+8.2% this month" variant="available" />
        <StatCard title="Books Circulating" value="3,421" icon={BookOpen} variant="accent" />
        <StatCard title="Overdue Returns" value="156" subtitle="₹18,450 in fines" icon={AlertTriangle} variant="destructive" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Most Borrowed */}
        <div className="rounded-lg border bg-card">
          <div className="px-5 py-4 border-b flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
            <h2 className="font-serif font-semibold">Most Borrowed Books</h2>
          </div>
          <div className="divide-y">
            {topBooks.map((book, i) => (
              <div key={book.title} className="flex items-center justify-between px-5 py-3 transition-mechanical hover:bg-muted/20">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-muted-foreground tabular w-6">{i + 1}</span>
                  <span className="text-sm font-medium">{book.title}</span>
                </div>
                <span className="text-sm text-muted-foreground tabular">{book.borrows} borrows</span>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly Summary */}
        <div className="rounded-lg border bg-card">
          <div className="px-5 py-4 border-b flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
            <h2 className="font-serif font-semibold">Monthly Summary</h2>
          </div>
          <div className="p-5 space-y-4">
            {[
              { label: "Books Issued", value: "1,247", change: "+12%" },
              { label: "Books Returned", value: "1,189", change: "+9%" },
              { label: "New Registrations", value: "342", change: "+15%" },
              { label: "Fines Collected", value: "₹24,500", change: "-5%" },
              { label: "Reservations Made", value: "567", change: "+22%" },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{item.label}</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium tabular">{item.value}</span>
                  <span className="text-[11px] text-emerald-600 font-medium">{item.change}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
