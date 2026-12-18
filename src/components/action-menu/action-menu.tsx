import * as Sheet from "@radix-ui/react-dialog";
import * as Dropdown from "@radix-ui/react-dropdown-menu";
import { useEffect, useState, type ReactElement, type ReactNode } from "react";
import { useThemePortal } from "../../theme/theme-context";
import { cn } from "../../utils/cn";

export type ActionMenuItem = {
  label: string;
  onSelect: () => void;
  /** danger: destructive action such as delete */
  tone?: "default" | "danger";
  icon?: ReactNode;
};

export type ActionMenuProps = {
  /** The button that opens the menu, usually an IconButton with an aria-label */
  trigger: ReactElement;
  items: ActionMenuItem[];
  /** Accessible name of the menu; shown as the sheet title on narrow screens */
  title?: string;
  /** auto: dropdown from 1024px wide, bottom action sheet below it */
  mode?: "auto" | "dropdown" | "sheet";
};

const DESKTOP_QUERY = "(min-width: 1024px)";

function useWideScreen() {
  const [wide, setWide] = useState(() =>
    typeof window === "undefined" || !window.matchMedia
      ? true
      : window.matchMedia(DESKTOP_QUERY).matches,
  );
  useEffect(() => {
    if (!window.matchMedia) return;
    const query = window.matchMedia(DESKTOP_QUERY);
    const update = () => setWide(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return wide;
}

/**
 * A short list of actions behind one button: a dropdown under the button on wide screens and a bottom
 * action sheet on narrow ones, where a small dropdown is hard to tap. Both float above content on glass.
 * Choosing an item closes the menu first, so the item can open a confirm dialog of its own.
 */
export function ActionMenu({
  trigger,
  items,
  title = "더보기",
  mode = "auto",
}: ActionMenuProps) {
  const wide = useWideScreen();
  const sheet = mode === "sheet" || (mode === "auto" && !wide);
  return sheet ? (
    <ActionSheet trigger={trigger} items={items} title={title} />
  ) : (
    <ActionDropdown trigger={trigger} items={items} title={title} />
  );
}

function ActionDropdown({
  trigger,
  items,
  title,
}: Required<Pick<ActionMenuProps, "trigger" | "items" | "title">>) {
  const portal = useThemePortal();
  return (
    <Dropdown.Root>
      <Dropdown.Trigger asChild>{trigger}</Dropdown.Trigger>
      {portal && (
        <Dropdown.Portal container={portal}>
          <Dropdown.Content
            aria-label={title}
            align="end"
            sideOffset={6}
            collisionPadding={12}
            className="ds-action-menu ds-glass"
          >
            {items.map((item) => (
              <Dropdown.Item
                key={item.label}
                onSelect={item.onSelect}
                className={cn(
                  "ds-action-menu__item",
                  item.tone === "danger" && "ds-action-menu__item--danger",
                )}
              >
                {item.icon}
                {item.label}
              </Dropdown.Item>
            ))}
          </Dropdown.Content>
        </Dropdown.Portal>
      )}
    </Dropdown.Root>
  );
}

function ActionSheet({
  trigger,
  items,
  title,
}: Required<Pick<ActionMenuProps, "trigger" | "items" | "title">>) {
  const portal = useThemePortal();
  const [open, setOpen] = useState(false);
  function choose(item: ActionMenuItem) {
    setOpen(false);
    item.onSelect();
  }
  return (
    <Sheet.Root open={open} onOpenChange={setOpen}>
      <Sheet.Trigger asChild>{trigger}</Sheet.Trigger>
      {portal && (
        <Sheet.Portal container={portal}>
          <Sheet.Overlay className="ds-action-sheet__overlay">
            <Sheet.Content
              className="ds-action-sheet"
              aria-describedby={undefined}
            >
              <Sheet.Title className="ds-action-sheet__title">
                {title}
              </Sheet.Title>
              <div className="ds-action-sheet__group ds-glass">
                {items.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => choose(item)}
                    className={cn(
                      "ds-action-menu__item",
                      item.tone === "danger" && "ds-action-menu__item--danger",
                    )}
                  >
                    {item.icon}
                    {item.label}
                  </button>
                ))}
              </div>
              <Sheet.Close asChild>
                <button
                  type="button"
                  className="ds-action-sheet__cancel ds-glass"
                >
                  취소
                </button>
              </Sheet.Close>
            </Sheet.Content>
          </Sheet.Overlay>
        </Sheet.Portal>
      )}
    </Sheet.Root>
  );
}
