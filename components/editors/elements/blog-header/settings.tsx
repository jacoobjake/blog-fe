"use client";

import { useEditor, useNode } from "@craftjs/core";
import { useId, useState } from "react";
import { BlogHeaderSchema } from "@/lib/schemas/blog";
import { UNDO_STEP_MS } from "@/lib/editors/history";
import {
  Button,
  Checkbox,
  cn,
  Input,
  Label,
  TextArea,
  TextField,
} from "@heroui/react";
import { FIELD_CLASS } from "@/components/forms/fields/field-styles";
import {
  OUTLINE_BUTTON_CLASS,
  TEXT_BUTTON_CLASS,
} from "@/components/ui/outline-button-styles";
import TagsField from "@/components/forms/fields/tags-field";
import AuthorProfileSelect from "@/components/forms/fields/author-profile-select";
import {
  AssetManagerModal,
  useAssetManagerModal,
} from "@/components/editors/asset-manager";
import { ImagePositionPicker } from "@/components/editors/asset-manager/image-position-picker";
import type { BlogHeaderElementProps } from "./types";

type FieldName = "title" | "author_profile_id" | "tags";

export const BlogHeaderSettings = () => {
  const { actions } = useEditor();
  const {
    id,
    title,
    description,
    author_profile_id,
    is_published,
    tags,
    hero_src,
    hero_object_position,
    actions: { setProp },
  } = useNode((node) => ({
    title: node.data.props.title as string,
    description: node.data.props.description as string | undefined,
    author_profile_id: node.data.props.author_profile_id as number | undefined,
    is_published: node.data.props.is_published as boolean,
    tags: node.data.props.tags as string[],
    hero_src: node.data.props.hero_src as string | undefined,
    hero_object_position: node.data.props.hero_object_position as
      | string
      | undefined,
  }));

  const heroModal = useAssetManagerModal();
  const heroLabelId = useId();

  // The block's own values are the only copy, so undo shows up in the fields too.
  const [changedFields, setChangedFields] = useState<FieldName[]>([]);
  const issues =
    BlogHeaderSchema.safeParse({
      title,
      description,
      author_profile_id,
      is_published: is_published ?? false,
      tags: tags ?? [],
    }).error?.issues ?? [];
  const getError = (field: FieldName) =>
    changedFields.includes(field)
      ? issues.find(({ path }) => path[0] === field)?.message
      : undefined;

  const change = (field: FieldName) =>
    setChangedFields((fields) =>
      fields.includes(field) ? fields : [...fields, field],
    );

  const titleError = getError("title");
  const authorError = getError("author_profile_id");
  const tagsError = getError("tags");

  return (
    <div className="flex flex-col gap-4">
      <TextField isInvalid={!!titleError} isRequired>
        <Label>Title</Label>
        <Input
          className={FIELD_CLASS}
          value={title}
          onChange={(e) => {
            change("title");
            setProp((props: BlogHeaderElementProps) => {
              props.title = e.target.value;
            }, UNDO_STEP_MS);
          }}
        />
        {titleError && (
          <span className="text-xs text-danger">{titleError}</span>
        )}
      </TextField>

      <TextField>
        <Label>Description</Label>
        <TextArea
          className={cn(FIELD_CLASS, "py-2.5")}
          rows={3}
          value={description ?? ""}
          onChange={(e) =>
            setProp((props: BlogHeaderElementProps) => {
              props.description = e.target.value;
            }, UNDO_STEP_MS)
          }
        />
      </TextField>

      <div
        role="group"
        aria-labelledby={heroLabelId}
        className="flex flex-col gap-2"
      >
        <span id={heroLabelId} className="text-sm font-medium">
          Hero image
        </span>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="ghost"
            className={OUTLINE_BUTTON_CLASS}
            onPress={heroModal.open}
          >
            {hero_src ? "Change hero image" : "Choose hero image"}
          </Button>
          {hero_src && (
            <Button
              variant="ghost"
              className={TEXT_BUTTON_CLASS}
              onPress={() =>
                setProp((props: BlogHeaderElementProps) => {
                  props.hero_asset_uuid = undefined;
                  props.hero_src = undefined;
                })
              }
            >
              Remove
            </Button>
          )}
        </div>
        {hero_src && (
          <ImagePositionPicker
            src={hero_src}
            value={hero_object_position ?? "50% 50%"}
            onChange={(position) =>
              setProp((props: BlogHeaderElementProps) => {
                props.hero_object_position = position;
              }, UNDO_STEP_MS)
            }
          />
        )}
      </div>

      <AssetManagerModal
        isOpen={heroModal.isOpen}
        onOpenChange={heroModal.setOpen}
        onSelect={(asset) =>
          setProp((props: BlogHeaderElementProps) => {
            props.hero_asset_uuid = asset.uuid;
            props.hero_src = asset.media?.url;
            props.hero_object_position = props.hero_object_position ?? "50% 50%";
          })
        }
      />

      <AuthorProfileSelect
        value={author_profile_id ?? null}
        onChange={(profile) => {
          change("author_profile_id");
          const setAuthor = (props: BlogHeaderElementProps) => {
            props.author_profile_id = profile ? Number(profile.id) : undefined;
            props.author_name = profile?.name ?? "Anonymous";
            props.author_bio = profile?.bio ?? "";
          };

          // The field fills itself in when there is one author, so undo skips a first choice.
          if (author_profile_id) setProp(setAuthor);
          else actions.history.ignore().setProp(id, setAuthor);
        }}
        isInvalid={!!authorError}
        errorMessage={authorError}
      />

      <TagsField
        value={tags ?? []}
        onChange={(newTags) => {
          change("tags");
          setProp((props: BlogHeaderElementProps) => {
            props.tags = newTags;
          });
        }}
        isInvalid={!!tagsError}
        errorMessage={tagsError}
        placeholder="react, typescript, tutorial"
      />

      <div>
        <Checkbox
          isSelected={is_published ?? false}
          onChange={(checked) =>
            setProp((props: BlogHeaderElementProps) => {
              props.is_published = checked;
            })
          }
          className="min-h-11 items-center"
        >
          <Checkbox.Control className="border border-border-secondary">
            <Checkbox.Indicator />
          </Checkbox.Control>
          <Checkbox.Content className="text-base font-medium">
            Published
          </Checkbox.Content>
        </Checkbox>
        <p className="m-0 text-sm text-muted">
          Publishing takes effect when you choose Save or Finish. Auto-save never
          changes it.
        </p>
      </div>
    </div>
  );
};
