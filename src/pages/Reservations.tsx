import { CalendarClock, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const reservations = [
  { title: "Design Patterns", author: "Gang of Four", pickupBy: "Mar 16, 2026 5:00 PM", shelf: "5B-03", status: "ready" as const },
  { title: "Thinking, Fast and Slow", author: "Daniel Kahneman", queuePosition: 2, status: "queued" as const },
];

export default function Reservations() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">Reservations</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Track your reserved books and queue positions.
        </p>
      </div>

      <div className="space-y-3">
        {reservations.map((r) => (
          <div key={r.title} className="rounded-lg border bg-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-mechanical hover:shadow-md">
            <div className="flex items-start gap-4">
              <div className="h-12 w-9 rounded-sm bg-muted flex items-center justify-center shrink-0">
                <CalendarClock className="h-4 w-4 text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-serif font-semibold">{r.title}</h3>
                <p className="text-sm text-muted-foreground">{r.author}</p>
                {r.status === "ready" && r.shelf && (
                  <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    <span>Shelf {r.shelf} · Collect by {r.pickupBy}</span>
                  </div>
                )}
                {r.status === "queued" && (
                  <p className="text-xs text-muted-foreground mt-1 tabular">Queue Position: #{r.queuePosition}</p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="outline" className={r.status === "ready" ? "badge-available text-[10px] font-bold uppercase tracking-wider" : "badge-reserved text-[10px] font-bold uppercase tracking-wider"}>
                {r.status === "ready" ? "Ready for Pickup" : "In Queue"}
              </Badge>
              {r.status === "ready" && (
                <Button size="sm" className="h-8 text-xs">Confirm Pickup</Button>
              )}
              <Button variant="outline" size="sm" className="h-8 text-xs">Cancel</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
