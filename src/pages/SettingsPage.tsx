import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";

export default function SettingsPage() {
  return (
    <div className="space-y-8 animate-fade-in max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">Configure library system preferences.</p>
      </div>

      {/* Fine Rules */}
      <section className="space-y-4">
        <h2 className="font-serif font-semibold text-lg">Fine Configuration</h2>
        <Separator />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Late Return Fine (per day)</Label>
            <Input type="number" defaultValue={5} className="tabular" />
          </div>
          <div className="space-y-2">
            <Label>Maximum Borrow Period (days)</Label>
            <Input type="number" defaultValue={14} className="tabular" />
          </div>
          <div className="space-y-2">
            <Label>Maximum Books Per Student</Label>
            <Input type="number" defaultValue={3} className="tabular" />
          </div>
          <div className="space-y-2">
            <Label>Reservation Hold Period (hours)</Label>
            <Input type="number" defaultValue={24} className="tabular" />
          </div>
        </div>
      </section>

      {/* Notifications */}
      <section className="space-y-4">
        <h2 className="font-serif font-semibold text-lg">Notifications</h2>
        <Separator />
        <div className="space-y-4">
          {[
            { label: "Due Date Reminders", desc: "Send reminders 2 days before due date" },
            { label: "Overdue Alerts", desc: "Notify students about overdue books" },
            { label: "Reservation Ready", desc: "Notify when reserved book is available" },
            { label: "Fine Notifications", desc: "Send fine accumulation notices" },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
              <Switch defaultChecked />
            </div>
          ))}
        </div>
      </section>

      <div className="flex gap-3">
        <Button>Save Changes</Button>
        <Button variant="outline">Reset to Defaults</Button>
      </div>
    </div>
  );
}
