"use server";

import { analyzeKycDocument, KycDocumentAnalysisInput } from "@/ai/flows/kyc-document-analysis";

const fileToDataUri = async (file: File) => {
  const buffer = await file.arrayBuffer();
  const base64 = Buffer.from(buffer).toString("base64");
  return `data:${file.type};base64,${base64}`;
};

export async function handleKycAnalysis(formData: FormData) {
  try {
    const documentType = formData.get("documentType") as KycDocumentAnalysisInput["documentType"];
    const file = formData.get("document") as File;
    const userName = formData.get("userName") as string;

    if (!documentType || !file || !userName || file.size === 0) {
      throw new Error("Missing or invalid form data. Please fill all fields and upload a file.");
    }

    const documentDataUri = await fileToDataUri(file);

    const result = await analyzeKycDocument({
      documentType,
      documentDataUri,
      userName,
    });

    return { success: true, data: result };
  } catch (error) {
    console.error("Error analyzing KYC document:", error);
    const errorMessage = error instanceof Error ? error.message : "An unknown error occurred during analysis.";
    return { success: false, error: errorMessage };
  }
}
