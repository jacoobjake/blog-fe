import { cn } from "@heroui/styles";
import {
  ReactNode,
  ReactElement,
  Children,
  isValidElement,
  cloneElement,
} from "react";

/**
 * PageContainer component for admin pages with support for slotted actions.
 *
 * @example
 * // Direct child slots
 * <PageContainer title="Blog Details">
 *   <BackButton href="/admin/blogs" data-slot="pre-action" />
 *   <BlogDetailsForm blog={blog} />
 * </PageContainer>
 *
 * @example
 * // Nested slots with container marker
 * <PageContainer title="Create Blog">
 *   <BlogForm data-slot-container>
 *     <BackButton data-slot="pre-action" />
 *     <Button data-slot="extra-actions" data-slot-priority={10}>Save Draft</Button>
 *     <Button data-slot="extra-actions" data-slot-priority={20}>Publish</Button>
 *   </BlogForm>
 * </PageContainer>
 *
 * @example
 * // Multiple sources with priorities
 * <PageContainer title="Edit Blog">
 *   <Toolbar data-slot-container>
 *     <Button data-slot="extra-actions" data-slot-priority={5}>Preview</Button>
 *   </Toolbar>
 *   <BlogForm data-slot-container>
 *     <Button data-slot="extra-actions" data-slot-priority={10}>Save</Button>
 *     <Button data-slot="extra-actions" data-slot-priority={15}>Publish</Button>
 *   </BlogForm>
 * </PageContainer>
 *
 * Slot Types:
 * - `data-slot="pre-action"`: Renders before the title (e.g., back buttons)
 * - `data-slot="extra-actions"`: Renders in the header's action area (e.g., save, delete buttons)
 *
 * Nested slots:
 * Mark a direct child with `data-slot-container` so its **React children** (the nodes
 * passed between its opening/closing tags) are scanned for slots. This avoids recursing
 * into every descendant. Slotted nodes must be children of that container element in the
 * React tree — placing `data-slot-container` on a DOM node inside a client component's
 * render output is not visible to slot extraction.
 *
 * @example
 * <AdminPage title="Edit Author">
 *   <BackButton data-slot="pre-action" />
 *   <AdminPageSection data-slot-container>
 *     <Button data-slot="extra-actions">Save</Button>
 *     <AuthorForm />
 *   </AdminPageSection>
 * </AdminPage>
 *
 * Attributes:
 * - `data-slot`: The slot name ("pre-action" | "extra-actions")
 * - `data-slot-container`: Mark an element as containing slotted children (for performance)
 * - `data-slot-priority`: Number to control render order (lower = first, default = 0)
 */
interface PageContainerProps {
  title: string;
  children: ReactNode;
  contentClassName?: string;
  /** On phones, keep the actions in a bar fixed to the bottom. */
  hasBottomBar?: boolean;
}

interface SlotProps {
  children?: ReactNode;
  "data-slot"?: string;
  "data-slot-container"?: boolean;
  "data-slot-priority"?: number;
}

interface SlottedElement {
  element: ReactNode;
  priority: number;
}

// Recursively extract and remove slotted elements from children
function extractSlots(children: ReactNode) {
  const slots: Record<string, SlottedElement[]> = {
    "pre-action": [],
    "extra-actions": [],
  };

  function processChild(child: ReactNode): ReactNode {
    if (!isValidElement(child)) {
      return child;
    }

    const element = child as ReactElement<SlotProps>;
    const slot = element.props?.["data-slot"];
    const isSlotContainer = element.props?.["data-slot-container"] === true;
    const priority =
      typeof element.props?.["data-slot-priority"] === "number"
        ? element.props["data-slot-priority"]
        : 0;

    // If this element has a slot, extract it
    if (slot && slots[slot] !== undefined) {
      slots[slot].push({ element, priority });
      return null; // Remove from original position
    }

    // Only recurse into children if this element is marked as a slot container
    if (element.props?.children && isSlotContainer) {
      const processedChildren = Children.map(
        element.props.children,
        processChild,
      );

      // Check if any children were extracted (would be null)
      const hasChanges = Children.toArray(processedChildren).some(
        (c, i) => c !== Children.toArray(element.props.children)[i],
      );

      // Only clone if children changed
      if (hasChanges) {
        return cloneElement(
          element,
          {},
          Children.toArray(processedChildren).filter(Boolean),
        );
      }
    }

    return element;
  }

  // Process all direct children (root level is always processed)
  const processedChildren = Children.map(children, processChild);

  // Sort slots by priority (lower priority = rendered first)
  const sortedPreActions = slots["pre-action"]
    .sort((a, b) => a.priority - b.priority)
    .map((s) => s.element);

  const sortedExtraActions = slots["extra-actions"]
    .sort((a, b) => a.priority - b.priority)
    .map((s) => s.element);

  return {
    preAction: sortedPreActions.length > 0 ? sortedPreActions : null,
    extraActions: sortedExtraActions.length > 0 ? sortedExtraActions : null,
    content: processedChildren,
  };
}

export default function PageContainer({
  title,
  children,
  contentClassName,
  hasBottomBar = false,
}: PageContainerProps) {
  const { preAction, extraActions, content } = extractSlots(children);

  return (
    <div
      className={cn(
        "flex min-h-full w-full flex-col gap-5 px-4 pb-8 pt-2.5 md:gap-7 md:px-10 md:pb-14 md:pt-9",
        hasBottomBar && "max-md:pb-32",
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3.5">
          {preAction}
          <h1 className="min-w-0 break-words font-serif text-[34px] font-bold leading-[1.12] md:text-[40px]">
            {title}
          </h1>
        </div>
        {extraActions && (
          <div
            data-bottom-bar={hasBottomBar || undefined}
            className={cn(
              "flex items-center gap-2.5",
              hasBottomBar
                ? "max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:z-20 max-md:border-t max-md:border-border max-md:bg-surface max-md:px-4 max-md:pb-[max(1.25rem,env(safe-area-inset-bottom))] max-md:pt-3"
                : "flex-wrap",
            )}
          >
            {extraActions}
          </div>
        )}
      </div>
      <div className={cn("grow", contentClassName)}>{content}</div>
    </div>
  );
}
