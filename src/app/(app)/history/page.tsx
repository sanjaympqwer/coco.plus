
'use client'

import React, { useState } from 'react';
import Image from "next/image";
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileDown, CheckCircle2, AlertTriangle, MoreVertical, Edit } from "lucide-react";
import { deliveries as initialDeliveries } from "@/lib/data";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from "@/components/ui/accordion"
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { Delivery } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

export default function HistoryPage() {
  const [deliveries, setDeliveries] = useState<Delivery[]>(initialDeliveries);
  const [isDisputeDialogOpen, setDisputeDialogOpen] = useState(false);
  const [selectedDelivery, setSelectedDelivery] = useState<Delivery | null>(null);
  const [disputeNotes, setDisputeNotes] = useState('');
  
  const pickupPhoto = PlaceHolderImages.find(p => p.id === 'pickup-photo');
  const deliveryPhoto = PlaceHolderImages.find(p => p.id === 'delivery-photo');
  const { toast } = useToast();

  const handleExportAll = () => {
    const doc = new jsPDF();
    doc.text("All Delivery Records", 14, 16);
    autoTable(doc, {
        head: [['Device', 'From', 'To', 'Result', 'Date', 'Difference']],
        body: deliveries.map(d => [
            d.deviceName,
            d.pickupPoint,
            d.deliveryPoint,
            d.result,
            d.deliveryTimestamp.toLocaleDateString(),
            d.difference
        ]),
        startY: 20,
    });
    doc.save('all-deliveries.pdf');
    toast({
      title: "Exporting All Deliveries",
      description: "A full report of all deliveries is being generated.",
    });
  };

  const handleExportPdf = (delivery: Delivery) => {
    const doc = new jsPDF();

    doc.text(`Delivery Record: #${delivery.id}`, 14, 20);
    doc.setFontSize(12);
    doc.text(`Device: ${delivery.deviceName}`, 14, 30);
    doc.text(`Result: ${delivery.result}`, 14, 36);

    autoTable(doc, {
      startY: 42,
      head: [['', 'Details']],
      body: [
          ['Pickup Point', delivery.pickupPoint],
          ['Pickup Time', delivery.pickupTimestamp.toLocaleString()],
          ['Pickup Count', delivery.pickupCount],
          ['Delivery Point', delivery.deliveryPoint],
          ['Delivery Time', delivery.deliveryTimestamp.toLocaleString()],
          ['Delivery Count', delivery.deliveryCount],
          ['Difference', delivery.difference],
          ['Driver Notes', delivery.driverNotes],
      ],
      theme: 'grid'
    });

    doc.save(`delivery-${delivery.id}.pdf`);
    toast({
      title: "Exporting Delivery PDF",
      description: `Generating a PDF for delivery #${delivery.id}.`,
    });
  };

  const handleOpenDisputeDialog = (delivery: Delivery) => {
    setSelectedDelivery(delivery);
    setDisputeDialogOpen(true);
  };

  const handleDisputeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDelivery) return;
    toast({
      title: 'Dispute Submitted',
      description: `Your dispute for delivery #${selectedDelivery.id} has been recorded.`,
    });
    setDisputeNotes('');
    setDisputeDialogOpen(false);
  };

  return (
    <div>
      <PageHeader title="Delivery History">
        <Button variant="outline" onClick={handleExportAll}>
          <FileDown className="mr-2 h-4 w-4" />
          Export All
        </Button>
      </PageHeader>
        <Accordion type="single" collapsible className="w-full space-y-4">
            {deliveries.map((delivery) => (
                <AccordionItem value={delivery.id} key={delivery.id} asChild>
                    <Card>
                        <CardHeader className="p-0">
                            <div className="flex items-center p-4">
                                <div className="grid gap-1 flex-1">
                                    <div className="font-medium">{delivery.deviceName}</div>
                                    <div className="text-sm text-muted-foreground">
                                        {delivery.pickupPoint} to {delivery.deliveryPoint}
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                <Badge
                                    variant={
                                        delivery.result === "Successfully Delivered"
                                        ? "default"
                                        : "destructive"
                                    }
                                    className={cn("w-[110px] justify-center", 
                                        delivery.result === "Successfully Delivered" &&
                                        "bg-safe text-safe-foreground"
                                    )}
                                    >
                                    {delivery.result === "Successfully Delivered" ? (
                                        <CheckCircle2 className="mr-1 h-3 w-3" />
                                    ) : (
                                        <AlertTriangle className="mr-1 h-3 w-3" />
                                    )}
                                    {delivery.difference !== 0 ? `Δ ${delivery.difference}` : 'Match'}
                                    </Badge>
                                    <AccordionTrigger className="py-2 px-2 [&[data-state=open]>svg]:rotate-90">
                                        Details
                                    </AccordionTrigger>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon">
                                            <MoreVertical className="h-4 w-4" />
                                        </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                        <DropdownMenuItem onClick={() => handleOpenDisputeDialog(delivery)}>
                                            <Edit className="mr-2 h-4 w-4" />
                                            Open Dispute
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => handleExportPdf(delivery)}>
                                            <FileDown className="mr-2 h-4 w-4" />
                                            Export PDF
                                        </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </div>
                            </div>
                        </CardHeader>
                        <AccordionContent>
                             <div className="p-4 pt-0">
                                <div className="border-t pt-4 grid md:grid-cols-3 gap-6">
                                    <div className="space-y-2">
                                        <p className="font-medium">Counts</p>
                                        <p>Pickup: <span className="font-bold">{delivery.pickupCount}</span></p>
                                        <p>Delivery: <span className="font-bold">{delivery.deliveryCount}</span></p>
                                        <p>Difference: <span className={cn("font-bold", delivery.difference !== 0 ? 'text-destructive' : 'text-safe')}>{delivery.difference}</span></p>
                                    </div>
                                    <div className="space-y-2">
                                        <p className="font-medium">Driver Notes</p>
                                        <p className="text-muted-foreground italic">"{delivery.driverNotes}"</p>
                                    </div>
                                    <div className="space-y-2">
                                        <p className="font-medium">Verification Photos</p>
                                        <div className="flex gap-4">
                                            {pickupPhoto && <Image src={pickupPhoto.imageUrl} alt="Pickup" width={100} height={75} className="rounded-md" data-ai-hint={pickupPhoto.imageHint} />}
                                            {deliveryPhoto && <Image src={deliveryPhoto.imageUrl} alt="Delivery" width={100} height={75} className="rounded-md" data-ai-hint={deliveryPhoto.imageHint} />}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </AccordionContent>
                    </Card>
                </AccordionItem>
            ))}
        </Accordion>
         <Dialog open={isDisputeDialogOpen} onOpenChange={setDisputeDialogOpen}>
            <DialogContent>
                <form onSubmit={handleDisputeSubmit}>
                <DialogHeader>
                    <DialogTitle>Open a Dispute for Delivery #{selectedDelivery?.id}</DialogTitle>
                    <DialogDescription>
                        Please provide details about the discrepancy for this delivery. Your manager will review this dispute.
                    </DialogDescription>
                </DialogHeader>
                <div className="py-4 space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="dispute-notes">Dispute Notes</Label>
                        <Textarea 
                            id="dispute-notes" 
                            placeholder="Explain the reason for the dispute..." 
                            value={disputeNotes}
                            onChange={(e) => setDisputeNotes(e.target.value)}
                            required
                        />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="dispute-photos">Upload Photos (Optional)</Label>
                        <Input id="dispute-photos" type="file" multiple />
                    </div>
                </div>
                <DialogFooter>
                    <Button type="button" variant="outline" onClick={() => setDisputeDialogOpen(false)}>Cancel</Button>
                    <Button type="submit">Submit Dispute</Button>
                </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    </div>
  );
}
