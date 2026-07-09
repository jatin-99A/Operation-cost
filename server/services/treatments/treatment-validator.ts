import { z } from "zod";

export const treatmentSchema = z.object({
    name: z
        .string({
            message: "Treatment name must be a valid string.",
        })
        .trim()
        .nonempty({
            message: "Treatment name is required.",
        })
        .min(2, {
            message: "Treatment name must be at least 2 characters long.",
        })
        .max(200, {
            message: "Treatment name cannot exceed 200 characters.",
        })
        .describe("Treatment name."),

    slug: z
        .string({
            message: "Slug must be a valid string.",
        })
        .trim()
        .nonempty({
            message: "Slug is required.",
        })
        .regex(/^[a-z0-9-]+$/, {
            message: "Slug can only contain lowercase letters, numbers and hyphens.",
        })
        .max(200, {
            message: "Slug cannot exceed 200 characters.",
        })
        .describe("SEO friendly slug."),

    shortDescription: z
        .string({
            message: "Short description must be a valid string.",
        })
        .trim()
        .max(500, {
            message: "Short description cannot exceed 500 characters.",
        })
        .optional()
        .or(z.literal(""))
        .describe("Short description of the treatment."),

    fullDescription: z
        .string({
            message: "Full description must be a valid string.",
        })
        .trim()
        .optional()
        .or(z.literal(""))
        .describe("Detailed description of the treatment."),

    duration: z
        .string({
            message: "Duration must be a valid string.",
        })
        .trim()
        .max(100, {
            message: "Duration cannot exceed 100 characters.",
        })
        .optional()
        .or(z.literal(""))
        .describe("Estimated treatment duration."),

    successRate: z
        .number({
            message: "Success rate must be a valid number.",
        })
        .int({
            message: "Success rate must be a whole number.",
        })
        .min(0, {
            message: "Success rate cannot be less than 0.",
        })
        .max(100, {
            message: "Success rate cannot exceed 100.",
        })
        .optional()
        .describe("Treatment success rate percentage."),

    specializationId: z
        .uuid({
            message: "Please select a valid specialization.",
        })
        .describe("Specialization ID."),

    recoveryTime: z
        .string({
            message: "Recovery time must be a valid string.",
        })
        .trim()
        .max(100, {
            message: "Recovery time cannot exceed 100 characters.",
        })
        .optional()
        .or(z.literal(""))
        .describe("Expected recovery time."),

    heroImage: z
        .url({
            message: "Please provide a valid image URL.",
        })
        .optional()
        .or(z.literal(""))
        .describe("Treatment hero image URL."),

    whenNeeded: z
        .array(
            z.string().trim().min(1, {
                message: "Value cannot be empty.",
            })
        )
        .optional()
        .describe("Situations when this treatment is recommended."),

    procedureSteps: z
        .array(
            z.string().trim().min(1, {
                message: "Procedure step cannot be empty.",
            })
        )
        .optional()
        .describe("Treatment procedure steps."),

    benefits: z
        .array(
            z.string().trim().min(1, {
                message: "Benefit cannot be empty.",
            })
        )
        .optional()
        .describe("Benefits of the treatment."),

    faq: z
        .array(
            z.object({
                question: z.string().trim().min(1, {
                    message: "Question is required.",
                }),
                answer: z.string().trim().min(1, {
                    message: "Answer is required.",
                }),
            })
        )
        .optional()
        .describe("Frequently asked questions."),

    isActive: z
        .boolean({
            message: "Active status must be true or false.",
        })
        .optional()
        .describe("Whether the treatment is active."),
});

export type TreatmentInput = z.infer<typeof treatmentSchema>;