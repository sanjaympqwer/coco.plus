import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Logo } from "@/components/logo";

export default function AboutPage() {
  return (
    <div>
      <PageHeader title="About CocoPlus" />
      <Card>
        <CardHeader>
            <Logo className="h-auto w-40 text-primary mb-4"/>
            <CardTitle>CocoPlus: Track & Count</CardTitle>
            <CardDescription>Version 1.0.0</CardDescription>
        </CardHeader>
        <CardContent>
            <p>The world-class GPS Tracking and Coconut Counting Platform.</p>
        </CardContent>
      </Card>
    </div>
  );
}
