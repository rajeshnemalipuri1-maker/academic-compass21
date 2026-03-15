import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface BookCardProps {
  title: string;
  author: string;
  cover: string;
  status: "available" | "reserved" | "overdue" | "borrowed";
  isbn?: string;
  shelf?: string;
}

const statusConfig = {
  available: { label: "Available", className: "badge-available" },
  reserved: { label: "Reserved", className: "badge-reserved" },
  overdue: { label: "Overdue", className: "badge-overdue" },
  borrowed: { label: "Borrowed", className: "badge-reserved" },
};

export function BookCard({ title, author, cover, status, isbn, shelf }: BookCardProps) {
  const s = statusConfig[status];

  return (
    <div className="group rounded-lg border bg-card p-4 transition-mechanical hover:border-primary hover:shadow-md">
      <div className="aspect-[3/4] bg-muted rounded-sm mb-3 overflow-hidden">
        <img
          src={cover}
          alt={title}
          className="h-full w-full object-cover transition-mechanical group-hover:scale-[1.02]"
          loading="lazy"
        />
      </div>
      <div className="space-y-2">
        <Badge variant="outline" className={cn("text-[10px] font-bold uppercase tracking-wider", s.className)}>
          {s.label}
        </Badge>
        <h3 className="font-serif font-semibold text-sm leading-tight line-clamp-2">{title}</h3>
        <p className="text-xs text-muted-foreground">{author}</p>
        {shelf && <p className="text-[11px] text-muted-foreground tabular">Shelf: {shelf}</p>}
        {isbn && <p className="text-[11px] text-muted-foreground tabular">ISBN: {isbn}</p>}
        <Button
          size="sm"
          className="w-full mt-2 h-8 text-xs font-medium"
          variant={status === "available" ? "default" : "outline"}
          disabled={status === "overdue"}
        >
          {status === "available" ? "Borrow" : status === "reserved" ? "Join Waitlist" : "Unavailable"}
        </Button>
      </div>
    </div>
  );
}
