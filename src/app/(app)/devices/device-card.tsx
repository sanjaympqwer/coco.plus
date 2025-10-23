
'use client'

import React from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Battery,
  LocateFixed,
  MoreVertical,
  Power,
  Trash2,
} from "lucide-react";
import { StatusBadge } from "@/components/status-badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import type { Device } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface DeviceCardProps {
    device: Device;
    onRemove: (deviceId: string) => void;
    onUpdate: (device: Device) => void;
}

export function DeviceCard({ device, onRemove, onUpdate }: DeviceCardProps) {
    const { toast } = useToast();
    const [isTogglePowerOpen, setTogglePowerOpen] = React.useState(false);
    const [isRemoveOpen, setRemoveOpen] = React.useState(false);

    const handleLocate = () => {
        toast({
            title: 'Locating Device...',
            description: `Pinging ${device.name} for its current location.`,
        });
    };

    const handleConfirmTogglePower = () => {
        const newStatus = device.status === 'Offline' ? 'Stopped' : 'Offline';
        onUpdate({ ...device, status: newStatus });
        toast({
            title: `Device ${newStatus === 'Stopped' ? 'On' : 'Off'}`,
            description: `${device.name} has been turned ${newStatus === 'Stopped' ? 'on' : 'off'}.`
        });
        setTogglePowerOpen(false);
    };

    const handleConfirmRemove = () => {
        onRemove(device.id);
        toast({
            variant: 'destructive',
            title: 'Device Removed',
            description: `${device.name} has been removed from your list.`,
        });
        setRemoveOpen(false);
    };

    return (
        <>
            <Card className="flex flex-col hover:shadow-lg transition-shadow">
                <CardHeader>
                    <div className="flex items-start justify-between">
                        <CardTitle className="font-headline tracking-tight">{device.name}</CardTitle>
                        <StatusBadge status={device.status} />
                    </div>
                </CardHeader>
                <CardContent className="flex-grow">
                    <div className="flex items-center text-sm text-muted-foreground">
                        <Battery className="mr-2 h-4 w-4" />
                        <span>{device.battery > 0 ? `${device.battery}% Battery` : 'Not reporting'}</span>
                    </div>
                    {device.isCoconutCounting && (
                        <div className="mt-2 text-sm">
                            <p className="font-medium">Coconut Count</p>
                            <p className="text-muted-foreground">
                                Pickup: {device.latestPickupCount ?? 'N/A'} | Delivery: {device.latestDeliveryCount ?? 'N/A'}
                            </p>
                        </div>
                    )}
                </CardContent>
                <Separator className="my-2" />
                <CardFooter className="p-4">
                    <div className="flex w-full items-center justify-between">
                        <Button variant="ghost" size="sm" onClick={handleLocate}>
                            <LocateFixed className="mr-2 h-4 w-4" />
                            Locate
                        </Button>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon">
                                    <MoreVertical className="h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem onSelect={() => setTogglePowerOpen(true)}>
                                    <Power className="mr-2 h-4 w-4" />
                                    Turn {device.status === 'Offline' ? 'On' : 'Off'}
                                </DropdownMenuItem>
                                <DropdownMenuItem onSelect={() => setRemoveOpen(true)} className="text-destructive">
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    Remove
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </CardFooter>
            </Card>

            {/* Toggle Power Dialog */}
            <AlertDialog open={isTogglePowerOpen} onOpenChange={setTogglePowerOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This will turn the device {device.status === 'Offline' ? 'on' : 'off'}.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleConfirmTogglePower}>Confirm</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

            {/* Remove Device Dialog */}
            <AlertDialog open={isRemoveOpen} onOpenChange={setRemoveOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. This will permanently remove the device "{device.name}".
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                            onClick={handleConfirmRemove}
                        >
                            Yes, remove device
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    );
}
