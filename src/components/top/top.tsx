import type { ComponentPropsWithRef, ReactNode } from "react";
import { cn } from "../../utils/cn";
import { Paragraph, type ParagraphProps } from "../typhography/paragraph";
import { Button, type ButtonProps } from "../button/button";
import {
  Chevron,
  Selector,
  TextButton,
  type SelectorProps,
  type TextButtonProps,
} from "../controls/text-controls";
import { Text } from "../typhography/text";

export type TopProps = Omit<
  ComponentPropsWithRef<"div">,
  "title" | "children"
> & {
  title: ReactNode;
  upperGap?: number;
  lowerGap?: number;
  upper?: ReactNode;
  lower?: ReactNode;
  subtitleTop?: ReactNode;
  subtitleBottom?: ReactNode;
  right?: ReactNode;
  rightVerticalAlign?: "center" | "end";
};
function TopRoot({
  title,
  upperGap = 24,
  lowerGap = 24,
  upper,
  lower,
  subtitleTop,
  subtitleBottom,
  right,
  rightVerticalAlign = "center",
  className,
  style,
  ...props
}: TopProps) {
  return (
    <div
      {...props}
      className={cn("ds-top ds:px-6 ds:text-content", className)}
      style={{ paddingTop: upperGap, paddingBottom: lowerGap, ...style }}
    >
      {upper != null && <div className="ds:mb-4">{upper}</div>}
      <div className="ds:flex ds:gap-4">
        <div className="ds:min-w-0 ds:flex-1 ds:flex ds:flex-col ds:gap-2">
          {subtitleTop}
          <Text typography="t2" fontWeight="semibold">
            {title}
          </Text>
          {subtitleBottom}
        </div>
        {right != null && (
          <div
            className={cn(
              "ds:min-w-0 ds:max-w-1/2 ds:shrink-0",
              rightVerticalAlign === "end" ? "ds:self-end" : "ds:self-center",
            )}
          >
            {right}
          </div>
        )}
      </div>
      {lower != null && <div className="ds:mt-4">{lower}</div>}
    </div>
  );
}
export type TopTitleParagraphProps = Omit<ParagraphProps, "size"> & {
  size?: 22 | 28;
};
function TitleParagraph({ size = 22, ...props }: TopTitleParagraphProps) {
  return (
    <Paragraph
      role="heading"
      aria-level={1}
      typography={size === 28 ? "st2" : "t3"}
      fontWeight="bold"
      {...props}
    />
  );
}
export type TopSubtitleParagraphProps = Omit<ParagraphProps, "size"> & {
  size?: 13 | 15 | 17;
};
const subtitleTypography = { 13: "t7", 15: "t6", 17: "t5" } as const;
function SubtitleParagraph({ size = 17, ...props }: TopSubtitleParagraphProps) {
  return (
    <Paragraph
      role="heading"
      aria-level={2}
      typography={subtitleTypography[size]}
      fontWeight={size === 17 ? "medium" : "regular"}
      color="var(--ds-muted)"
      {...props}
    />
  );
}
export type TopTitleSelectorProps = SelectorProps & { size?: 22 | 28 };
function TitleSelector({ size = 22, ...props }: TopTitleSelectorProps) {
  return (
    <Selector
      typography={size === 28 ? "st2" : "t3"}
      fontWeight="bold"
      {...props}
    />
  );
}
export type TopSubtitleSelectorProps = SelectorProps & { size?: 13 | 15 | 17 };
function SubtitleSelector({ size = 17, ...props }: TopSubtitleSelectorProps) {
  return (
    <Selector
      typography={subtitleTypography[size]}
      fontWeight={size === 17 ? "medium" : "regular"}
      color="var(--ds-muted)"
      {...props}
    />
  );
}
export type TopTitleTextButtonProps = TextButtonProps;
function TitleTextButton(props: TopTitleTextButtonProps) {
  return <TextButton size="xlarge" fontWeight="bold" {...props} />;
}
export type TopSubtitleTextButtonProps = TextButtonProps;
function SubtitleTextButton(props: TopSubtitleTextButtonProps) {
  return (
    <TextButton
      size="medium"
      variant="arrow"
      color="var(--ds-muted)"
      {...props}
    />
  );
}
export type TopRightButtonProps = ButtonProps;
function RightButton(props: TopRightButtonProps) {
  return <Button size="medium" {...props} />;
}
export type TopLowerButtonProps = ButtonProps;
function LowerButton(props: TopLowerButtonProps) {
  return <Button size="small" {...props} />;
}
export type TopLowerCTAButtonProps = ButtonProps;
function LowerCTAButton(props: TopLowerCTAButtonProps) {
  return <Button size="large" {...props} />;
}
export type TopLowerCTAProps = ComponentPropsWithRef<"div"> & {
  type: "2-button";
  leftButton: ReactNode;
  rightButton: ReactNode;
};
function LowerCTA({
  type: _type,
  leftButton,
  rightButton,
  className,
  ...props
}: TopLowerCTAProps) {
  return (
    <div
      {...props}
      className={cn("ds:grid ds:grid-cols-2 ds:gap-3", className)}
    >
      <div className="ds:min-w-0">{leftButton}</div>
      <div className="ds:min-w-0">{rightButton}</div>
    </div>
  );
}
export type TopRightAssetContentProps = Omit<
  ComponentPropsWithRef<"div">,
  "content" | "children"
> & { content: ReactNode };
export type TopUpperAssetContentProps = TopRightAssetContentProps;
function AssetContent({
  content,
  className,
  ...props
}: TopRightAssetContentProps) {
  return (
    <div
      {...props}
      className={cn("ds:flex ds:items-center ds:[&_img]:max-w-full", className)}
    >
      {content}
    </div>
  );
}
export type TopRightArrowProps = Omit<
  ComponentPropsWithRef<"svg">,
  "direction"
>;
function RightArrow(props: TopRightArrowProps) {
  return <Chevron color="var(--ds-muted)" {...props} />;
}
type BadgeColor = "blue" | "teal" | "green" | "red" | "yellow" | "elephant";
export type TopSubtitleBadgesProps = ComponentPropsWithRef<"div"> & {
  badges: {
    text: string;
    color?: BadgeColor;
    variant?: "fill" | "weak";
    type?: BadgeColor;
    style?: "fill" | "weak";
  }[];
};
const badgePalette = {
  blue: [
    "var(--ds-primary)",
    "var(--ds-primary-soft)",
    "var(--ds-primary-text)",
    "var(--ds-on-primary)",
  ],
  teal: ["#007f89", "#e1f5f5", "#006970", "#ffffff"],
  green: [
    "var(--ds-success)",
    "var(--ds-success-soft)",
    "var(--ds-success)",
    "var(--ds-surface)",
  ],
  red: [
    "var(--ds-danger)",
    "var(--ds-danger-soft)",
    "var(--ds-danger)",
    "var(--ds-on-danger)",
  ],
  yellow: ["#f5c243", "#fff5d6", "#735000", "#433000"],
  elephant: [
    "var(--ds-muted)",
    "var(--ds-subtle)",
    "var(--ds-muted)",
    "var(--ds-surface)",
  ],
} as const;
function SubtitleBadges({
  badges,
  className,
  ...props
}: TopSubtitleBadgesProps) {
  return (
    <div {...props} className={cn("ds:flex ds:flex-wrap ds:gap-1", className)}>
      {badges.map((badge, index) => {
        const [fill, weak, text, onFill] =
          badgePalette[badge.color ?? badge.type ?? "blue"];
        const isWeak = (badge.variant ?? badge.style ?? "fill") === "weak";
        return (
          <span
            key={index}
            className="ds:rounded-sm ds:px-2 ds:py-1 ds:text-xs ds:font-semibold ds:leading-4"
            style={{
              color: isWeak ? text : onFill,
              backgroundColor: isWeak ? weak : fill,
            }}
          >
            {badge.text}
          </span>
        );
      })}
    </div>
  );
}
export const Top = Object.assign(TopRoot, {
  TitleParagraph,
  SubtitleParagraph,
  TitleSelector,
  SubtitleSelector,
  TitleTextButton,
  SubtitleTextButton,
  RightButton,
  LowerButton,
  LowerCTA,
  LowerCTAButton,
  RightArrow,
  RightAssetContent: AssetContent,
  UpperAssetContent: AssetContent,
  SubtitleBadges,
});
