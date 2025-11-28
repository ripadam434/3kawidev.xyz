import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import {
  Search,
  CheckCircle2,
  XCircle,
  Clock,
  Users,
  FileText,
  TrendingUp,
  ExternalLink,
  AlertCircle,
  Loader2,
} from "lucide-react";

interface User {
  id: string;
  username: string;
  avatar: string | null;
  discordId: string;
}

interface Application {
  id: string;
  userId: string;
  position: string;
  experience: string;
  portfolio: string | null;
  about: string;
  whyJoin: string;
  availability: string;
  status: string;
  submittedAt: string;
  user: User | null;
}

const statusConfig = {
  pending: {
    label: "Pending",
    color: "bg-accent/10 text-accent-foreground border-accent/20",
    icon: <Clock className="w-4 h-4" />,
  },
  approved: {
    label: "Approved",
    color: "bg-success/10 text-success border-success/20",
    icon: <CheckCircle2 className="w-4 h-4" />,
  },
  rejected: {
    label: "Rejected",
    color: "bg-destructive/10 text-destructive border-destructive/20",
    icon: <XCircle className="w-4 h-4" />,
  },
};

type ApplicationStatus = "pending" | "approved" | "rejected";

export function AdminDashboard() {
  const { toast } = useToast();
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const { data: applications = [], isLoading } = useQuery<Application[]>({
    queryKey: ["/api/admin/applications"],
    enabled: user?.isAdmin,
  });

  const updateStatusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const response = await apiRequest("PATCH", `/api/admin/applications/${id}`, { status });
      return response.json();
    },
    onSuccess: (_, { status }) => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/applications"] });
      toast({
        title: `Application ${status === "approved" ? "Approved" : "Rejected"}`,
        description: `The application has been ${status}.`,
      });
      setIsDetailOpen(false);
    },
    onError: (error: any) => {
      toast({
        title: "Update Failed",
        description: error.message || "Failed to update application status.",
        variant: "destructive",
      });
    },
  });

  if (!user?.isAdmin) {
    return (
      <Card className="text-center">
        <CardContent className="p-8">
          <AlertCircle className="w-12 h-12 text-destructive mx-auto mb-4" />
          <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
            Access Denied
          </h3>
          <p className="text-muted-foreground">
            You don't have permission to view this page.
          </p>
        </CardContent>
      </Card>
    );
  }

  if (isLoading) {
    return (
      <Card className="text-center">
        <CardContent className="p-8">
          <Loader2 className="w-8 h-8 text-primary mx-auto mb-4 animate-spin" />
          <p className="text-muted-foreground">Loading applications...</p>
        </CardContent>
      </Card>
    );
  }

  const filteredApplications = applications.filter((app) => {
    const username = app.user?.username || "";
    const matchesSearch =
      username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.position.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || app.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: applications.length,
    pending: applications.filter((a) => a.status === "pending").length,
    approved: applications.filter((a) => a.status === "approved").length,
    rejected: applications.filter((a) => a.status === "rejected").length,
  };

  const handleStatusChange = (id: string, newStatus: ApplicationStatus) => {
    updateStatusMutation.mutate({ id, status: newStatus });
  };

  const openDetail = (app: Application) => {
    setSelectedApplication(app);
    setIsDetailOpen(true);
  };

  const getAvatarUrl = (user: User | null) => {
    if (!user?.avatar || !user?.discordId) return null;
    return `https://cdn.discordapp.com/avatars/${user.discordId}/${user.avatar}.png`;
  };

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <FileText className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-heading font-bold text-foreground">
                  {stats.total}
                </div>
                <div className="text-xs text-muted-foreground">Total Applications</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                <Clock className="w-5 h-5 text-accent-foreground" />
              </div>
              <div>
                <div className="text-2xl font-heading font-bold text-foreground">
                  {stats.pending}
                </div>
                <div className="text-xs text-muted-foreground">Pending Review</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                <Users className="w-5 h-5 text-success" />
              </div>
              <div>
                <div className="text-2xl font-heading font-bold text-foreground">
                  {stats.approved}
                </div>
                <div className="text-xs text-muted-foreground">Approved</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-chart-4/10 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-chart-4" />
              </div>
              <div>
                <div className="text-2xl font-heading font-bold text-foreground">
                  {stats.total > 0
                    ? Math.round((stats.approved / stats.total) * 100)
                    : 0}%
                </div>
                <div className="text-xs text-muted-foreground">Acceptance Rate</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <CardTitle className="font-heading">Applications</CardTitle>
            <div className="flex items-center gap-3">
              <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search applications..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                  data-testid="input-search"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32" data-testid="select-filter">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredApplications.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No applications found matching your criteria.
              </div>
            ) : (
              filteredApplications.map((app) => (
                <div
                  key={app.id}
                  className="flex items-center gap-4 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer"
                  onClick={() => openDetail(app)}
                  data-testid={`row-application-${app.id}`}
                >
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={getAvatarUrl(app.user) || undefined} />
                    <AvatarFallback className="bg-primary/10 text-primary text-sm">
                      {(app.user?.username || "?").slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-foreground">
                        {app.user?.username || "Unknown User"}
                      </span>
                      <Badge
                        variant="outline"
                        className={statusConfig[app.status as ApplicationStatus]?.color || ""}
                      >
                        {statusConfig[app.status as ApplicationStatus]?.icon}
                        <span className="ml-1">
                          {statusConfig[app.status as ApplicationStatus]?.label || app.status}
                        </span>
                      </Badge>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {app.position} · {app.experience}
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground hidden sm:block">
                    {new Date(app.submittedAt).toLocaleDateString()}
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedApplication && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={getAvatarUrl(selectedApplication.user) || undefined} />
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {(selectedApplication.user?.username || "?").slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <DialogTitle className="font-heading">
                      {selectedApplication.user?.username || "Unknown User"}
                    </DialogTitle>
                    <DialogDescription>
                      {selectedApplication.position}
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>

              <div className="space-y-4 py-4">
                <div className="flex items-center justify-between">
                  <Badge
                    variant="outline"
                    className={statusConfig[selectedApplication.status as ApplicationStatus]?.color || ""}
                  >
                    {statusConfig[selectedApplication.status as ApplicationStatus]?.icon}
                    <span className="ml-1">
                      {statusConfig[selectedApplication.status as ApplicationStatus]?.label || selectedApplication.status}
                    </span>
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    Submitted: {new Date(selectedApplication.submittedAt).toLocaleDateString()}
                  </span>
                </div>

                <div className="grid gap-4">
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground mb-1">
                      Experience Level
                    </h4>
                    <p className="text-foreground">{selectedApplication.experience}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground mb-1">
                      Availability
                    </h4>
                    <p className="text-foreground">{selectedApplication.availability}</p>
                  </div>

                  {selectedApplication.portfolio && (
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-1">
                        Portfolio
                      </h4>
                      <a
                        href={selectedApplication.portfolio}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline flex items-center gap-1"
                        data-testid="link-portfolio"
                      >
                        {selectedApplication.portfolio}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  )}

                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground mb-1">
                      About
                    </h4>
                    <p className="text-foreground text-sm leading-relaxed">
                      {selectedApplication.about}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground mb-1">
                      Why They Want to Join
                    </h4>
                    <p className="text-foreground text-sm leading-relaxed">
                      {selectedApplication.whyJoin}
                    </p>
                  </div>
                </div>
              </div>

              {selectedApplication.status === "pending" && (
                <DialogFooter className="gap-2">
                  <Button
                    variant="outline"
                    onClick={() =>
                      handleStatusChange(selectedApplication.id, "rejected")
                    }
                    disabled={updateStatusMutation.isPending}
                    className="text-destructive border-destructive/30 hover:bg-destructive/10"
                    data-testid="button-reject"
                  >
                    <XCircle className="w-4 h-4 mr-2" />
                    Reject
                  </Button>
                  <Button
                    onClick={() =>
                      handleStatusChange(selectedApplication.id, "approved")
                    }
                    disabled={updateStatusMutation.isPending}
                    className="bg-success hover:bg-success/90"
                    data-testid="button-approve"
                  >
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Approve
                  </Button>
                </DialogFooter>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
