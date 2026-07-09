import { eq, desc } from "drizzle-orm";

import { db } from "@/server/db/drizzle";
import { consultations } from "@/server/db/schemas";

import {
    consultationSchema,
    ConsultationInput,
} from "./consultation-validator";

export class ConsultationService {
    // Create a new consultation
    static async create(data: ConsultationInput) {
        const validatedData = consultationSchema.parse(data);

        const [consultation] = await db
            .insert(consultations)
            .values(validatedData)
            .returning();

        return consultation;
    }

    // Retrieve all consultations
    static async getAll() {
        return await db
            .select()
            .from(consultations)
            .orderBy(desc(consultations.createdAt));
    }

    // Retrieve a consultation by ID
    static async getById(id: string) {
        const [consultation] = await db
            .select()
            .from(consultations)
            .where(eq(consultations.id, id));

        return consultation;
    }

    // Update an existing consultation
    static async update(
        id: string,
        data: Partial<ConsultationInput>
    ) {
        const validatedData = consultationSchema.partial().parse(data);

        const [consultation] = await db
            .update(consultations)
            .set(validatedData)
            .where(eq(consultations.id, id))
            .returning();

        return consultation;
    }

    // Delete a consultation by ID
    static async delete(id: string) {
        const [consultation] = await db
            .delete(consultations)
            .where(eq(consultations.id, id))
            .returning();

        return consultation;
    }
}