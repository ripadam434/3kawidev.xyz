import passport from "passport";
import { Strategy as DiscordStrategy, Profile } from "passport-discord";
import session from "express-session";
import { storage } from "./storage";
import type { Express, RequestHandler, Request } from "express";
import type { User } from "@shared/schema";
import pgSession from "connect-pg-simple";
import { Pool } from "@neondatabase/serverless";

declare module "express-serve-static-core" {
  interface Request {
    user?: User;
  }
}

const DISCORD_CLIENT_ID = process.env.DISCORD_CLIENT_ID;
const DISCORD_CLIENT_SECRET = process.env.DISCORD_CLIENT_SECRET;
const SESSION_SECRET = process.env.SESSION_SECRET || "your-secret-key";

export function setupAuth(app: Express): void {
  const PgStore = pgSession(session);
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });

  const sessionMiddleware = session({
    store: new PgStore({
      pool,
      tableName: "session",
      createTableIfMissing: true,
    }),
    secret: SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: process.env.NODE_ENV === "production",
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
      sameSite: "lax",
    },
  });

  app.use(sessionMiddleware);
  app.use(passport.initialize());
  app.use(passport.session());

  passport.serializeUser((user: any, done) => {
    done(null, user.id);
  });

  passport.deserializeUser(async (id: string, done) => {
    try {
      const user = await storage.getUser(id);
      done(null, user || false);
    } catch (error) {
      done(error, false);
    }
  });

  if (DISCORD_CLIENT_ID && DISCORD_CLIENT_SECRET) {
    passport.use(
      new DiscordStrategy(
        {
          clientID: DISCORD_CLIENT_ID,
          clientSecret: DISCORD_CLIENT_SECRET,
          callbackURL: "/api/auth/discord/callback",
          scope: ["identify", "email"],
        },
        async (profile: Profile, done: (err: any, user?: any) => void) => {
          try {
            let user = await storage.getUserByDiscordId(profile.id);

            if (user) {
              user = await storage.updateUser(user.id, {
                username: profile.username,
                discriminator: profile.discriminator || null,
                avatar: profile.avatar || null,
                email: profile.email || null,
              });
            } else {
              user = await storage.createUser({
                id: profile.id,
                discordId: profile.id,
                username: profile.username,
                discriminator: profile.discriminator || null,
                avatar: profile.avatar || null,
                email: profile.email || null,
                isAdmin: false,
              });
            }

            done(null, user!);
          } catch (error) {
            done(error as Error, undefined);
          }
        }
      )
    );
  }
}

export const requireAuth: RequestHandler = (req, res, next) => {
  if (req.isAuthenticated() && req.user) {
    return next();
  }
  res.status(401).json({ message: "Authentication required" });
};

export const requireAdmin: RequestHandler = (req, res, next) => {
  const user = req.user as User | undefined;
  if (req.isAuthenticated() && user?.isAdmin) {
    return next();
  }
  res.status(403).json({ message: "Admin access required" });
};
