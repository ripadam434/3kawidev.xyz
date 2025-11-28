import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { SiDiscord, SiX, SiGithub, SiYoutube } from "react-icons/si";
import { Mail, Send, MessageSquare, HelpCircle, Bug, Lightbulb } from "lucide-react";

const contactReasons = [
  { value: "general", label: "General Inquiry", icon: <MessageSquare className="w-4 h-4" /> },
  { value: "support", label: "Technical Support", icon: <HelpCircle className="w-4 h-4" /> },
  { value: "bug", label: "Bug Report", icon: <Bug className="w-4 h-4" /> },
  { value: "feature", label: "Feature Request", icon: <Lightbulb className="w-4 h-4" /> },
];

const socialLinks = [
  { name: "Discord", icon: <SiDiscord className="w-5 h-5" />, color: "hover:text-[#5865F2]", url: "#" },
  { name: "X", icon: <SiX className="w-5 h-5" />, color: "hover:text-foreground", url: "#" },
  { name: "GitHub", icon: <SiGithub className="w-5 h-5" />, color: "hover:text-foreground", url: "#" },
  { name: "YouTube", icon: <SiYoutube className="w-5 h-5" />, color: "hover:text-[#FF0000]", url: "#" },
];

export function ContactSection() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    reason: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // todo: remove mock functionality - implement real form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    console.log("Contact form submitted:", formData);
    toast({
      title: "Message Sent!",
      description: "We'll get back to you as soon as possible.",
    });

    setFormData({ name: "", email: "", reason: "", message: "" });
    setIsSubmitting(false);
  };

  return (
    <div className="grid lg:grid-cols-5 gap-8">
      <div className="lg:col-span-3">
        <Card>
          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Your Name</Label>
                  <Input
                    id="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                    data-testid="input-name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                    data-testid="input-email"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="reason">Reason for Contact</Label>
                <Select
                  value={formData.reason}
                  onValueChange={(value) =>
                    setFormData({ ...formData, reason: value })
                  }
                >
                  <SelectTrigger data-testid="select-reason">
                    <SelectValue placeholder="Select a reason..." />
                  </SelectTrigger>
                  <SelectContent>
                    {contactReasons.map((reason) => (
                      <SelectItem key={reason.value} value={reason.value}>
                        <span className="flex items-center gap-2">
                          {reason.icon}
                          {reason.label}
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Your Message</Label>
                <Textarea
                  id="message"
                  placeholder="Tell us how we can help..."
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  required
                  data-testid="input-message"
                />
              </div>

              <Button
                type="submit"
                className="w-full gap-2"
                disabled={isSubmitting}
                data-testid="button-submit-contact"
              >
                {isSubmitting ? (
                  <>Sending...</>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-2 space-y-6">
        <Card>
          <CardContent className="p-6">
            <h3 className="font-heading font-semibold text-lg text-foreground mb-4">
              Quick Contact
            </h3>
            <div className="space-y-4">
              <a
                href="mailto:hello@gamedevhub.com"
                className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-email"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm font-medium text-foreground">Email Us</div>
                  <div className="text-xs text-muted-foreground">
                    hello@gamedevhub.com
                  </div>
                </div>
              </a>
              <a
                href="#"
                className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-discord-server"
              >
                <div className="w-10 h-10 rounded-lg bg-[#5865F2]/10 flex items-center justify-center">
                  <SiDiscord className="w-5 h-5 text-[#5865F2]" />
                </div>
                <div>
                  <div className="text-sm font-medium text-foreground">Join Discord</div>
                  <div className="text-xs text-muted-foreground">
                    500+ members online
                  </div>
                </div>
              </a>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <h3 className="font-heading font-semibold text-lg text-foreground mb-4">
              Follow Us
            </h3>
            <div className="flex items-center gap-2">
              {socialLinks.map((social) => (
                <Button
                  key={social.name}
                  variant="ghost"
                  size="icon"
                  className={`text-muted-foreground ${social.color}`}
                  onClick={() => console.log("Social:", social.name)}
                  data-testid={`link-social-${social.name.toLowerCase()}`}
                >
                  {social.icon}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="p-6">
            <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
              Response Time
            </h3>
            <p className="text-sm text-muted-foreground">
              We typically respond within 24-48 hours. For urgent matters, reach
              out on Discord for faster support.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
