import { useState } from "react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Star, Users, Gamepad2, Code, Palette } from "lucide-react";

// todo: remove mock functionality
const mockProjects = [
  {
    id: "1",
    title: "Cosmic Defenders",
    description: "A fast-paced space shooter with procedurally generated levels and epic boss battles.",
    category: "Game",
    tech: ["Unity", "C#", "Photon"],
    stars: 245,
    contributors: 8,
    status: "Active",
    image: null,
  },
  {
    id: "2",
    title: "Dungeon Forge",
    description: "Procedural dungeon generator toolkit for RPG games with customizable themes.",
    category: "Tool",
    tech: ["Godot", "GDScript"],
    stars: 189,
    contributors: 5,
    status: "Active",
    image: null,
  },
  {
    id: "3",
    title: "PixelPerfect UI Kit",
    description: "Comprehensive UI component library designed specifically for pixel art games.",
    category: "Asset",
    tech: ["Figma", "CSS"],
    stars: 312,
    contributors: 3,
    status: "Released",
    image: null,
  },
  {
    id: "4",
    title: "NetPlay Engine",
    description: "Lightweight networking solution for multiplayer indie games with rollback support.",
    category: "Library",
    tech: ["Rust", "WebSocket"],
    stars: 567,
    contributors: 12,
    status: "Beta",
    image: null,
  },
  {
    id: "5",
    title: "SoundScape",
    description: "Dynamic audio generation system that creates adaptive game soundtracks.",
    category: "Tool",
    tech: ["Python", "MIDI"],
    stars: 134,
    contributors: 4,
    status: "Active",
    image: null,
  },
  {
    id: "6",
    title: "Battle Royale Arena",
    description: "Open-source battle royale game template with complete multiplayer infrastructure.",
    category: "Game",
    tech: ["Unreal", "C++", "AWS"],
    stars: 423,
    contributors: 15,
    status: "Active",
    image: null,
  },
];

const categoryIcons: Record<string, React.ReactNode> = {
  Game: <Gamepad2 className="w-4 h-4" />,
  Tool: <Code className="w-4 h-4" />,
  Asset: <Palette className="w-4 h-4" />,
  Library: <Code className="w-4 h-4" />,
};

const statusColors: Record<string, string> = {
  Active: "bg-success/10 text-success border-success/20",
  Released: "bg-primary/10 text-primary border-primary/20",
  Beta: "bg-accent/10 text-accent-foreground border-accent/20",
};

export function ProjectsSection() {
  const [filter, setFilter] = useState<string>("all");

  const categories = ["all", ...Array.from(new Set(mockProjects.map((p) => p.category)))];
  const filteredProjects =
    filter === "all"
      ? mockProjects
      : mockProjects.filter((p) => p.category === filter);

  return (
    <div>
      <div className="mb-8">
        <h3 className="font-heading font-semibold text-lg text-foreground mb-4">
          Filter by Category
        </h3>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={filter === category ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(category)}
              className="capitalize"
              data-testid={`button-filter-${category}`}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <Card
            key={project.id}
            className="group overflow-hidden hover:border-primary/30 transition-all duration-300"
            style={{
              boxShadow: "0 0 0 rgba(88, 101, 242, 0)",
              transition: "box-shadow 0.3s ease, border-color 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = "0 0 30px rgba(88, 101, 242, 0.1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = "0 0 0 rgba(88, 101, 242, 0)";
            }}
            data-testid={`card-project-${project.id}`}
          >
            <div className="h-32 bg-gradient-to-br from-primary/20 via-card to-accent/10 flex items-center justify-center">
              <div className="w-16 h-16 rounded-xl bg-card/80 backdrop-blur-sm flex items-center justify-center text-primary">
                {categoryIcons[project.category]}
              </div>
            </div>
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-2 mb-2">
                <h4 className="font-heading font-semibold text-foreground">
                  {project.title}
                </h4>
                <Badge
                  variant="outline"
                  className={`text-xs shrink-0 ${statusColors[project.status]}`}
                >
                  {project.status}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {project.tech.map((tech) => (
                  <Badge key={tech} variant="secondary" className="text-xs">
                    {tech}
                  </Badge>
                ))}
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Star className="w-4 h-4" />
                  {project.stars}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  {project.contributors}
                </span>
              </div>
            </CardContent>
            <CardFooter className="p-4 pt-0 gap-2">
              <Button
                variant="outline"
                size="sm"
                className="flex-1 gap-1"
                onClick={() => console.log("View project:", project.title)}
                data-testid={`button-view-${project.id}`}
              >
                <ExternalLink className="w-3.5 h-3.5" />
                View
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="flex-1 gap-1"
                onClick={() => console.log("GitHub:", project.title)}
                data-testid={`button-github-${project.id}`}
              >
                <Github className="w-3.5 h-3.5" />
                Code
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
