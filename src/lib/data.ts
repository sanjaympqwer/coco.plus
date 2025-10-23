import type { Device, Delivery, Notification } from './types';

export const devices: Device[] = [
  { id: '1', name: 'Truck 12', status: 'Active', battery: 92, lastStop: 'Warehouse A', speed: 45, isCoconutCounting: true, latestPickupCount: 250, latestDeliveryCount: 247 },
  { id: '2', name: 'Field Van 3', status: 'Stopped', battery: 78, lastStop: 'Sundarapura Farm', speed: 0, isCoconutCounting: true, latestPickupCount: 180, latestDeliveryCount: 180 },
  { id: '3', name: 'Tractor 7', status: 'Offline', battery: 0, lastStop: 'Main Garage', speed: 0, isCoconutCounting: false },
  { id: '4', name: 'Delivery Bike', status: 'Active', battery: 65, lastStop: 'City Market', speed: 25, isCoconutCounting: false },
];

export const deliveries: Delivery[] = [
  { 
    id: 'd1', 
    deviceId: '1', 
    deviceName: 'Truck 12',
    pickupPoint: 'Sundarapura Farm', 
    pickupTimestamp: new Date('2023-10-26T17:20:00'), 
    pickupCount: 250, 
    deliveryPoint: 'Warehouse A', 
    deliveryTimestamp: new Date('2023-10-26T19:45:00'), 
    deliveryCount: 247, 
    result: 'Unsuccessful Delivery', 
    difference: -3,
    driverNotes: 'Encountered a bumpy road, a few coconuts may have been damaged and were discarded.'
  },
  { 
    id: 'd2', 
    deviceId: '2', 
    deviceName: 'Field Van 3',
    pickupPoint: 'Bagalur Fields', 
    pickupTimestamp: new Date('2023-10-26T15:10:00'), 
    pickupCount: 180, 
    deliveryPoint: 'Local Market', 
    deliveryTimestamp: new Date('2023-10-26T16:05:00'), 
    deliveryCount: 180, 
    result: 'Successfully Delivered', 
    difference: 0,
    driverNotes: 'Smooth delivery, all counts match.'
  },
  { 
    id: 'd3', 
    deviceId: '1', 
    deviceName: 'Truck 12',
    pickupPoint: 'Kolar Plantation', 
    pickupTimestamp: new Date('2023-10-25T11:30:00'), 
    pickupCount: 300, 
    deliveryPoint: 'Warehouse B', 
    deliveryTimestamp: new Date('2023-10-25T14:00:00'), 
    deliveryCount: 300, 
    result: 'Successfully Delivered', 
    difference: 0,
    driverNotes: 'All good.'
  },
   { 
    id: 'd4', 
    deviceId: '2', 
    deviceName: 'Field Van 3',
    pickupPoint: 'Mysore Orchards', 
    pickupTimestamp: new Date('2023-10-24T09:00:00'), 
    pickupCount: 220, 
    deliveryPoint: 'Processing Unit C', 
    deliveryTimestamp: new Date('2023-10-24T12:15:00'), 
    deliveryCount: 218, 
    result: 'Unsuccessful Delivery', 
    difference: -2,
    driverNotes: 'Recount requested. Discrepancy confirmed after manual check.'
  },
];

export const notifications: Notification[] = [
  {
    id: 'n1',
    type: 'warning',
    message: 'Delivery count 247 – Δ 3 – Unsuccessful Delivery.',
    timestamp: new Date('2023-10-26T19:45:00'),
    isRead: false,
    details: {
      pickupPoint: 'Sundarapura Farm',
      deliveryPoint: 'Warehouse A',
      difference: 3
    }
  },
  {
    id: 'n2',
    type: 'movement',
    message: 'Truck 12 picked up 250 coconuts at Sundarapura 5:20 PM.',
    timestamp: new Date('2023-10-26T17:20:00'),
    isRead: false,
  },
  {
    id: 'n3',
    type: 'safe',
    message: 'Field Van 3 completed delivery to Local Market.',
    timestamp: new Date('2023-10-26T16:05:00'),
    isRead: true,
  },
  {
    id: 'n4',
    type: 'warning',
    message: 'Field Van 3 has stopped for 15 minutes at Rest Stop B.',
    timestamp: new Date('2023-10-26T15:30:00'),
    isRead: true,
  },
  {
    id: 'n5',
    type: 'movement',
    message: 'Truck 12 has left Kolar Plantation.',
    timestamp: new Date('2023-10-25T11:35:00'),
    isRead: true,
  },
];
