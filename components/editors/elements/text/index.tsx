import { useEditor, useNode } from "@craftjs/core";
import { useState } from "react";
import ContentEditable from "react-contenteditable";
import DOMPurify from "dompurify";
import { TextElementSettings } from "./settings";
import { chosenColor } from "../theme-color";
import type { TextElementProps } from "./types";

export type { TextElementProps } from "./types";

export const TextElement = ({
  text,
  fontSize = 12,
  color,
}: TextElementProps) => {
  const {
    actions: { setProp },
    connectors: { connect, drag },
    selected,
    dragged,
  } = useNode((state) => ({
    selected: state.events.selected,
    dragged: state.events.dragged,
  }));
  const { enabled } = useEditor((state) => ({
    enabled: state.options.enabled,
  }));

  const [editable, setEditable] = useState(false);
  const [lastEvents, setLastEvents] = useState({ selected, enabled, dragged });

  // Same rules as before, applied while rendering when the editor events change
  // (React's "adjusting state when a prop changes" pattern) instead of in an effect.
  if (
    lastEvents.selected !== selected ||
    lastEvents.enabled !== enabled ||
    lastEvents.dragged !== dragged
  ) {
    setLastEvents({ selected, enabled, dragged });
    if (!selected) setEditable(false);
    else if (enabled && !dragged) setEditable(true);
  }

  // Sanitize HTML to allow only safe formatting tags
  const sanitizeHtml = (html: string) => {
    return DOMPurify.sanitize(html, {
      ALLOWED_TAGS: ["b", "i", "em", "strong", "u", "s", "sup", "sub", "br"],
      ALLOWED_ATTR: [],
      KEEP_CONTENT: true,
    });
  };

  return (
    <div
      ref={(ref) => {
        if (ref) {
          connect(drag(ref));
        }
      }}
    >
      <ContentEditable
        disabled={!editable}
        html={text}
        onChange={(e) =>
          setProp((props: TextElementProps) => {
            props.text = sanitizeHtml(e.target.value);
          })
        }
        tagName="p"
        style={{ fontSize: `${fontSize}px`, color: chosenColor(color) }}
      />
    </div>
  );
};

TextElement.craft = {
  displayName: "TextElement",
  props: {
    text: "Text Element",
    fontSize: 12,
    // No colour: the text follows the theme until one is picked.
  },
  related: {
    settings: TextElementSettings,
  },
};
