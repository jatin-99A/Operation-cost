"use server";

import { actionWrapper } from "@/lib/action/action-wrapper";

import { SpecializationService } from "@/server/services/specializations/specialization-service";
import { SpecializationInput } from "@/server/services/specializations/specialization-validator";

// Create a new specialization
export async function createSpecialization(
    data: SpecializationInput
) {
    return actionWrapper(async () => {
        return await SpecializationService.create(data);
    });
}

// Retrieve all specializations
export async function getAllSpecializations() {
    return actionWrapper(async () => {
        return await SpecializationService.getAll();
    });
}

// Retrieve a specialization by ID
export async function getSpecializationById(id: string) {
    return actionWrapper(async () => {
        return await SpecializationService.getById(id);
    });
}

// Update an existing specialization
export async function updateSpecialization(
    id: string,
    data: Partial<SpecializationInput>
) {
    return actionWrapper(async () => {
        return await SpecializationService.update(id, data);
    });
}

// Delete a specialization by ID
export async function deleteSpecialization(id: string) {
    return actionWrapper(async () => {
        return await SpecializationService.delete(id);
    });
}