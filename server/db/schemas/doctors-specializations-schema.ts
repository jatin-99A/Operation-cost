import {
    pgTable,
    uuid,
    primaryKey,
    index,
} from "drizzle-orm/pg-core";

import { doctors } from "./doctors-schema";
import { specializations } from "./specializations-schema";

export const doctorSpecializations = pgTable(
    "doctor_specializations",
    {
        doctorId: uuid("doctor_id")
            .references(() => doctors.id, {
                onDelete: "cascade",
            })
            .notNull(),

        specializationId: uuid("specialization_id")
            .references(() => specializations.id, {
                onDelete: "cascade",
            })
            .notNull(),
    },
    (table) => ({
        pk: primaryKey({
            columns: [table.doctorId, table.specializationId],
        }),

        doctorIdx: index("doctor_idx").on(table.doctorId),

        specializationIdx: index("specialization_idx").on(
            table.specializationId
        ),
    })
);