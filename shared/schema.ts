import { pgTable, text, serial, boolean, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const registrations = pgTable("registrations", {
  id: serial("id").primaryKey(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  company: text("company").notNull(),
  role: text("role").notNull(),
  industry: text("industry").notNull(),
  interests: json("interests").$type<string[]>(),
  privacyAccepted: boolean("privacy_accepted").notNull().default(false),
  marketingConsent: boolean("marketing_consent").notNull().default(false),
});

export const insertRegistrationSchema = createInsertSchema(registrations).omit({
  id: true,
});

export type InsertRegistration = z.infer<typeof insertRegistrationSchema>;
export type Registration = typeof registrations.$inferSelect;
