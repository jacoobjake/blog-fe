"use client";

import { LoginDto, LoginSchema } from "@/lib/schemas";
import { Button, ErrorMessage, Form, cn, type FormProps } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { formatError } from "@/lib/utils/api-error";
import { useAuth } from "@/hooks/auth";
import AuthCard from "./auth-card";
import AuthLink from "./auth-link";
import AuthTextField from "./auth-text-field";

export default function LoginForm({ className, ...props }: FormProps) {
  const { login } = useAuth();
  const router = useRouter();
  const {
    control,
    handleSubmit: handleFormSubmit,
    formState,
    setError,
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(LoginSchema),
  });

  const { errors, isSubmitting } = formState;

  const handleSubmit = async (data: LoginDto) => {
    try {
      await login(data);
      router.push("/admin");
    } catch (e) {
      const formatted = formatError(e);
      setError("root.serverError", {
        type: formatted.status.toString(),
        message: formatted.message,
      });
    }
  };

  return (
    <AuthCard title="Welcome back">
      <Form
        className={cn("flex flex-col gap-4.5", className)}
        {...props}
        onSubmit={handleFormSubmit(handleSubmit)}
      >
        <AuthTextField
          control={control}
          name="email"
          label="Email"
          type="email"
          autoComplete="username"
        />
        <AuthTextField
          control={control}
          name="password"
          label="Password"
          type="password"
          autoComplete="current-password"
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
          Log in
        </Button>
      </Form>
      <AuthLink href="/admin/forgot-password">Forgot password?</AuthLink>
    </AuthCard>
  );
}
