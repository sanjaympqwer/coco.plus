export type DeviceStatus = "Active" | "Stopped" | "Offline";

export type Device = {
  id: string;
  name: string;
  status: DeviceStatus;
  battery: number;
  lastStop: string;
  speed: number;
  isCoconutCounting: boolean;
  latestPickupCount?: number;
  latestDeliveryCount?: number;
  deviceNumber?: string;
  location?: string;
};

export type DeliveryResult = "Successfully Delivered" | "Unsuccessful Delivery";

export type Delivery = {
  id: string;
  deviceId: string;
  deviceName: string;
  pickupPoint: string;
  pickupTimestamp: Date;
  pickupCount: number;
  deliveryPoint: string;
  deliveryTimestamp: Date;
  deliveryCount: number;
  result: DeliveryResult;
  difference: number;
  driverNotes: string;
};

export type NotificationType = "warning" | "movement" | "safe";

export type Notification = {
  id: string;
  type: NotificationType;
  message: string;
  timestamp: Date;
  isRead: boolean;
  details?: Pick<Delivery, 'pickupPoint' | 'deliveryPoint' | 'difference'>;
};
