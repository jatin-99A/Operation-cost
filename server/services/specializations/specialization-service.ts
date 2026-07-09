import { eq, desc } from "drizzle-orm";

import { db } from "@/server/db/drizzle";
import { specializations } from "@/server/db/schemas";

import {
    specializationSchema,
    SpecializationInput,
} from "./specialization-validator";

export class SpecializationService {
    // Create a new specialization
    static async create(data: SpecializationInput) {
        const validatedData = specializationSchema.parse(data);

        const [specialization] = await db
            .insert(specializations)
            .values(validatedData)
            .returning();

        return specialization;
    }

    // Retrieve all specializations
    static async getAll() {
        return await db
            .select()
            .from(specializations)
            .orderBy(desc(specializations.createdAt));
    }

    // Retrieve a specialization by ID
    static async getById(id: string) {
        const [specialization] = await db
            .select()
            .from(specializations)
            .where(eq(specializations.id, id));

        return specialization;
    }

    // Update an existing specialization
    static async update(
        id: string,
        data: Partial<SpecializationInput>
    ) {
        const validatedData = specializationSchema
            .partial()
            .parse(data);

        const [specialization] = await db
            .update(specializations)
            .set(validatedData)
            .where(eq(specializations.id, id))
            .returning();

        return specialization;
    }

    // Delete a specialization by ID
    static async delete(id: string) {
        const [specialization] = await db
            .delete(specializations)
            .where(eq(specializations.id, id))
            .returning();

        return specialization;
    }
}