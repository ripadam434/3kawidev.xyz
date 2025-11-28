import type { Express, Request } from "express";
import { createServer, type Server } from "http";
import passport from "passport";
import { storage } from "./storage";
import { setupAuth, requireAuth, requireAdmin } from "./auth";
import { insertApplicationSchema, type User } from "@shared/schema";
import { z } from "zod";

function getUser(req: Request): User {
  return req.user as User;
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  setupAuth(app);

  app.get("/api/auth/discord", (req, res, next) => {
    const protocol = req.headers["x-forwarded-proto"] || req.protocol;
    const host = req.headers["x-forwarded-host"] || req.get("host");
    const callbackURL = `${protocol}://${host}/api/auth/discord/callback`;

    passport.authenticate("discord", {
      callbackURL,
      scope: ["identify", "email"],
    } as any)(req, res, next);
  });

  app.get(
    "/api/auth/discord/callback",
    (req, res, next) => {
      const protocol = req.headers["x-forwarded-proto"] || req.protocol;
      const host = req.headers["x-forwarded-host"] || req.get("host");
      const callbackURL = `${protocol}://${host}/api/auth/discord/callback`;

      passport.authenticate("discord", {
        callbackURL,
        failureRedirect: "/?error=auth_failed",
        successRedirect: "/",
      } as any)(req, res, next);
    }
  );

  app.get("/api/auth/logout", (req, res) => {
    req.logout((err) => {
      if (err) {
        return res.status(500).json({ message: "Logout failed" });
      }
      res.redirect("/");
    });
  });

  app.get("/api/auth/user", (req, res) => {
    if (req.isAuthenticated() && req.user) {
      const user = getUser(req);
      res.json({ 
        id: user.id, 
        username: user.username, 
        avatar: user.avatar, 
        discriminator: user.discriminator, 
        isAdmin: user.isAdmin 
      });
    } else {
      res.json(null);
    }
  });

  app.post("/api/applications", requireAuth, async (req, res) => {
    try {
      const user = getUser(req);
      const existingApp = await storage.getApplicationByUserId(user.id);
      if (existingApp && existingApp.status === "pending") {
        return res.status(400).json({ 
          message: "You already have a pending application" 
        });
      }

      const validatedData = insertApplicationSchema.parse({
        ...req.body,
        userId: user.id,
      });

      const application = await storage.createApplication(validatedData);
      res.status(201).json(application);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Validation error", 
          errors: error.errors 
        });
      }
      console.error("Error creating application:", error);
      res.status(500).json({ message: "Failed to create application" });
    }
  });

  app.get("/api/applications/me", requireAuth, async (req, res) => {
    try {
      const user = getUser(req);
      const application = await storage.getApplicationByUserId(user.id);
      res.json(application || null);
    } catch (error) {
      console.error("Error fetching user application:", error);
      res.status(500).json({ message: "Failed to fetch application" });
    }
  });

  app.get("/api/admin/applications", requireAdmin, async (req, res) => {
    try {
      const applications = await storage.getAllApplications();
      res.json(applications);
    } catch (error) {
      console.error("Error fetching applications:", error);
      res.status(500).json({ message: "Failed to fetch applications" });
    }
  });

  app.patch("/api/admin/applications/:id", requireAdmin, async (req, res) => {
    try {
      const user = getUser(req);
      const { id } = req.params;
      const { status } = req.body;

      if (!["approved", "rejected"].includes(status)) {
        return res.status(400).json({ message: "Invalid status" });
      }

      const application = await storage.updateApplicationStatus(
        id,
        status,
        user.id
      );

      if (!application) {
        return res.status(404).json({ message: "Application not found" });
      }

      res.json(application);
    } catch (error) {
      console.error("Error updating application:", error);
      res.status(500).json({ message: "Failed to update application" });
    }
  });

  return httpServer;
}
