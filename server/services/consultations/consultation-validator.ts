import { z } from "zod";

export const consultationSchema = z.object({
  name: z
    .string({
      message: "Name must be a valid string.",
    })
    .trim()
    .nonempty({
      message: "Name is required.",
    })
    .min(2, {
      message: "Name must be at least 2 characters long.",
    })
    .max(100, {
      message: "Name cannot exceed 100 characters.",
    })
    .describe("Patient's full name."),

  phone: z
    .string({
      message: "Phone number must be a valid string.",
    })
    .trim()
    .nonempty({
      message: "Phone number is required.",
    })
    .regex(/^[6-9]\d{9}$/, {
      message: "Please enter a valid 10-digit Indian mobile number.",
    })
    .describe("Patient's contact number."),

  email: z
    .email({
      message: "Please enter a valid email address.",
    })
    .optional()
    .or(z.literal(""))
    .describe("Patient's email address (optional)."),

  treatmentId: z
    .uuid({
      message: "Invalid treatment selected.",
    })
    .optional()
    .describe("Selected treatment ID (optional)."),

  doctorId: z
    .uuid({
      message: "Invalid doctor selected.",
    })
    .optional()
    .describe("Selected doctor ID (optional)."),

  message: z
    .string({
      message: "Message must be a valid string.",
    })
    .trim()
    .nonempty({
      message: "Message cannot be empty.",
    })
    .min(10, {
      message: "Message must be at least 10 characters long.",
    })
    .max(1000, {
      message: "Message cannot exceed 1000 characters.",
    })
    .optional()
    .or(z.literal(""))
    .describe("Additional message from the patient (optional)."),
});

export type ConsultationInput = z.infer<typeof consultationSchema>;