import { type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: string;
  variant?: "default" | "accent" | "destructive" | "available";
}

const variantStyles = {
  default: "bg-primary/5 text-primary",
  accent: "bg-accent/10 text-accent-foreground",
  destructive: "bg-destructive/10 text-destructive",
  available: "bg-emerald-50 text-emerald-600",
};

export function StatCard({ title, value, subtitle, icon: Icon, trend, variant = "default" }: StatCardProps) {
  return (
    <div className="rounded-lg border bg-card p-5 transition-mechanical hover:shadow-md">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold tracking-tight tabular font-serif">{value}</p>
          {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
          {trend && <p className="text-xs text-emerald-600 font-medium">{trend}</p>}
        </div>
        <div className={cn("rounded-lg p-2.5", variantStyles[variant])}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}
