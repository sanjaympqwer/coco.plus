import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function SettingsPage() {
  return (
    <div>
      <PageHeader title="Settings" />
      <Card>
        <CardHeader>
            <CardTitle>Application Settings</CardTitle>
            <CardDescription>Manage application preferences here.</CardDescription>
        </CardHeader>
        <CardContent>
            <p>Settings page is under construction.</p>
        </CardContent>
      </Card>
    </div>
  );
}
