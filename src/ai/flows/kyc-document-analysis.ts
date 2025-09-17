// This is a server-side file.
'use server';

/**
 * @fileOverview Analyzes KYC documents using GenAI to identify potentially invalid or fraudulent submissions.
 *
 * - analyzeKycDocument - A function that handles the KYC document analysis process.
 * - KycDocumentAnalysisInput - The input type for the analyzeKycDocument function.
 * - KycDocumentAnalysisOutput - The return type for the analyzeKycDocument function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const KycDocumentAnalysisInputSchema = z.object({
  documentType: z
    .enum(['Aadhaar', 'PAN', 'Driving License'])
    .describe('The type of KYC document being analyzed.'),
  documentDataUri: z
    .string()
    .describe(
      'The KYC document, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
  userName: z.string().describe('The name of the user submitting the document.'),
});
export type KycDocumentAnalysisInput = z.infer<typeof KycDocumentAnalysisInputSchema>;

const KycDocumentAnalysisOutputSchema = z.object({
  isValid: z.boolean().describe('Whether the document appears to be valid or potentially fraudulent.'),
  reason: z.string().describe('The reasoning behind the validity assessment.'),
});
export type KycDocumentAnalysisOutput = z.infer<typeof KycDocumentAnalysisOutputSchema>;

export async function analyzeKycDocument(input: KycDocumentAnalysisInput): Promise<KycDocumentAnalysisOutput> {
  return kycDocumentAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'kycDocumentAnalysisPrompt',
  input: {schema: KycDocumentAnalysisInputSchema},
  output: {schema: KycDocumentAnalysisOutputSchema},
  prompt: `You are an expert in fraud detection and KYC (Know Your Customer) compliance.

You are tasked with analyzing the provided KYC document ({{{documentType}}}) uploaded by the user ({{{userName}}}).

Your goal is to determine if the document is valid and not fraudulent based on the image and any available text.

Analyze the document, paying close attention to:
- Image quality and clarity
- Consistency of information
- Any signs of tampering or forgery

Provide a clear and concise assessment of the document's validity in the 'isValid' field (true if valid, false if potentially fraudulent).
In the 'reason' field, explain your reasoning for the assessment, highlighting any specific issues or concerns.

Document: {{media url=documentDataUri}}

Output:
`,
});

const kycDocumentAnalysisFlow = ai.defineFlow(
  {
    name: 'kycDocumentAnalysisFlow',
    inputSchema: KycDocumentAnalysisInputSchema,
    outputSchema: KycDocumentAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
