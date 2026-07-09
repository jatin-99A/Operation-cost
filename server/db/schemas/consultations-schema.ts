import {
    pgEnum,
    pgTable,
    uuid,
    varchar,
    text,
    timestamp,
    index,
} from "drizzle-orm/pg-core";

import { doctors } from "./doctors-schema";
import { treatments } from "./treatments-schema";

export const consultationStatus = pgEnum(
    "consultation_status",
    [
        "pending",
        "confirmed",
        "completed",
        "cancelled",
    ]
);

export const consultations = pgTable(
    "consultations",
    {
        id: uuid("id").defaultRandom().primaryKey(),

        name: varchar("name", { length: 150 }).notNull(),

        phone: varchar("phone", { length: 20 }).notNull(),

        email: varchar("email", { length: 255 }),

        treatmentId: uuid("treatment_id").references(
            () => treatments.id,
            {
                onDelete: "set null",
            }
        ),

        doctorId: uuid("doctor_id").references(
            () => doctors.id,
            {
                onDelete: "set null",
            }
        ),

        message: text("message"),

        status: consultationStatus("status")
            .default("pending")
            .notNull(),

        createdAt: timestamp("created_at")
            .defaultNow()
            .notNull(),

        updatedAt: timestamp("updated_at")
            .$onUpdate(() => new Date())
            .defaultNow()
            .notNull(),
    },
    (table) => ({
        statusIdx: index("consultation_status_idx").on(
            table.status
        ),

        createdAtIdx: index("consultation_created_at_idx").on(
            table.createdAt
        ),

        doctorIdx: index("consultation_doctor_idx").on(
            table.doctorId
        ),
    })
);