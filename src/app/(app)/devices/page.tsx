
'use client'

import React from 'react';
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { devices as initialDevices } from "@/lib/data";
import type { Device } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DeviceCard } from './device-card';


export default function DevicesPage() {
    const [devices, setDevices] = React.useState<Device[]>(initialDevices);
    const [isAddDeviceOpen, setAddDeviceOpen] = React.useState(false);
    const [newDeviceName, setNewDeviceName] = React.useState("");
    const [newDeviceNumber, setNewDeviceNumber] = React.useState("");
    const [newDeviceLocation, setNewDeviceLocation] = React.useState("");
    const { toast } = useToast();
  
    const handleAddDevice = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newDeviceName.trim()) {
            toast({ variant: 'destructive', title: 'Device name cannot be empty.' });
            return;
        }

        const newDevice: Device = {
            id: `d${Date.now()}`,
            name: newDeviceName,
            deviceNumber: newDeviceNumber,
            location: newDeviceLocation,
            status: 'Offline',
            battery: 100,
            lastStop: newDeviceLocation || 'N/A',
            speed: 0,
            isCoconutCounting: false,
        };
        setDevices(prev => [newDevice, ...prev]);
        setNewDeviceName("");
        setNewDeviceNumber("");
        setNewDeviceLocation("");
        setAddDeviceOpen(false);
        toast({ title: "Device Added", description: `"${newDevice.name}" has been added.` });
    };

    const handleRemoveDevice = (deviceId: string) => {
        setDevices(prev => prev.filter(device => device.id !== deviceId));
    };

    const handleUpdateDevice = (updatedDevice: Device) => {
        setDevices(prev => prev.map(d => d.id === updatedDevice.id ? updatedDevice : d));
    };

  return (
    <div>
        <PageHeader title="Devices">
            <Dialog open={isAddDeviceOpen} onOpenChange={setAddDeviceOpen}>
            <DialogTrigger asChild>
                <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add Device
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <form onSubmit={handleAddDevice}>
                <DialogHeader>
                    <DialogTitle>Add a New Device</DialogTitle>
                    <DialogDescription>
                    Enter the details for your new tracking device.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="name" className="text-right">
                            Name
                        </Label>
                        <Input
                            id="name"
                            value={newDeviceName}
                            onChange={(e) => setNewDeviceName(e.target.value)}
                            className="col-span-3"
                            placeholder="e.g., Truck 14"
                            required
                        />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="device-number" className="text-right">
                            Number
                        </Label>
                        <Input
                            id="device-number"
                            value={newDeviceNumber}
                            onChange={(e) => setNewDeviceNumber(e.target.value)}
                            className="col-span-3"
                            placeholder="e.g., TN-01-AB-1234"
                        />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="location" className="text-right">
                            Location
                        </Label>
                        <Input
                            id="location"
                            value={newDeviceLocation}
                            onChange={(e) => setNewDeviceLocation(e.target.value)}
                            className="col-span-3"
                            placeholder="e.g., Warehouse A"
                        />
                    </div>
                </div>
                <DialogFooter>
                    <Button type="submit">Add Device</Button>
                </DialogFooter>
                </form>
            </DialogContent>
            </Dialog>
      </PageHeader>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {devices.map((device) => (
          <DeviceCard 
            key={device.id} 
            device={device}
            onRemove={handleRemoveDevice}
            onUpdate={handleUpdateDevice}
           />
        ))}
      </div>
    </div>
  );
}
