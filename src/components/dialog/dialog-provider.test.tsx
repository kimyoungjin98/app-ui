import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { StrictMode } from "react";
import { ThemeProvider } from "../../theme/theme-provider";
import { DialogProvider, useDialog } from "./dialog-provider";

let dialog: ReturnType<typeof useDialog>;
function Consumer() {
  dialog = useDialog();
  return null;
}
function setup() {
  return render(
    <StrictMode>
      <ThemeProvider>
        <DialogProvider>
          <Consumer />
        </DialogProvider>
      </ThemeProvider>
    </StrictMode>,
  );
}

test("confirm returns true for confirmation and false for Escape or explicit close", async () => {
  setup();
  let result!: Promise<boolean>;
  act(() => {
    result = dialog.confirm({ title: "저장할까요?", confirmText: "저장" });
  });
  expect(screen.getByRole("alertdialog")).toHaveAccessibleName("저장할까요?");
  await userEvent.click(screen.getByRole("button", { name: "저장" }));
  await expect(result).resolves.toBe(true);
  act(() => {
    result = dialog.confirm({ title: "취소할까요?" });
  });
  await userEvent.keyboard("{Escape}");
  await expect(result).resolves.toBe(false);
  act(() => {
    result = dialog.confirm({ title: "닫을까요?" });
  });
  act(() => dialog.close());
  await expect(result).resolves.toBe(false);
});

test("queues an alert and a confirmation without overlapping or resolving early", async () => {
  setup();
  let alert!: Promise<void>, confirm!: Promise<boolean>;
  act(() => {
    alert = dialog.alert({
      title: "완료",
      description: "저장했어요",
      buttonText: "알겠어요",
    });
    confirm = dialog.confirm({ title: "계속할까요?", cancelText: "그만하기" });
  });
  const settled = vi.fn();
  void confirm.then(settled);
  expect(screen.getAllByRole("alertdialog")).toHaveLength(1);
  expect(screen.getByRole("alertdialog")).toHaveAccessibleDescription(
    "저장했어요",
  );
  expect(screen.queryByText("계속할까요?")).not.toBeInTheDocument();
  await userEvent.click(screen.getByRole("button", { name: "알겠어요" }));
  await expect(alert).resolves.toBeUndefined();
  await waitFor(() =>
    expect(screen.getByRole("alertdialog")).toHaveAccessibleName("계속할까요?"),
  );
  expect(settled).not.toHaveBeenCalled();
  await userEvent.click(screen.getByRole("button", { name: "그만하기" }));
  await expect(confirm).resolves.toBe(false);
});

test("unmount resolves active and queued requests and stale callers do not hang", async () => {
  const { unmount } = setup();
  let first!: Promise<boolean>, second!: Promise<void>;
  act(() => {
    first = dialog.confirm({ title: "첫 번째" });
    second = dialog.alert({ title: "두 번째" });
  });
  unmount();
  await expect(first).resolves.toBe(false);
  await expect(second).resolves.toBeUndefined();
  await expect(dialog.confirm({ title: "해제 후" })).resolves.toBe(false);
});
