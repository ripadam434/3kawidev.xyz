import { db } from "./db";
import { users, applications, type User, type InsertUser, type Application, type InsertApplication } from "@shared/schema";
import { eq, desc } from "drizzle-orm";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByDiscordId(discordId: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User | undefined>;
  
  createApplication(application: InsertApplication): Promise<Application>;
  getApplication(id: string): Promise<Application | undefined>;
  getApplicationByUserId(userId: string): Promise<Application | undefined>;
  getApplicationsByStatus(status: string): Promise<Application[]>;
  getAllApplications(): Promise<(Application & { user: User | null })[]>;
  updateApplicationStatus(id: string, status: string, reviewedBy: string): Promise<Application | undefined>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByDiscordId(discordId: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.discordId, discordId));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = insertUser.id || randomUUID();
    const [user] = await db
      .insert(users)
      .values({ ...insertUser, id })
      .returning();
    return user;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set(updates)
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async createApplication(insertApp: InsertApplication): Promise<Application> {
    const [application] = await db
      .insert(applications)
      .values(insertApp)
      .returning();
    return application;
  }

  async getApplication(id: string): Promise<Application | undefined> {
    const [application] = await db
      .select()
      .from(applications)
      .where(eq(applications.id, id));
    return application;
  }

  async getApplicationByUserId(userId: string): Promise<Application | undefined> {
    const [application] = await db
      .select()
      .from(applications)
      .where(eq(applications.userId, userId))
      .orderBy(desc(applications.submittedAt))
      .limit(1);
    return application;
  }

  async getApplicationsByStatus(status: string): Promise<Application[]> {
    return db
      .select()
      .from(applications)
      .where(eq(applications.status, status))
      .orderBy(desc(applications.submittedAt));
  }

  async getAllApplications(): Promise<(Application & { user: User | null })[]> {
    const results = await db
      .select()
      .from(applications)
      .leftJoin(users, eq(applications.userId, users.id))
      .orderBy(desc(applications.submittedAt));
    
    return results.map((row) => ({
      ...row.applications,
      user: row.users,
    }));
  }

  async updateApplicationStatus(
    id: string,
    status: string,
    reviewedBy: string
  ): Promise<Application | undefined> {
    const [application] = await db
      .update(applications)
      .set({
        status,
        reviewedBy,
        reviewedAt: new Date(),
      })
      .where(eq(applications.id, id))
      .returning();
    return application;
  }
}

export const storage = new DatabaseStorage();
