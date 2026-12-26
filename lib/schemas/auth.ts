import * as z from "zod";
import { tooLong, tooShort } from "./length-messages";

export const LoginSchema = z.object({
  email: z.email(),
  password: z.string().min(8, tooShort("Password")),
});

export type LoginDto = z.infer<typeof LoginSchema>;

const passwordSchema = z
  .string()
  .min(8, tooShort("Password"))
  .max(40, tooLong("Password"))
  .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
  .regex(/[a-z]/, "Password must contain at least one lowercase letter")
  .regex(/[0-9]/, "Password must contain at least one number")
  .regex(/[^A-Za-z0-9]/, "Password must contain at least one symbol");

export const ChangePasswordSchema = z
  .object({
    current_password: z.string().min(1, "Current password is required"),
    password: passwordSchema,
    password_confirmation: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.password_confirmation, {
    message: "Passwords do not match",
    path: ["password_confirmation"],
  });

export type ChangePasswordDto = z.infer<typeof ChangePasswordSchema>;

export const ForgotPasswordSchema = z.object({
  email: z.email(),
});

export type ForgotPasswordDto = z.infer<typeof ForgotPasswordSchema>;

export const ResetPasswordSchema = z
  .object({
    email: z.email(),
    token: z.string().min(1, "Reset token is required"),
    password: passwordSchema,
    password_confirmation: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.password_confirmation, {
    message: "Passwords do not match",
    path: ["password_confirmation"],
  });

export type ResetPasswordDto = z.infer<typeof ResetPasswordSchema>;
