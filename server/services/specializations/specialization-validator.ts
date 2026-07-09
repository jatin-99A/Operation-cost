import { z } from "zod";

export const specializationSchema = z.object({
  name: z
    .string({
      message: "Specialization name must be a valid string.",
    })
    .trim()
    .nonempty({
      message: "Specialization name is required.",
    })
    .min(2, {
      message: "Specialization name must be at least 2 characters long.",
    })
    .max(150, {
      message: "Specialization name cannot exceed 150 characters.",
    })
    .describe("Name of the medical specialization."),

  slug: z
    .string({
      message: "Slug must be a valid string.",
    })
    .trim()
    .nonempty({
      message: "Slug is required.",
    })
    .regex(/^[a-z0-9-]+$/, {
      message:
        "Slug can only contain lowercase letters, numbers, and hyphens.",
    })
    .max(150, {
      message: "Slug cannot exceed 150 characters.",
    })
    .describe("SEO-friendly unique slug."),

  description: z
    .string({
      message: "Description must be a valid string.",
    })
    .trim()
    .max(2000, {
      message: "Description cannot exceed 2000 characters.",
    })
    .optional()
    .or(z.literal(""))
    .describe("Description of the specialization."),

  isActive: z
    .boolean({
      message: "Active status must be true or false.",
    })
    .optional()
    .describe("Whether the specialization is active."),
});

export type SpecializationInput = z.infer<typeof specializationSchema>;