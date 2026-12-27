"use client";

import { ChangePasswordDto, ChangePasswordSchema } from "@/lib/schemas";
import { authApi } from "@/lib/apis";
import { formatError } from "@/lib/utils/api-error";
import { Button, ErrorMessage, Form } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import AuthTextField from "./auth-text-field";

export default function ChangePasswordForm() {
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const {
    control,
    handleSubmit: handleFormSubmit,
    formState,
    setError,
    reset,
  } = useForm({
    defaultValues: {
      current_password: "",
      password: "",
      password_confirmation: "",
    },
    resolver: zodResolver(ChangePasswordSchema),
  });

  const { errors, isSubmitting } = formState;

  const handleSubmit = async (data: ChangePasswordDto) => {
    setSuccessMessage(null);

    try {
      await authApi.updatePassword(data);
      reset();
      setSuccessMessage("Password updated successfully.");
    } catch (e) {
      const formatted = formatError(e);
      setError("root.serverError", {
        type: formatted.status.toString(),
        message: formatted.message,
      });
    }
  };

  return (
    <Form
      className="flex flex-col gap-5"
      onSubmit={handleFormSubmit(handleSubmit)}
    >
      <AuthTextField
        control={control}
        name="current_password"
        label="Current password"
        type="password"
        autoComplete="current-password"
      />
      <AuthTextField
        control={control}
        name="password"
        label="New password"
        type="password"
        autoComplete="new-password"
      />
      <AuthTextField
        control={control}
        name="password_confirmation"
        label="Confirm new password"
        type="password"
        autoComplete="new-password"
      />

      {errors.root?.serverError && (
        <p>
          <ErrorMessage>{errors.root.serverError.message}</ErrorMessage>
        </p>
      )}

      {successMessage && (
        <p className="text-success text-sm">{successMessage}</p>
      )}

      <Button
        type="submit"
        isPending={isSubmitting}
        className="h-[50px] w-full px-6 text-[15px] font-semibold md:h-[50px] lg:w-auto lg:self-start"
      >
        Change password
      </Button>
    </Form>
  );
}
