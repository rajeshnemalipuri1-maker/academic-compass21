import { BookOpen, RotateCcw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const loans = [
  { title: "Clean Code", author: "Robert C. Martin", borrowDate: "Mar 08, 2026", dueDate: "Mar 22, 2026", status: "active" as const, shelf: "4A-12" },
  { title: "Atomic Habits", author: "James Clear", borrowDate: "Mar 04, 2026", dueDate: "Mar 18, 2026", status: "due-soon" as const, shelf: "2B-08" },
  { title: "Introduction to Algorithms", author: "Thomas Cormen", borrowDate: "Feb 24, 2026", dueDate: "Mar 10, 2026", status: "overdue" as const, fine: 25, shelf: "12C-01" },
];

const statusConfig = {
  active: { label: "Active", className: "badge-available" },
  "due-soon": { label: "Due Soon", className: "bg-amber-50 text-amber-700 border-amber-200" },
  overdue: { label: "Overdue", className: "badge-overdue" },
};

export default function BorrowedBooks() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">Borrowed Books</h1>
        <p className="text-sm text-muted-foreground mt-1">
          You have 3 of 3 books currently borrowed.
        </p>
      </div>

      {/* Table */}
      <div className="rounded-lg border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/30">
                <th className="text-left font-medium text-muted-foreground px-5 py-3">Book</th>
                <th className="text-left font-medium text-muted-foreground px-5 py-3 hidden md:table-cell">Shelf</th>
                <th className="text-left font-medium text-muted-foreground px-5 py-3 hidden sm:table-cell">Borrowed</th>
                <th className="text-left font-medium text-muted-foreground px-5 py-3">Due Date</th>
                <th className="text-left font-medium text-muted-foreground px-5 py-3">Status</th>
                <th className="text-right font-medium text-muted-foreground px-5 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {loans.map((loan) => {
                const s = statusConfig[loan.status];
                return (
                  <tr key={loan.title} className="transition-mechanical hover:bg-muted/20">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-7 rounded-sm bg-muted flex items-center justify-center shrink-0">
                          <BookOpen className="h-3.5 w-3.5 text-muted-foreground" />
                        </div>
                        <div>
                          <p className="font-medium">{loan.title}</p>
                          <p className="text-xs text-muted-foreground">{loan.author}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 hidden md:table-cell">
                      <span className="text-xs text-muted-foreground tabular">{loan.shelf}</span>
                    </td>
                    <td className="px-5 py-3.5 hidden sm:table-cell">
                      <span className="text-xs tabular">{loan.borrowDate}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="text-xs tabular">{loan.dueDate}</span>
                      {loan.fine && (
                        <p className="text-[11px] text-destructive font-medium tabular">Fine: ₹{loan.fine}.00</p>
                      )}
                    </td>
                    <td className="px-5 py-3.5">
                      <Badge variant="outline" className={cn("text-[10px] font-bold uppercase tracking-wider", s.className)}>
                        {s.label}
                      </Badge>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <Button variant="outline" size="sm" className="h-8 px-3 text-xs">
                        <RotateCcw className="h-3 w-3 mr-1" />
                        {loan.status === "overdue" ? "Pay & Return" : "Renew"}
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
