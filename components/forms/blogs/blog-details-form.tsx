"use client";

import AuthorProfileSelect from "@/components/forms/fields/author-profile-select";
import { UpdateBlogMetadataDto, UpdateBlogMetadataSchema } from "@/lib/schemas/blog";
import { Blog } from "@/lib/types";
import { formatError } from "@/lib/utils/api-error";
import {
  ErrorMessage,
  FieldError,
  Form,
  Input,
  Label,
  TextField,
} from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { FIELD_CLASS, FORM_CARD_CLASS } from "../fields/field-styles";
import TagsField from "../fields/tags-field";

type BlogDetailsFormProps = {
  blog: Blog;
  defaultAuthorProfileId?: number;
  formId?: string;
  onSubmit: (data: UpdateBlogMetadataDto) => Promise<void>;
  readOnly?: boolean;
};

export default function BlogDetailsForm({
  blog,
  defaultAuthorProfileId,
  formId = "blog-details-form",
  onSubmit,
  readOnly = false,
}: BlogDetailsFormProps) {
  const {
    control,
    handleSubmit: handleFormSubmit,
    formState,
    setError,
  } = useForm({
    defaultValues: {
      title: blog.title,
      author_profile_id: blog.author_profile
        ? Number(blog.author_profile.id)
        : defaultAuthorProfileId,
      description: blog.description ?? "",
      tags: blog.tags.map((t) => t.name || ""),
    },
    resolver: zodResolver(UpdateBlogMetadataSchema),
  });

  const { errors, isSubmitting } = formState;

  const handleSubmit = async (data: UpdateBlogMetadataDto) => {
    try {
      await onSubmit(data);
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
      id={formId}
      className={FORM_CARD_CLASS}
      onSubmit={handleFormSubmit(handleSubmit)}
    >
      <Controller
        name="title"
        control={control}
        render={({ field, fieldState }) => (
          <TextField
            isInvalid={fieldState.invalid}
            type="text"
          >
            <Label>Title</Label>
            <Input {...field} disabled={readOnly} className={FIELD_CLASS} />
            <FieldError>{fieldState.error?.message}</FieldError>
          </TextField>
        )}
      />
      <Controller
        name="author_profile_id"
        control={control}
        render={({ field, fieldState }) => (
          <AuthorProfileSelect
            value={
              typeof field.value === "number" ? field.value : null
            }
            onChange={(profile) =>
              field.onChange(profile ? Number(profile.id) : undefined)
            }
            onBlur={field.onBlur}
            isInvalid={fieldState.invalid}
            errorMessage={fieldState.error?.message}
            isDisabled={readOnly}
          />
        )}
      />
      <Controller
        name="description"
        control={control}
        render={({ field, fieldState }) => (
          <TextField
            isInvalid={fieldState.invalid}
            type="text"
          >
            <Label>Description</Label>
            <Input
              {...field}
              value={field.value ?? ""}
              disabled={readOnly}
              className={FIELD_CLASS}
            />
            <FieldError>{fieldState.error?.message}</FieldError>
          </TextField>
        )}
      />
      <Controller
        name="tags"
        control={control}
        render={({ field, fieldState }) => (
          <TagsField
            name={field.name}
            value={field.value ?? []}
            onChange={field.onChange}
            onBlur={field.onBlur}
            isInvalid={fieldState.invalid}
            errorMessage={fieldState.error?.message}
          />
        )}
      />

      {errors.root?.serverError && (
        <p>
          <ErrorMessage>{errors.root.serverError.message}</ErrorMessage>
        </p>
      )}

      <button type="submit" className="sr-only" disabled={isSubmitting}>
        Save
      </button>
    </Form>
  );
}
