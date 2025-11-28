import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { SiDiscord, SiGithub, SiX } from "react-icons/si";

// todo: remove mock functionality
const mockTeamMembers = [
  {
    id: "1",
    name: "Alex Chen",
    role: "Founder & Lead Developer",
    department: "Leadership",
    bio: "10+ years in game dev. Shipped multiple indie titles. Passionate about building tools for creators.",
    status: "online",
    socials: { discord: true, github: true, twitter: true },
  },
  {
    id: "2",
    name: "Sarah Johnson",
    role: "Senior Game Programmer",
    department: "Engineering",
    bio: "Specializes in game physics and AI systems. Former AAA studio developer.",
    status: "online",
    socials: { discord: true, github: true, twitter: false },
  },
  {
    id: "3",
    name: "Mike Torres",
    role: "Art Director",
    department: "Art",
    bio: "Creates stunning visual experiences. Expert in both 2D and 3D art pipelines.",
    status: "away",
    socials: { discord: true, github: false, twitter: true },
  },
  {
    id: "4",
    name: "Emma Wilson",
    role: "Sound Designer",
    department: "Audio",
    bio: "Crafts immersive audio experiences. Background in music composition and Foley.",
    status: "offline",
    socials: { discord: true, github: false, twitter: true },
  },
  {
    id: "5",
    name: "David Kim",
    role: "Backend Engineer",
    department: "Engineering",
    bio: "Builds scalable multiplayer infrastructure. Expert in distributed systems.",
    status: "online",
    socials: { discord: true, github: true, twitter: false },
  },
  {
    id: "6",
    name: "Lisa Park",
    role: "Community Manager",
    department: "Community",
    bio: "Connects with players and creators. Building the best gaming community.",
    status: "online",
    socials: { discord: true, github: false, twitter: true },
  },
];

const statusColors: Record<string, string> = {
  online: "bg-status-online",
  away: "bg-status-away",
  offline: "bg-status-offline",
};

const departmentColors: Record<string, string> = {
  Leadership: "bg-primary/10 text-primary border-primary/20",
  Engineering: "bg-success/10 text-success border-success/20",
  Art: "bg-accent/10 text-accent-foreground border-accent/20",
  Audio: "bg-chart-4/10 text-chart-4 border-chart-4/20",
  Community: "bg-chart-5/10 text-chart-5 border-chart-5/20",
};

export function TeamSection() {
  return (
    <div>
      <div className="mb-8 p-4 rounded-lg bg-success/5 border border-success/20">
        <p className="text-sm text-muted-foreground">
          Meet the passionate people behind our projects. Interested in joining?
          Apply through the application form!
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockTeamMembers.map((member) => (
          <Card
            key={member.id}
            className="group hover:border-primary/30 transition-all duration-300"
            data-testid={`card-member-${member.id}`}
          >
            <CardContent className="p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="relative">
                  <Avatar className="h-14 w-14">
                    <AvatarFallback className="bg-primary/10 text-primary font-heading font-semibold text-lg">
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <span
                    className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-card ${statusColors[member.status]}`}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-heading font-semibold text-foreground truncate">
                    {member.name}
                  </h4>
                  <p className="text-sm text-muted-foreground truncate">
                    {member.role}
                  </p>
                </div>
              </div>

              <Badge
                variant="outline"
                className={`mb-3 ${departmentColors[member.department]}`}
              >
                {member.department}
              </Badge>

              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {member.bio}
              </p>

              <div className="flex items-center gap-2">
                {member.socials.discord && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground hover:text-[#5865F2]"
                    onClick={() => console.log("Discord:", member.name)}
                    data-testid={`button-discord-${member.id}`}
                  >
                    <SiDiscord className="w-4 h-4" />
                  </Button>
                )}
                {member.socials.github && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground hover:text-foreground"
                    onClick={() => console.log("GitHub:", member.name)}
                    data-testid={`button-github-${member.id}`}
                  >
                    <SiGithub className="w-4 h-4" />
                  </Button>
                )}
                {member.socials.twitter && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground hover:text-foreground"
                    onClick={() => console.log("X:", member.name)}
                    data-testid={`button-x-${member.id}`}
                  >
                    <SiX className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
