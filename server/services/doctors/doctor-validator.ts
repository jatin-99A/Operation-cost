import { z } from "zod";

export const doctorSchema = z.object({
    name: z
        .string({ message: "Doctor name is required." })
        .trim()
        .min(2, { message: "Doctor name must be at least 2 characters long." })
        .max(150, { message: "Doctor name cannot exceed 150 characters." })
        .describe("Doctor's full name."),

    slug: z
        .string({ message: "Slug is required." })
        .trim()
        .min(2, { message: "Slug must be at least 2 characters long." })
        .max(150, { message: "Slug cannot exceed 150 characters." })
        .regex(/^[a-z0-9-]+$/, {
            message:
                "Slug can only contain lowercase letters, numbers, and hyphens.",
        })
        .describe("Unique SEO-friendly slug."),

    qualification: z
        .string({ message: "Qualification is required." })
        .trim()
        .min(2, { message: "Qualification is required." })
        .max(500, {
            message: "Qualification cannot exceed 500 characters.",
        })
        .describe("Doctor's qualifications."),

    experience: z
        .number({
            message: "Experience is required.",
        })
        .int({
            message: "Experience must be a whole number.",
        })
        .min(0, {
            message: "Experience cannot be negative.",
        })
        .max(60, {
            message: "Experience cannot exceed 60 years.",
        })
        .describe("Doctor's years of experience."),

    profileImage: z
        .url({
            message: "Please provide a valid image URL.",
        })
        .optional()
        .or(z.literal(""))
        .describe("Doctor's profile image URL."),

    bio: z
        .string({
            message: "Bio must be a valid string.",
        })
        .trim()
        .max(3000, {
            message: "Bio cannot exceed 3000 characters.",
        })
        .optional()
        .or(z.literal(""))
        .describe("Doctor's biography."),

    hospital: z
        .string({
            message: "Hospital must be a valid string.",
        })
        .trim()
        .max(255, {
            message: "Hospital name cannot exceed 255 characters.",
        })
        .optional()
        .or(z.literal(""))
        .describe("Hospital where the doctor practices."),

    languages: z
        .array(
            z
                .string()
                .trim()
                .min(1, {
                    message: "Language cannot be empty.",
                })
        )
        .optional()
        .describe("Languages spoken by the doctor."),

    consultationFee: z
        .number({
            message: "Consultation fee must be a valid number.",
        })
        .int({
            message: "Consultation fee must be a whole number.",
        })
        .min(0, {
            message: "Consultation fee cannot be negative.",
        })
        .optional()
        .describe("Consultation fee (optional)."),

    availableDays: z
        .array(
            z
                .string()
                .trim()
                .min(1, {
                    message: "Day cannot be empty.",
                })
        )
        .min(1, {
            message: "Please select at least one available day.",
        })
        .describe("Doctor's available consultation days."),

    availableTime: z
        .string({
            message: "Available time is required.",
        })
        .trim()
        .min(1, {
            message: "Available time is required.",
        })
        .max(100, {
            message: "Available time cannot exceed 100 characters.",
        })
        .describe("Doctor's available consultation time."),

    phone: z
        .string({
            message: "Phone number must be a valid string.",
        })
        .trim()
        .regex(/^[6-9]\d{9}$/, {
            message: "Please enter a valid 10-digit Indian mobile number.",
        })
        .optional()
        .or(z.literal(""))
        .describe("Doctor's phone number (optional)."),

    email: z
        .email({
            message: "Please enter a valid email address.",
        })
        .optional()
        .or(z.literal(""))
        .describe("Doctor's email address (optional)."),

    isActive: z
        .boolean({
            message: "Active status must be true or false.",
        })
        .optional()
        .describe("Whether the doctor is active."),
});

export type DoctorInput = z.infer<typeof doctorSchema>;