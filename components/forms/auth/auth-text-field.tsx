"use client";

import { FIELD_CLASS } from "@/components/forms/fields/field-styles";
import { FieldError, Input, Label, TextField } from "@heroui/react";
import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";

type AuthTextFieldProps<T extends FieldValues, TOutput> = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<T, any, TOutput>;
  name: FieldPath<T>;
  label: string;
  type: "email" | "password";
  autoComplete: string;
};

export default function AuthTextField<T extends FieldValues, TOutput>({
  control,
  name,
  label,
  type,
  autoComplete,
}: AuthTextFieldProps<T, TOutput>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <TextField
          isInvalid={fieldState.invalid}
          type={type}
          autoComplete={autoComplete}
        >
          <Label>{label}</Label>
          <Input
            {...field}
            className={FIELD_CLASS}
          />
          <FieldError>{fieldState.error?.message}</FieldError>
        </TextField>
      )}
    />
  );
}
