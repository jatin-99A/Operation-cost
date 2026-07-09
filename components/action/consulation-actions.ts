"use server";

import { actionWrapper } from "@/lib/action/action-wrapper";

import { ConsultationService } from "@/server/services/consultations/consultation-service";
import { ConsultationInput } from "@/server/services/consultations/consultation-validator";

// Create a new consultation
export async function createConsultation(
    data: ConsultationInput
) {
    return actionWrapper(async () => {
        return await ConsultationService.create(data);
    });
}

// Retrieve all consultations
export async function getAllConsultations() {
    return actionWrapper(async () => {
        return await ConsultationService.getAll();
    });
}

// Retrieve a consultation by ID
export async function getConsultationById(id: string) {
    return actionWrapper(async () => {
        return await ConsultationService.getById(id);
    });
}

// Update an existing consultation
export async function updateConsultation(
    id: string,
    data: Partial<ConsultationInput>
) {
    return actionWrapper(async () => {
        return await ConsultationService.update(id, data);
    });
}

// Delete a consultation by ID
export async function deleteConsultation(id: string) {
    return actionWrapper(async () => {
        return await ConsultationService.delete(id);
    });
}