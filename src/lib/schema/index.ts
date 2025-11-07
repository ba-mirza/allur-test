import { z } from "zod";

export const registerSchema = z.object({
  id: z.number().optional(),
  username: z.string({ message: "Username is required" }),
  phone: z
    .string({ message: "Phone number is required" })
    .min(10, { message: "Phone number must be at least 10 characters long" }),
  carBrand: z.enum(["Chevrolet", "JAC", "Jetour", "Kia"]),
  testDriveTime: z
    .string({ message: "Test drive time is required" })
    .min(1, "Test drive time is required")
    .refine((value) => {
      console.log(typeof value);
      const date = new Date(value);
      return !isNaN(date.getTime());
    }, "Invalid date format"),
});

export const fieldKeys = registerSchema.keyof().options;

export type RegisterTypeForm = z.infer<typeof registerSchema>;
