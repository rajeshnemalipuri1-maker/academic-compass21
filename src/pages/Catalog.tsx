import { Plus, Upload, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const catalogBooks = [
  { id: "BK-001", title: "Clean Code", author: "Robert C. Martin", isbn: "978-0132350884", copies: 5, available: 3, category: "Computer Science" },
  { id: "BK-002", title: "Atomic Habits", author: "James Clear", isbn: "978-0735211292", copies: 8, available: 0, category: "Psychology" },
  { id: "BK-003", title: "Introduction to Algorithms", author: "Thomas Cormen", isbn: "978-0262033848", copies: 12, available: 7, category: "Computer Science" },
  { id: "BK-004", title: "Deep Learning", author: "Ian Goodfellow", isbn: "978-0262035613", copies: 3, available: 1, category: "AI & ML" },
  { id: "BK-005", title: "The Design of Everyday Things", author: "Don Norman", isbn: "978-0465050659", copies: 6, available: 4, category: "Design" },
];

export default function Catalog() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold">Library Catalog</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage inventory and book records.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm"><Upload className="h-3.5 w-3.5 mr-1.5" />Import</Button>
          <Button variant="outline" size="sm"><Download className="h-3.5 w-3.5 mr-1.5" />Export</Button>
          <Button size="sm"><Plus className="h-3.5 w-3.5 mr-1.5" />Add Book</Button>
        </div>
      </div>

      <Input placeholder="Filter catalog..." className="max-w-sm" />

      <div className="rounded-lg border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/30">
                <th className="text-left font-medium text-muted-foreground px-5 py-3">ID</th>
                <th className="text-left font-medium text-muted-foreground px-5 py-3">Title</th>
                <th className="text-left font-medium text-muted-foreground px-5 py-3 hidden md:table-cell">ISBN</th>
                <th className="text-left font-medium text-muted-foreground px-5 py-3 hidden lg:table-cell">Category</th>
                <th className="text-left font-medium text-muted-foreground px-5 py-3">Copies</th>
                <th className="text-left font-medium text-muted-foreground px-5 py-3">Available</th>
                <th className="text-right font-medium text-muted-foreground px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {catalogBooks.map((book) => (
                <tr key={book.id} className="transition-mechanical hover:bg-muted/20">
                  <td className="px-5 py-3 text-xs text-muted-foreground tabular">{book.id}</td>
                  <td className="px-5 py-3">
                    <p className="font-medium">{book.title}</p>
                    <p className="text-xs text-muted-foreground">{book.author}</p>
                  </td>
                  <td className="px-5 py-3 hidden md:table-cell text-xs tabular">{book.isbn}</td>
                  <td className="px-5 py-3 hidden lg:table-cell">
                    <Badge variant="secondary" className="text-[10px] font-medium">{book.category}</Badge>
                  </td>
                  <td className="px-5 py-3 tabular">{book.copies}</td>
                  <td className="px-5 py-3">
                    <Badge variant="outline" className={cn("text-[10px] font-bold tabular", book.available > 0 ? "badge-available" : "badge-overdue")}>
                      {book.available}
                    </Badge>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <Button variant="outline" size="sm" className="h-7 px-2.5 text-xs">Edit</Button>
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
