import { z } from "zod";

export const formSchema = z.object({
  name: z
    .string()
    .min(1, "* Name is required")
    .min(6, "* Name must be at least 6 characters")
    .regex(/^[A-Za-z\s]+$/, "* Name can only contain letter and spaces"),

  email: z
    .string()
    .min(1, "* Email is required")
    .email("* Please enter a valid email address"),
  'photo-url': z.string().min(1, "* URL is required").url("* Please enter a valid URL"),

  password: z
    .string()
    .min(1, "* Password is required")
    .min(8, "* Password must be at least 8 characters")
    .regex(/[A-Z]/, "* Must contain at least one uppercase letter")
    .regex(/[a-z]/, "* Must contain at least one lowercase letter")
    .regex(/[0-9]/, "* Must contain at least one number")
    .regex(/[@$!%*?&]/, "* Must contain at least one special character"),
});
