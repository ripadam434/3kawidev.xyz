import { ApplicationForm } from "../ApplicationForm";
import { AuthProvider } from "@/contexts/AuthContext";
import { Toaster } from "@/components/ui/toaster";

export default function ApplicationFormExample() {
  return (
    <AuthProvider>
      <div className="p-6 bg-background min-h-[600px] max-w-2xl mx-auto">
        <ApplicationForm />
        <Toaster />
      </div>
    </AuthProvider>
  );
}
