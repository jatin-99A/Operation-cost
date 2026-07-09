"use server";

import { actionWrapper } from "@/lib/action/action-wrapper";

import {
    DoctorService,
    CreateDoctorInput,
    UpdateDoctorInput,
} from "@/server/services/doctors/doctor-service";

// Create a new doctor
export async function createDoctor(data: CreateDoctorInput) {
    return actionWrapper(async () => {
        return await DoctorService.create(data);
    });
}

// Retrieve all doctors
export async function getAllDoctors() {
    return actionWrapper(async () => {
        return await DoctorService.getAll();
    });
}

// Retrieve a doctor by ID
export async function getDoctorById(id: string) {
    return actionWrapper(async () => {
        return await DoctorService.getById(id);
    });
}

// Update an existing doctor
export async function updateDoctor(
    id: string,
    data: UpdateDoctorInput
) {
    return actionWrapper(async () => {
        return await DoctorService.update(id, data);
    });
}

// Delete a doctor by ID
export async function deleteDoctor(id: string) {
    return actionWrapper(async () => {
        return await DoctorService.delete(id);
    });
}