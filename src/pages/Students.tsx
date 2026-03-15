import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const students = [
  { id: "STU-2401", name: "Ananya Sharma", email: "ananya@uni.edu", borrowed: 3, overdue: 1, fines: 75 },
  { id: "STU-2402", name: "Rahul Patel", email: "rahul@uni.edu", borrowed: 2, overdue: 0, fines: 0 },
  { id: "STU-2403", name: "Priya Nair", email: "priya@uni.edu", borrowed: 1, overdue: 0, fines: 0 },
  { id: "STU-2404", name: "Arjun Mehta", email: "arjun@uni.edu", borrowed: 0, overdue: 0, fines: 15 },
  { id: "STU-2405", name: "Kavya Reddy", email: "kavya@uni.edu", borrowed: 3, overdue: 2, fines: 120 },
];

export default function Students() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">Students</h1>
        <p className="text-sm text-muted-foreground mt-1">View and manage student library accounts.</p>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search students..." className="pl-9" />
      </div>

      <div className="rounded-lg border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/30">
                <th className="text-left font-medium text-muted-foreground px-5 py-3">ID</th>
                <th className="text-left font-medium text-muted-foreground px-5 py-3">Student</th>
                <th className="text-left font-medium text-muted-foreground px-5 py-3">Borrowed</th>
                <th className="text-left font-medium text-muted-foreground px-5 py-3">Overdue</th>
                <th className="text-left font-medium text-muted-foreground px-5 py-3">Fines</th>
                <th className="text-right font-medium text-muted-foreground px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {students.map((s) => (
                <tr key={s.id} className="transition-mechanical hover:bg-muted/20">
                  <td className="px-5 py-3 text-xs text-muted-foreground tabular">{s.id}</td>
                  <td className="px-5 py-3">
                    <p className="font-medium">{s.name}</p>
                    <p className="text-xs text-muted-foreground">{s.email}</p>
                  </td>
                  <td className="px-5 py-3 tabular">{s.borrowed}/3</td>
                  <td className="px-5 py-3">
                    <Badge variant="outline" className={cn("text-[10px] font-bold tabular", s.overdue > 0 ? "badge-overdue" : "badge-available")}>
                      {s.overdue}
                    </Badge>
                  </td>
                  <td className="px-5 py-3 tabular">
                    {s.fines > 0 ? (
                      <span className="text-destructive font-medium">₹{s.fines}.00</span>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </td>
                  <td className="px-5 py-3 text-right">
                    <Button variant="outline" size="sm" className="h-7 px-2.5 text-xs mr-1">View</Button>
                    {s.fines > 0 && (
                      <Button variant="outline" size="sm" className="h-7 px-2.5 text-xs">Clear Fine</Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
