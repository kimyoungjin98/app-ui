import { fireEvent, render, screen } from "@testing-library/react";
import { vi } from "vitest";
import { ThemeProvider } from "../../theme/theme-provider";
import { ActionMenu } from "./action-menu";

function setup(mode: "dropdown" | "sheet") {
  const onDuplicate = vi.fn();
  const onDelete = vi.fn();
  render(
    <ThemeProvider>
      <ActionMenu
        mode={mode}
        trigger={<button type="button">더보기</button>}
        items={[
          { label: "복제하기", onSelect: onDuplicate },
          { label: "삭제하기", onSelect: onDelete, tone: "danger" },
        ]}
      />
    </ThemeProvider>,
  );
  return { onDuplicate, onDelete };
}

test("the dropdown lists the actions and runs the chosen one", async () => {
  const { onDelete } = setup("dropdown");
  const trigger = screen.getByRole("button", { name: "더보기" });
  fireEvent.pointerDown(trigger, {
    button: 0,
    ctrlKey: false,
    pointerType: "mouse",
  });
  const remove = await screen.findByRole("menuitem", { name: "삭제하기" });
  expect(screen.getByRole("menu")).toHaveClass("ds-action-menu", "ds-glass");
  expect(remove).toHaveClass("ds-action-menu__item--danger");
  fireEvent.click(remove);
  expect(onDelete).toHaveBeenCalledOnce();
});

test("the action sheet closes before running the chosen action and has a cancel button", async () => {
  const { onDuplicate } = setup("sheet");
  fireEvent.click(screen.getByRole("button", { name: "더보기" }));
  const sheet = await screen.findByRole("dialog", { name: "더보기" });
  expect(screen.getByRole("button", { name: "취소" })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "복제하기" }));
  expect(onDuplicate).toHaveBeenCalledOnce();
  expect(sheet).toHaveAttribute("data-state", "closed");
});
