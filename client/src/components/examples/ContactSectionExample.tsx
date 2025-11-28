import { ContactSection } from "../ContactSection";
import { Toaster } from "@/components/ui/toaster";

export default function ContactSectionExample() {
  return (
    <div className="p-6 bg-background min-h-[600px]">
      <ContactSection />
      <Toaster />
    </div>
  );
}
