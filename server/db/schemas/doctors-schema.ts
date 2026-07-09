import {
    pgTable,
    uuid,
    varchar,
    integer,
    boolean,
    timestamp,
    text,
} from "drizzle-orm/pg-core";

export const doctors = pgTable("doctors", {
    id: uuid("id").defaultRandom().primaryKey(),

    name: varchar("name", { length: 150 }).notNull(),

    slug: varchar("slug", { length: 150 }).notNull().unique(),

    qualification: text("qualification").notNull(),

    experience: integer("experience").notNull(),

    profileImage: text("profile_image"),

    bio: text("bio"),

    hospital: varchar("hospital", { length: 255 }),

    languages: text("languages").array(),

    consultationFee: integer("consultation_fee"),

    availableDays: text("available_days").array(),

    availableTime: varchar("available_time", { length: 100 }),

    phone: varchar("phone", { length: 20 }),

    email: varchar("email", { length: 255 }),

    isActive: boolean("is_active").default(true).notNull(),

    createdAt: timestamp("created_at").defaultNow().notNull(),

    updatedAt: timestamp("updated_at")
        .$onUpdate(() => new Date())
        .defaultNow()
        .notNull(),
});