import { eq, desc } from "drizzle-orm";

import { db } from "@/server/db/drizzle";
import {
    doctors,
    specializations,
    doctorSpecializations,
} from "@/server/db/schemas";

import {
    doctorSchema,
    DoctorInput,
} from "./doctor-validator";

export type CreateDoctorInput = DoctorInput & {
    specializationIds: string[];
};

export type UpdateDoctorInput = Partial<DoctorInput> & {
    specializationIds?: string[];
};

export class DoctorService {
    // Create a new doctor with specializations
    static async create(data: CreateDoctorInput) {
        const { specializationIds, ...doctorData } = data;

        const validatedData = doctorSchema.parse(doctorData);

        return await db.transaction(async (tx) => {
            const [doctor] = await tx
                .insert(doctors)
                .values(validatedData)
                .returning();

            if (specializationIds.length > 0) {
                await tx.insert(doctorSpecializations).values(
                    specializationIds.map((specializationId) => ({
                        doctorId: doctor.id,
                        specializationId,
                    }))
                );
            }

            return doctor;
        });
    }

    // Retrieve all doctors with their specializations
    static async getAll() {
        const rows = await db
            .select({
                doctor: doctors,
                specialization: specializations,
            })
            .from(doctors)
            .leftJoin(
                doctorSpecializations,
                eq(doctors.id, doctorSpecializations.doctorId)
            )
            .leftJoin(
                specializations,
                eq(
                    doctorSpecializations.specializationId,
                    specializations.id
                )
            )
            .orderBy(desc(doctors.createdAt));

        const map = new Map<string, any>();

        for (const row of rows) {
            const doctor = row.doctor;

            if (!map.has(doctor.id)) {
                map.set(doctor.id, {
                    ...doctor,
                    specializations: [],
                });
            }

            if (row.specialization) {
                map.get(doctor.id).specializations.push(
                    row.specialization
                );
            }
        }

        return Array.from(map.values());
    }

    // Retrieve a doctor by ID with specializations
    static async getById(id: string) {
        const rows = await db
            .select({
                doctor: doctors,
                specialization: specializations,
            })
            .from(doctors)
            .leftJoin(
                doctorSpecializations,
                eq(doctors.id, doctorSpecializations.doctorId)
            )
            .leftJoin(
                specializations,
                eq(
                    doctorSpecializations.specializationId,
                    specializations.id
                )
            )
            .where(eq(doctors.id, id));

        if (rows.length === 0) return null;

        return {
            ...rows[0].doctor,
            specializations: rows
                .filter((row) => row.specialization)
                .map((row) => row.specialization),
        };
    }

    // Update doctor and its specializations
    static async update(
        id: string,
        data: UpdateDoctorInput
    ) {
        const { specializationIds, ...doctorData } = data;

        const validatedData = doctorSchema
            .partial()
            .parse(doctorData);

        return await db.transaction(async (tx) => {
            const [doctor] = await tx
                .update(doctors)
                .set(validatedData)
                .where(eq(doctors.id, id))
                .returning();

            if (specializationIds) {
                await tx
                    .delete(doctorSpecializations)
                    .where(eq(doctorSpecializations.doctorId, id));

                if (specializationIds.length > 0) {
                    await tx.insert(doctorSpecializations).values(
                        specializationIds.map((specializationId) => ({
                            doctorId: id,
                            specializationId,
                        }))
                    );
                }
            }

            return doctor;
        });
    }

    // Delete a doctor
    static async delete(id: string) {
        return await db.transaction(async (tx) => {
            await tx
                .delete(doctorSpecializations)
                .where(eq(doctorSpecializations.doctorId, id));

            const [doctor] = await tx
                .delete(doctors)
                .where(eq(doctors.id, id))
                .returning();

            return doctor;
        });
    }
}