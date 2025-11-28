import { AdminDashboard } from "../AdminDashboard";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";

function AdminDashboardWithAuth() {
  const { login, isAuthenticated } = useAuth();
  
  useEffect(() => {
    if (!isAuthenticated) {
      login();
    }
  }, [isAuthenticated, login]);

  return <AdminDashboard />;
}

export default function AdminDashboardExample() {
  return (
    <AuthProvider>
      <div className="p-6 bg-background min-h-[600px]">
        <AdminDashboardWithAuth />
        <Toaster />
      </div>
    </AuthProvider>
  );
}
