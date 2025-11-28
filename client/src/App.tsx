import { useState, useCallback } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/contexts/AuthContext";
import { Navbar, SectionType } from "@/components/Navbar";
import { SectionOverlay } from "@/components/SectionOverlay";
import { HomeSection } from "@/components/HomeSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { CoursesSection } from "@/components/CoursesSection";
import { TeamSection } from "@/components/TeamSection";
import { ContactSection } from "@/components/ContactSection";
import { ApplicationForm } from "@/components/ApplicationForm";
import { AdminDashboard } from "@/components/AdminDashboard";
import { Gamepad2 } from "lucide-react";
import { motion } from "framer-motion";

function MainContent() {
  const [activeSection, setActiveSection] = useState<SectionType>(null);

  const handleSectionChange = useCallback((section: SectionType) => {
    setActiveSection(section);
  }, []);

  const handleCloseOverlay = useCallback(() => {
    setActiveSection(null);
  }, []);

  const sectionConfig: Record<
    Exclude<SectionType, null>,
    { title: string; maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl" | "4xl" | "6xl" | "7xl"; content: React.ReactNode }
  > = {
    home: {
      title: "Welcome",
      maxWidth: "4xl",
      content: <HomeSection onNavigate={handleSectionChange} />,
    },
    courses: {
      title: "Courses",
      maxWidth: "6xl",
      content: <CoursesSection />,
    },
    projects: {
      title: "Projects",
      maxWidth: "6xl",
      content: <ProjectsSection />,
    },
    team: {
      title: "Our Team",
      maxWidth: "6xl",
      content: <TeamSection />,
    },
    contact: {
      title: "Contact Us",
      maxWidth: "6xl",
      content: <ContactSection />,
    },
    apply: {
      title: "Apply to Team",
      maxWidth: "2xl",
      content: <ApplicationForm />,
    },
    admin: {
      title: "Admin Dashboard",
      maxWidth: "7xl",
      content: <AdminDashboard />,
    },
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar onSectionChange={handleSectionChange} activeSection={activeSection} />

      <main className="pt-16">
        <div className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:60px_60px] opacity-20" />
            <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-primary/3 to-transparent rounded-full" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center px-4"
          >
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-2xl bg-primary/10 mb-8">
              <Gamepad2 className="w-12 h-12 text-primary" />
            </div>

            <h1 className="font-heading font-bold text-5xl sm:text-6xl lg:text-7xl text-foreground mb-4">
              GameDev<span className="text-primary">Hub</span>
            </h1>

            <p className="text-xl text-muted-foreground max-w-xl mx-auto mb-8">
              An interactive portfolio experience. Click any section in the navbar to explore.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              {[
                { id: "home" as const, label: "Start Here" },
                { id: "projects" as const, label: "View Projects" },
                { id: "team" as const, label: "Meet the Team" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleSectionChange(item.id)}
                  className="px-6 py-3 rounded-lg bg-card border border-border text-foreground font-medium transition-all duration-200 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
                  data-testid={`button-landing-${item.id}`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="mt-16 flex justify-center gap-8 text-muted-foreground">
              <div className="text-center">
                <div className="font-heading font-bold text-3xl text-foreground">500+</div>
                <div className="text-sm">Members</div>
              </div>
              <div className="w-px h-12 bg-border" />
              <div className="text-center">
                <div className="font-heading font-bold text-3xl text-foreground">50+</div>
                <div className="text-sm">Projects</div>
              </div>
              <div className="w-px h-12 bg-border" />
              <div className="text-center">
                <div className="font-heading font-bold text-3xl text-foreground">20+</div>
                <div className="text-sm">Courses</div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      {activeSection && sectionConfig[activeSection] && (
        <SectionOverlay
          isOpen={true}
          onClose={handleCloseOverlay}
          title={sectionConfig[activeSection].title}
          maxWidth={sectionConfig[activeSection].maxWidth}
        >
          {sectionConfig[activeSection].content}
        </SectionOverlay>
      )}
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <MainContent />
          <Toaster />
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
