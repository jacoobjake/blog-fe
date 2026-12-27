"use client";

import { ResetPasswordDto, ResetPasswordSchema } from "@/lib/schemas";
import { authApi } from "@/lib/apis";
import { formatError } from "@/lib/utils/api-error";
import { Button, ErrorMessage, Form } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import AuthCard from "./auth-card";
import AuthLink from "./auth-link";
import AuthTextField from "./auth-text-field";

type ResetPasswordFormProps = {
  email: string;
  token: string;
};

export default function ResetPasswordForm({ email, token }: ResetPasswordFormProps) {
  const router = useRouter();
  const {
    control,
    handleSubmit: handleFormSubmit,
    formState,
    setError,
  } = useForm({
    defaultValues: {
      email,
      token,
      password: "",
      password_confirmation: "",
    },
    resolver: zodResolver(ResetPasswordSchema),
  });

  const { errors, isSubmitting } = formState;

  const handleSubmit = async (data: ResetPasswordDto) => {
    try {
      await authApi.resetPassword(data);
      router.push("/admin/login");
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
      title="Reset password"
      description={
        <>
          Choose a new password for <strong>{email}</strong>.
        </>
      }
    >
      <Form
        className="flex flex-col gap-4.5"
        onSubmit={handleFormSubmit(handleSubmit)}
      >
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

        <Button
          type="submit"
          className="min-h-[50px] w-full"
          isPending={isSubmitting}
        >
          Reset password
        </Button>
      </Form>
      <AuthLink href="/admin/login">Back to login</AuthLink>
    </AuthCard>
  );
}
