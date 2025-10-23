"use client";

import React, { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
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
import { Loader2, Wand2 } from "lucide-react";
import type { Notification } from "@/lib/types";
import { suggestNotificationActions } from "@/ai/flows/suggest-notification-actions";

type NotificationActionsProps = {
  notification: Notification;
};

export function NotificationActions({ notification }: NotificationActionsProps) {
  const [isPending, startTransition] = useTransition();
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isDialogOpen, setDialogOpen] = useState(false);

  const handleSuggestActions = () => {
    startTransition(async () => {
      const result = await suggestNotificationActions({
        notificationText: notification.message,
        pickupPoint: notification.details?.pickupPoint,
        deliveryPoint: notification.details?.deliveryPoint,
        countDifference: notification.details?.difference,
      });
      setSuggestions(result.suggestedActions);
      setDialogOpen(true);
    });
  };

  return (
    <>
      <Button
        size="sm"
        variant="outline"
        onClick={handleSuggestActions}
        disabled={isPending}
      >
        {isPending ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Wand2 className="mr-2 h-4 w-4" />
        )}
        Suggest Actions
      </Button>

      <AlertDialog open={isDialogOpen} onOpenChange={setDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Suggested Actions</AlertDialogTitle>
            <AlertDialogDescription>
              Based on the notification, here are some suggested actions you can take:
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="py-4">
            <ul className="space-y-2 list-disc list-inside">
                {suggestions.map((action, index) => (
                    <li key={index}>{action}</li>
                ))}
            </ul>
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction>Mark as Handled</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
