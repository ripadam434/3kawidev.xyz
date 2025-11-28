import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Clock, BookOpen, Play, Lock, CheckCircle2 } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

// todo: remove mock functionality
const mockCourses = [
  {
    id: "1",
    title: "Unity Fundamentals",
    description: "Master the basics of Unity game development from scratch.",
    instructor: "Alex Chen",
    duration: "12 hours",
    lessons: 24,
    level: "Beginner",
    progress: 0,
    enrolled: false,
    free: true,
  },
  {
    id: "2",
    title: "Advanced C# for Games",
    description: "Deep dive into game programming patterns and optimization.",
    instructor: "Sarah Johnson",
    duration: "18 hours",
    lessons: 36,
    level: "Advanced",
    progress: 65,
    enrolled: true,
    free: false,
  },
  {
    id: "3",
    title: "2D Pixel Art Mastery",
    description: "Create stunning pixel art characters and environments.",
    instructor: "Mike Torres",
    duration: "8 hours",
    lessons: 16,
    level: "Intermediate",
    progress: 100,
    enrolled: true,
    free: false,
  },
  {
    id: "4",
    title: "Multiplayer Networking",
    description: "Build real-time multiplayer games with proper synchronization.",
    instructor: "David Kim",
    duration: "15 hours",
    lessons: 30,
    level: "Advanced",
    progress: 0,
    enrolled: false,
    free: false,
  },
  {
    id: "5",
    title: "Game Audio Design",
    description: "Create immersive soundscapes and dynamic music systems.",
    instructor: "Emma Wilson",
    duration: "10 hours",
    lessons: 20,
    level: "Intermediate",
    progress: 30,
    enrolled: true,
    free: true,
  },
  {
    id: "6",
    title: "Mobile Game Development",
    description: "Optimize and publish games for iOS and Android platforms.",
    instructor: "James Lee",
    duration: "14 hours",
    lessons: 28,
    level: "Intermediate",
    progress: 0,
    enrolled: false,
    free: false,
  },
];

const levelColors: Record<string, string> = {
  Beginner: "bg-success/10 text-success border-success/20",
  Intermediate: "bg-accent/10 text-accent-foreground border-accent/20",
  Advanced: "bg-destructive/10 text-destructive border-destructive/20",
};

export function CoursesSection() {
  const { isAuthenticated } = useAuth();

  return (
    <div>
      <div className="mb-8 p-4 rounded-lg bg-primary/5 border border-primary/20">
        <p className="text-sm text-muted-foreground">
          {isAuthenticated
            ? "Welcome back! Continue where you left off or explore new courses."
            : "Sign in with Discord to track your progress and access premium courses."}
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockCourses.map((course) => (
          <Card
            key={course.id}
            className="group overflow-hidden hover:border-primary/30 transition-all duration-300"
            data-testid={`card-course-${course.id}`}
          >
            <div className="h-28 bg-gradient-to-br from-primary/30 via-card to-secondary/30 flex items-center justify-center relative">
              {course.enrolled && course.progress === 100 ? (
                <div className="w-12 h-12 rounded-full bg-success flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-success-foreground" />
                </div>
              ) : course.enrolled ? (
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                  <Play className="w-6 h-6 text-primary-foreground" />
                </div>
              ) : !course.free && !isAuthenticated ? (
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                  <Lock className="w-6 h-6 text-muted-foreground" />
                </div>
              ) : (
                <div className="w-12 h-12 rounded-full bg-card flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-primary" />
                </div>
              )}
              {course.free && (
                <Badge className="absolute top-2 right-2 bg-success text-success-foreground">
                  Free
                </Badge>
              )}
            </div>
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-2 mb-2">
                <h4 className="font-heading font-semibold text-foreground">
                  {course.title}
                </h4>
                <Badge
                  variant="outline"
                  className={`text-xs shrink-0 ${levelColors[course.level]}`}
                >
                  {course.level}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                {course.description}
              </p>
              <div className="text-xs text-muted-foreground mb-3">
                By {course.instructor}
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {course.duration}
                </span>
                <span className="flex items-center gap-1">
                  <BookOpen className="w-4 h-4" />
                  {course.lessons} lessons
                </span>
              </div>

              {course.enrolled && (
                <div className="mb-4">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="text-foreground font-medium">
                      {course.progress}%
                    </span>
                  </div>
                  <Progress value={course.progress} className="h-2" />
                </div>
              )}

              <Button
                className="w-full gap-2"
                variant={course.enrolled ? "default" : "outline"}
                onClick={() => console.log("Course action:", course.title)}
                data-testid={`button-course-${course.id}`}
              >
                {course.enrolled ? (
                  course.progress === 100 ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      Review Course
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" />
                      Continue
                    </>
                  )
                ) : (
                  <>
                    <BookOpen className="w-4 h-4" />
                    Enroll Now
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
