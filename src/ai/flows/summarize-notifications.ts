// Summarize notifications about coconut counts and deliveries for managers.

'use server';

/**
 * @fileOverview Summarizes notifications related to coconut counts and deliveries.
 *
 * - summarizeNotifications - A function that generates a summary of notifications.
 * - SummarizeNotificationsInput - The input type for the summarizeNotifications function.
 * - SummarizeNotificationsOutput - The return type for the summarizeNotifications function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeNotificationsInputSchema = z.object({
  notifications: z.array(
    z.string().describe('A notification string related to coconut counts or deliveries.')
  ).describe('An array of notification strings to summarize.')
});
export type SummarizeNotificationsInput = z.infer<typeof SummarizeNotificationsInputSchema>;

const SummarizeNotificationsOutputSchema = z.object({
  summary: z.string().describe('A summary of the provided notifications.')
});
export type SummarizeNotificationsOutput = z.infer<typeof SummarizeNotificationsOutputSchema>;

export async function summarizeNotifications(input: SummarizeNotificationsInput): Promise<SummarizeNotificationsOutput> {
  return summarizeNotificationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeNotificationsPrompt',
  input: {schema: SummarizeNotificationsInputSchema},
  output: {schema: SummarizeNotificationsOutputSchema},
  prompt: `You are a helpful assistant that summarizes a list of notifications related to coconut counts and deliveries for a manager.

  Summarize the following notifications into a concise, easy-to-understand summary, highlighting any discrepancies or issues that need attention:

  Notifications:
  {{#each notifications}}
  - {{{this}}}
  {{/each}}
  `
});

const summarizeNotificationsFlow = ai.defineFlow(
  {
    name: 'summarizeNotificationsFlow',
    inputSchema: SummarizeNotificationsInputSchema,
    outputSchema: SummarizeNotificationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
