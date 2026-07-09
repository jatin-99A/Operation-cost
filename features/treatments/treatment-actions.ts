"use server";

import { actionWrapper } from "@/lib/action/action-wrapper";

import { TreatmentService } from "@/server/services/treatments/treatment-service";
import { TreatmentInput } from "@/server/services/treatments/treatment-validator";

// Create a new treatment
export async function createTreatment(
    data: TreatmentInput
) {
    return actionWrapper(async () => {
        return await TreatmentService.create(data);
    });
}

// Retrieve all treatments
export async function getAllTreatments() {
    return actionWrapper(async () => {
        return await TreatmentService.getAll();
    });
}

// Retrieve a treatment by ID
export async function getTreatmentById(id: string) {
    return actionWrapper(async () => {
        return await TreatmentService.getById(id);
    });
}

// Update an existing treatment
export async function updateTreatment(
    id: string,
    data: Partial<TreatmentInput>
) {
    return actionWrapper(async () => {
        return await TreatmentService.update(id, data);
    });
}

// Delete a treatment by ID
export async function deleteTreatment(id: string) {
    return actionWrapper(async () => {
        return await TreatmentService.delete(id);
    });
}