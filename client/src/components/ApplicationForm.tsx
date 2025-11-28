import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Send, CheckCircle2, Clock, XCircle, AlertCircle, Loader2 } from "lucide-react";

const positions = [
  { value: "developer", label: "Game Developer" },
  { value: "artist", label: "Artist / Designer" },
  { value: "audio", label: "Audio / Sound Designer" },
  { value: "writer", label: "Writer / Narrative Designer" },
  { value: "community", label: "Community Manager" },
  { value: "qa", label: "QA Tester" },
  { value: "other", label: "Other" },
];

const experienceLevels = [
  { value: "beginner", label: "Beginner (0-1 years)" },
  { value: "intermediate", label: "Intermediate (1-3 years)" },
  { value: "experienced", label: "Experienced (3-5 years)" },
  { value: "expert", label: "Expert (5+ years)" },
];

interface Application {
  id: string;
  status: string;
  position: string;
  experience: string;
  submittedAt: string;
}

export function ApplicationForm() {
  const { toast } = useToast();
  const { user, isAuthenticated } = useAuth();
  const [formData, setFormData] = useState({
    position: "",
    experience: "",
    portfolio: "",
    about: "",
    whyJoin: "",
    availability: "",
    agreeToTerms: false,
  });

  const { data: existingApplication, isLoading: isLoadingApplication } = useQuery<Application | null>({
    queryKey: ["/api/applications/me"],
    enabled: isAuthenticated,
  });

  const submitMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const response = await apiRequest("POST", "/api/applications", {
        position: data.position,
        experience: data.experience,
        portfolio: data.portfolio || null,
        about: data.about,
        whyJoin: data.whyJoin,
        availability: data.availability,
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/applications/me"] });
      toast({
        title: "Application Submitted!",
        description: "We'll review your application and get back to you soon.",
      });
      setFormData({
        position: "",
        experience: "",
        portfolio: "",
        about: "",
        whyJoin: "",
        availability: "",
        agreeToTerms: false,
      });
    },
    onError: (error: any) => {
      toast({
        title: "Submission Failed",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.agreeToTerms) {
      toast({
        title: "Terms Required",
        description: "Please agree to the terms and conditions.",
        variant: "destructive",
      });
      return;
    }

    submitMutation.mutate(formData);
  };

  if (!isAuthenticated) {
    return (
      <Card className="text-center">
        <CardContent className="p-8">
          <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
            Authentication Required
          </h3>
          <p className="text-muted-foreground">
            Please sign in with Discord to apply for a team position.
          </p>
        </CardContent>
      </Card>
    );
  }

  if (isLoadingApplication) {
    return (
      <Card className="text-center">
        <CardContent className="p-8">
          <Loader2 className="w-8 h-8 text-primary mx-auto mb-4 animate-spin" />
          <p className="text-muted-foreground">Loading your application status...</p>
        </CardContent>
      </Card>
    );
  }

  if (existingApplication) {
    const statusConfig = {
      pending: {
        icon: <Clock className="w-12 h-12 text-accent" />,
        title: "Application Pending",
        description: "Your application is being reviewed. We'll notify you via Discord once a decision is made.",
        color: "border-accent/20 bg-accent/5",
      },
      approved: {
        icon: <CheckCircle2 className="w-12 h-12 text-success" />,
        title: "Application Approved!",
        description: "Congratulations! Check your Discord for next steps.",
        color: "border-success/20 bg-success/5",
      },
      rejected: {
        icon: <XCircle className="w-12 h-12 text-destructive" />,
        title: "Application Not Accepted",
        description: "Thank you for your interest. You can reapply after 30 days.",
        color: "border-destructive/20 bg-destructive/5",
      },
    };

    const config = statusConfig[existingApplication.status as keyof typeof statusConfig] || statusConfig.pending;

    return (
      <Card className={config.color}>
        <CardContent className="p-8 text-center">
          <div className="mx-auto mb-4">{config.icon}</div>
          <h3 className="font-heading font-semibold text-xl text-foreground mb-2">
            {config.title}
          </h3>
          <p className="text-muted-foreground max-w-md mx-auto mb-4">
            {config.description}
          </p>
          <p className="text-sm text-muted-foreground">
            Applied for: <span className="text-foreground">{existingApplication.position}</span>
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="p-6">
        <div className="mb-6 p-4 rounded-lg bg-primary/5 border border-primary/20">
          <p className="text-sm text-muted-foreground">
            Applying as <span className="text-foreground font-medium">{user?.username}</span>. 
            Your Discord account will be linked to this application.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="position">Position Applying For</Label>
              <Select
                value={formData.position}
                onValueChange={(value) =>
                  setFormData({ ...formData, position: value })
                }
              >
                <SelectTrigger data-testid="select-position">
                  <SelectValue placeholder="Select position..." />
                </SelectTrigger>
                <SelectContent>
                  {positions.map((pos) => (
                    <SelectItem key={pos.value} value={pos.value}>
                      {pos.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="experience">Experience Level</Label>
              <Select
                value={formData.experience}
                onValueChange={(value) =>
                  setFormData({ ...formData, experience: value })
                }
              >
                <SelectTrigger data-testid="select-experience">
                  <SelectValue placeholder="Select experience..." />
                </SelectTrigger>
                <SelectContent>
                  {experienceLevels.map((level) => (
                    <SelectItem key={level.value} value={level.value}>
                      {level.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="portfolio">Portfolio / GitHub URL</Label>
            <Input
              id="portfolio"
              type="url"
              placeholder="https://your-portfolio.com"
              value={formData.portfolio}
              onChange={(e) =>
                setFormData({ ...formData, portfolio: e.target.value })
              }
              data-testid="input-portfolio"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="about">Tell Us About Yourself</Label>
            <Textarea
              id="about"
              placeholder="Share your background, skills, and what makes you passionate about game development..."
              rows={4}
              value={formData.about}
              onChange={(e) =>
                setFormData({ ...formData, about: e.target.value })
              }
              required
              data-testid="input-about"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="whyJoin">Why Do You Want to Join?</Label>
            <Textarea
              id="whyJoin"
              placeholder="What excites you about our team and projects? How do you see yourself contributing?"
              rows={4}
              value={formData.whyJoin}
              onChange={(e) =>
                setFormData({ ...formData, whyJoin: e.target.value })
              }
              required
              data-testid="input-why-join"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="availability">Weekly Availability (hours)</Label>
            <Input
              id="availability"
              placeholder="e.g., 10-15 hours per week"
              value={formData.availability}
              onChange={(e) =>
                setFormData({ ...formData, availability: e.target.value })
              }
              required
              data-testid="input-availability"
            />
          </div>

          <div className="flex items-start gap-3">
            <Checkbox
              id="terms"
              checked={formData.agreeToTerms}
              onCheckedChange={(checked) =>
                setFormData({ ...formData, agreeToTerms: checked as boolean })
              }
              data-testid="checkbox-terms"
            />
            <Label htmlFor="terms" className="text-sm text-muted-foreground leading-relaxed">
              I agree to the team guidelines and understand that my Discord account
              will be used for communication.
            </Label>
          </div>

          <Button
            type="submit"
            className="w-full gap-2"
            disabled={submitMutation.isPending || !formData.position || !formData.experience}
            data-testid="button-submit-application"
          >
            {submitMutation.isPending ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Submit Application
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
