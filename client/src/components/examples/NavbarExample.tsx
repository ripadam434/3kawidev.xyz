import { useState } from "react";
import { Navbar, SectionType } from "../Navbar";
import { AuthProvider } from "@/contexts/AuthContext";

export default function NavbarExample() {
  const [activeSection, setActiveSection] = useState<SectionType>("home");
  
  return (
    <AuthProvider>
      <div className="min-h-[120px] bg-background">
        <Navbar 
          onSectionChange={(section) => {
            setActiveSection(section);
            console.log("Navigate to:", section);
          }} 
          activeSection={activeSection}
        />
      </div>
    </AuthProvider>
  );
}
