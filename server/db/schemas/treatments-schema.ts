import {
    pgTable,
    uuid,
    varchar,
    integer,
    boolean,
    timestamp,
    text,
    jsonb,
} from "drizzle-orm/pg-core";

import { specializations } from "./specializations-schema";

export const treatments = pgTable("treatments", {
    id: uuid("id").defaultRandom().primaryKey(),

    name: varchar("name", { length: 200 }).notNull(),

    slug: varchar("slug", { length: 200 }).notNull().unique(),

    shortDescription: text("short_description"),

    fullDescription: text("full_description"),

    duration: varchar("duration", { length: 100 }),

    successRate: integer("success_rate"),

    specializationId: uuid("specialization_id")
        .references(() => specializations.id)
        .notNull(),

    recoveryTime: varchar("recovery_time", {
        length: 100,
    }),

    heroImage: text("hero_image"),

    whenNeeded: text("when_needed").array(),

    procedureSteps: text("procedure_steps").array(),

    benefits: text("benefits").array(),

    faq: jsonb("faq"),

    isActive: boolean("is_active").default(true).notNull(),

    createdAt: timestamp("created_at").defaultNow().notNull(),

    updatedAt: timestamp("updated_at")
        .$onUpdate(() => new Date())
        .defaultNow()
        .notNull(),
});