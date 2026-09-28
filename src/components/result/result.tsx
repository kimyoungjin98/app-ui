import type { ComponentPropsWithRef, ReactNode } from "react";
import { cn } from "../../utils/cn";
import { Button, type ButtonProps } from "../button/button";
import { Paragraph } from "../typhography/paragraph";

export type ResultProps = Omit<ComponentPropsWithRef<"section">, "title"> & {
  figure?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  button?: ReactNode;
};

function ResultRoot({
  figure,
  title,
  description,
  button,
  className,
  ...props
}: ResultProps) {
  return (
    <section
      {...props}
      className={cn(
        "ds-result ds:flex ds:min-h-80 ds:w-full ds:flex-col ds:items-center ds:justify-center ds:px-6 ds:py-12 ds:text-center",
        className,
      )}
    >
      {figure != null && (
        <div data-result-figure="" aria-hidden="true" className="ds:mb-6">
          {figure}
        </div>
      )}
      <Paragraph typography="t5" fontWeight="semibold">
        {title}
      </Paragraph>
      {description != null && (
        <Paragraph
          data-result-description=""
          typography="t6"
          color="var(--ds-muted)"
          style={{ marginTop: 12 }}
        >
          {description}
        </Paragraph>
      )}
      {button != null && (
        <div data-result-button="" className="ds:mt-8 ds:w-full">
          {button}
        </div>
      )}
    </section>
  );
}

function ResultButton(props: ButtonProps) {
  return <Button size="medium" {...props} />;
}

export const Result = Object.assign(ResultRoot, { Button: ResultButton });
