import { CoursesSection } from "../CoursesSection";
import { AuthProvider } from "@/contexts/AuthContext";

export default function CoursesSectionExample() {
  return (
    <AuthProvider>
      <div className="p-6 bg-background min-h-[600px]">
        <CoursesSection />
      </div>
    </AuthProvider>
  );
}
