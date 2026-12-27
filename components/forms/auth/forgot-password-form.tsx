"use client";

import { ForgotPasswordDto, ForgotPasswordSchema } from "@/lib/schemas";
import { authApi } from "@/lib/apis";
import { formatError } from "@/lib/utils/api-error";
import { Button, ErrorMessage, Form } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import AuthCard from "./auth-card";
import AuthLink from "./auth-link";
import AuthTextField from "./auth-text-field";

export default function ForgotPasswordForm() {
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const {
    control,
    handleSubmit: handleFormSubmit,
    formState,
    setError,
  } = useForm({
    defaultValues: {
      email: "",
    },
    resolver: zodResolver(ForgotPasswordSchema),
  });

  const { errors, isSubmitting } = formState;

  const handleSubmit = async (data: ForgotPasswordDto) => {
    setSuccessMessage(null);

    try {
      await authApi.forgotPassword(data);
      setSuccessMessage(
        "If an account exists for that email, a reset link has been sent.",
      );
    } catch (e) {
      const formatted = formatError(e);
      setError("root.serverError", {
        type: formatted.status.toString(),
        message: formatted.message,
      });
    }
  };

  return (
    <AuthCard
      title="Forgot password"
      description="Enter your email and we'll send you a reset link."
    >
      <Form
        className="flex flex-col gap-4.5"
        onSubmit={handleFormSubmit(handleSubmit)}
      >
        <AuthTextField
          control={control}
          name="email"
          label="Email"
          type="email"
          autoComplete="username"
        />

        {errors.root?.serverError && (
          <p>
            <ErrorMessage>{errors.root.serverError.message}</ErrorMessage>
          </p>
        )}

        {successMessage && (
          <p className="text-sm text-success">{successMessage}</p>
        )}

        <Button
          type="submit"
          className="min-h-[50px] w-full"
          isPending={isSubmitting}
        >
          Send reset link
        </Button>
      </Form>
      <AuthLink href="/admin/login">Back to login</AuthLink>
    </AuthCard>
  );
}
