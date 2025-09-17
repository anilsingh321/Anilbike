"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { handleKycAnalysis } from "@/app/actions";
import type { KycDocumentAnalysisOutput } from "@/ai/flows/kyc-document-analysis";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Loader2,
  ShieldCheck,
  ShieldAlert,
  FileUp,
  FileClock,
  AlertCircle,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

const formSchema = z.object({
  userName: z.string().min(2, "User name must be at least 2 characters."),
  documentType: z.enum(["Aadhaar", "PAN", "Driving License"], {
    required_error: "Please select a document type.",
  }),
  document: z
    .instanceof(File)
    .refine((file) => file.size > 0, "A document file is required.")
    .refine(
      (file) => file.size <= MAX_FILE_SIZE,
      `Max file size is ${MAX_FILE_SIZE / 1024 / 1024}MB.`
    )
    .refine(
      (file) => ACCEPTED_IMAGE_TYPES.includes(file.type),
      "Only .jpg, .png and .webp formats are supported."
    ),
});

const pendingVerifications = [
  { id: "usr_1", name: "Rohan Sharma", docType: "Aadhaar", date: "2023-10-26" },
  { id: "usr_2", name: "Priya Singh", docType: "PAN", date: "2023-10-25" },
  { id: "usr_3", name: "Amit Kumar", docType: "Driving License", date: "2023-10-25" },
  { id: "usr_4", name: "Sunita Devi", docType: "Aadhaar", date: "2023-10-24" },
];

export function KycDashboard() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] =
    useState<KycDocumentAnalysisOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userName: "",
    },
  });

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    const formData = new FormData();
    formData.append("documentType", data.documentType);
    formData.append("userName", data.userName);
    formData.append("document", data.document);

    const result = await handleKycAnalysis(formData);

    if (result.success && result.data) {
      setAnalysisResult(result.data);
    } else {
      setError(result.error || "An unexpected error occurred.");
    }
    setIsLoading(false);
    form.reset();
  };

  const handleKycAction = (name: string, action: "Approved" | "Rejected") => {
    toast({
      title: `KYC ${action}`,
      description: `KYC for ${name} has been ${action.toLowerCase()}.`,
    });
  };
  
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold font-headline">KYC Management</h1>
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileUp className="text-primary" />
                Analyze KYC Document
              </CardTitle>
              <CardDescription>
                Upload a document to run AI-powered analysis.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-4"
                >
                  <FormField
                    control={form.control}
                    name="userName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>User Name</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., John Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="documentType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Document Type</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select document type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Aadhaar">Aadhaar</SelectItem>
                            <SelectItem value="PAN">PAN Card</SelectItem>
                            <SelectItem value="Driving License">
                              Driving License
                            </SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="document"
                    render={({ field: { onChange, onBlur, name, ref } }) => (
                      <FormItem>
                        <FormLabel>Document File</FormLabel>
                        <FormControl>
                          <Input
                            type="file"
                            accept={ACCEPTED_IMAGE_TYPES.join(",")}
                            onChange={(e) =>
                              onChange(e.target.files ? e.target.files[0] : null)
                            }
                            onBlur={onBlur}
                            name={name}
                            ref={ref}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={isLoading} className="w-full">
                    {isLoading && (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    )}
                    Analyze Document
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-3">
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Analysis Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {analysisResult && (
            <Card className="bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {analysisResult.isValid ? (
                    <ShieldCheck className="text-green-600" />
                  ) : (
                    <ShieldAlert className="text-destructive" />
                  )}
                  Analysis Result
                </CardTitle>
                <CardDescription>
                  AI-powered assessment of the submitted document. This is a
                  suggestion, manual review is recommended.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2">
                  <p className="font-semibold">Status:</p>
                  <Badge
                    variant={
                      analysisResult.isValid ? "default" : "destructive"
                    }
                    className={analysisResult.isValid ? "bg-green-100 text-green-800 border-green-200" : ""}
                  >
                    {analysisResult.isValid ? "Looks Valid" : "Potentially Invalid"}
                  </Badge>
                </div>
                <div>
                  <p className="font-semibold">Reason:</p>
                  <p className="text-muted-foreground">
                    {analysisResult.reason}
                  </p>
                </div>
              </CardContent>
              <CardFooter className="flex justify-end gap-2">
                <Button variant="outline">Ignore</Button>
                <Button variant="destructive">
                  <XCircle className="mr-2" />
                  Reject
                </Button>
                <Button className="bg-green-600 hover:bg-green-700 text-white">
                  <CheckCircle2 className="mr-2" />
                  Approve
                </Button>
              </CardFooter>
            </Card>
          )}

          {!isLoading && !error && !analysisResult && (
             <div className="flex h-full items-center justify-center rounded-lg border-2 border-dashed border-border bg-card">
                <div className="text-center">
                  <ShieldCheck className="mx-auto h-12 w-12 text-muted-foreground" />
                  <h3 className="mt-4 text-lg font-semibold text-foreground">Waiting for analysis</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Submit a document to see the AI analysis result here.
                  </p>
                </div>
              </div>
          )}
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileClock className="text-primary" />
            Pending Verifications
          </CardTitle>
          <CardDescription>
            List of users waiting for KYC verification.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User Name</TableHead>
                <TableHead>Document Type</TableHead>
                <TableHead>Submission Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pendingVerifications.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell>{user.docType}</TableCell>
                  <TableCell>{user.date}</TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button variant="outline" size="sm">View Document</Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleKycAction(user.name, "Rejected")}
                    >
                      Reject
                    </Button>
                    <Button
                      size="sm"
                      className="bg-green-600 hover:bg-green-700 text-white"
                      onClick={() => handleKycAction(user.name, "Approved")}
                    >
                      Approve
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
