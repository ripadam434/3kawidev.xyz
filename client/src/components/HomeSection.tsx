import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { SiDiscord } from "react-icons/si";
import { Sparkles, Rocket, Users, Zap } from "lucide-react";
import { motion } from "framer-motion";

interface HomeSectionProps {
  onNavigate: (section: "projects" | "apply" | "courses") => void;
}

export function HomeSection({ onNavigate }: HomeSectionProps) {
  const { isAuthenticated, login } = useAuth();

  const features = [
    {
      icon: <Rocket className="w-6 h-6" />,
      title: "Ship Fast",
      description: "Launch your ideas with our battle-tested stack",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Join the Team",
      description: "Collaborate with passionate developers",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Learn & Grow",
      description: "Access exclusive courses and resources",
    },
  ];

  return (
    <div className="relative">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:40px_40px] opacity-20" />
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="text-center mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            Welcome to the future of game development
          </div>

          <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-foreground mb-4">
            Build{" "}
            <span className="text-primary relative">
              Amazing
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 200 12"
                fill="none"
              >
                <path
                  d="M2 8C50 2 100 2 198 8"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            Games
          </h1>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Join our community of creators, learn from industry experts, and
            bring your game ideas to life. We provide the tools, knowledge, and
            team to help you succeed.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            {isAuthenticated ? (
              <>
                <Button
                  size="lg"
                  onClick={() => onNavigate("apply")}
                  className="gap-2"
                  data-testid="button-apply-cta"
                >
                  <Users className="w-5 h-5" />
                  Apply to Team
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => onNavigate("projects")}
                  data-testid="button-projects-cta"
                >
                  View Projects
                </Button>
              </>
            ) : (
              <>
                <Button
                  size="lg"
                  onClick={login}
                  className="gap-2 bg-[#5865F2] hover:bg-[#4752c4]"
                  data-testid="button-discord-cta"
                >
                  <SiDiscord className="w-5 h-5" />
                  Get Started with Discord
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => onNavigate("courses")}
                  data-testid="button-courses-cta"
                >
                  Explore Courses
                </Button>
              </>
            )}
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="grid md:grid-cols-3 gap-6"
      >
        {features.map((feature, index) => (
          <div
            key={index}
            className="group p-6 rounded-xl bg-card/50 border border-border hover:border-primary/30 transition-all duration-300"
            style={{
              boxShadow: "0 0 0 rgba(88, 101, 242, 0)",
              transition: "box-shadow 0.3s ease, border-color 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = "0 0 30px rgba(88, 101, 242, 0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = "0 0 0 rgba(88, 101, 242, 0)";
            }}
          >
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:bg-primary/20 transition-colors">
              {feature.icon}
            </div>
            <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
              {feature.title}
            </h3>
            <p className="text-muted-foreground text-sm">{feature.description}</p>
          </div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mt-12 text-center"
      >
        <div className="inline-flex items-center gap-6 px-6 py-3 rounded-full bg-muted/50">
          <div className="text-center">
            <div className="font-heading font-bold text-2xl text-foreground">500+</div>
            <div className="text-xs text-muted-foreground">Members</div>
          </div>
          <div className="w-px h-8 bg-border" />
          <div className="text-center">
            <div className="font-heading font-bold text-2xl text-foreground">50+</div>
            <div className="text-xs text-muted-foreground">Projects</div>
          </div>
          <div className="w-px h-8 bg-border" />
          <div className="text-center">
            <div className="font-heading font-bold text-2xl text-foreground">20+</div>
            <div className="text-xs text-muted-foreground">Courses</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
