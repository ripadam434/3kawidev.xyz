import { HomeSection } from "../HomeSection";
import { AuthProvider } from "@/contexts/AuthContext";

export default function HomeSectionExample() {
  return (
    <AuthProvider>
      <div className="p-6 bg-background min-h-[600px]">
        <HomeSection 
          onNavigate={(section) => console.log("Navigate to:", section)} 
        />
      </div>
    </AuthProvider>
  );
}
