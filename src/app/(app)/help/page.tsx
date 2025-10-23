import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function HelpPage() {
  return (
    <div>
      <PageHeader title="Help & Support" />
      <Card>
        <CardHeader>
            <CardTitle>Help Center</CardTitle>
            <CardDescription>Find answers to your questions.</CardDescription>
        </CardHeader>
        <CardContent>
            <p>Help page is under construction.</p>
        </CardContent>
      </Card>
    </div>
  );
}
