import { eq, desc } from "drizzle-orm";

import { db } from "@/server/db/drizzle";
import { treatments } from "@/server/db/schemas";

import {
    treatmentSchema,
    TreatmentInput,
} from "./treatment-validator";

export class TreatmentService {
    // Create a new treatment
    static async create(data: TreatmentInput) {
        const validatedData = treatmentSchema.parse(data);

        const [treatment] = await db
            .insert(treatments)
            .values(validatedData)
            .returning();

        return treatment;
    }

    // Retrieve all treatments
    static async getAll() {
        return await db
            .select()
            .from(treatments)
            .orderBy(desc(treatments.createdAt));
    }

    // Retrieve a treatment by ID
    static async getById(id: string) {
        const [treatment] = await db
            .select()
            .from(treatments)
            .where(eq(treatments.id, id));

        return treatment;
    }

    // Update an existing treatment
    static async update(
        id: string,
        data: Partial<TreatmentInput>
    ) {
        const validatedData = treatmentSchema
            .partial()
            .parse(data);

        const [treatment] = await db
            .update(treatments)
            .set(validatedData)
            .where(eq(treatments.id, id))
            .returning();

        return treatment;
    }

    // Delete a treatment by ID
    static async delete(id: string) {
        const [treatment] = await db
            .delete(treatments)
            .where(eq(treatments.id, id))
            .returning();

        return treatment;
    }
}