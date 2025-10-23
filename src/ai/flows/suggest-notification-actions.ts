'use server';

/**
 * @fileOverview An AI agent that suggests actions for a manager to take after receiving a notification about a coconut count discrepancy.
 *
 * - suggestNotificationActions - A function that suggests actions to take based on the notification.
 * - SuggestNotificationActionsInput - The input type for the suggestNotificationActions function.
 * - SuggestNotificationActionsOutput - The return type for the suggestNotificationActions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestNotificationActionsInputSchema = z.object({
  notificationText: z
    .string()
    .describe(
      'The text content of the notification about the coconut count discrepancy.'
    ),
  pickupPoint: z.string().optional().describe('The name of the pickup point.'),
  deliveryPoint: z.string().optional().describe('The name of the delivery point.'),
  countDifference: z.number().optional().describe('The difference in coconut count.'),
});
export type SuggestNotificationActionsInput = z.infer<
  typeof SuggestNotificationActionsInputSchema
>;

const SuggestNotificationActionsOutputSchema = z.object({
  suggestedActions: z
    .array(z.string())
    .describe('A list of suggested actions for the manager to take.'),
});
export type SuggestNotificationActionsOutput = z.infer<
  typeof SuggestNotificationActionsOutputSchema
>;

export async function suggestNotificationActions(
  input: SuggestNotificationActionsInput
): Promise<SuggestNotificationActionsOutput> {
  return suggestNotificationActionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestNotificationActionsPrompt',
  input: {schema: SuggestNotificationActionsInputSchema},
  output: {schema: SuggestNotificationActionsOutputSchema},
  prompt: `You are an AI assistant helping a manager resolve coconut count discrepancies.

  Based on the following notification, suggest a list of possible actions the manager can take to resolve the issue.

  Notification: {{{notificationText}}}
  {% if pickupPoint %}Pickup Point: {{{pickupPoint}}}{% endif %}
  {% if deliveryPoint %}Delivery Point: {{{deliveryPoint}}}{% endif %}
  {% if countDifference %}Count Difference: {{{countDifference}}}{% endif %}

  Consider actions like:
  - Contacting the driver
  - Reviewing pickup photos
  - Reviewing delivery photos
  - Checking GPS data for discrepancies
  - Adjusting the record
  - Marking the issue as resolved

  Format the output as a list of suggested actions.
  `,
});

const suggestNotificationActionsFlow = ai.defineFlow(
  {
    name: 'suggestNotificationActionsFlow',
    inputSchema: SuggestNotificationActionsInputSchema,
    outputSchema: SuggestNotificationActionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
