import { textFieldStyles, textFieldParts } from "./text-field.styles";
import { useId, useState } from "react";
import { TextFieldButton } from "./text-field-button";
import { TextFieldClearable } from "./text-field-clearable";
import { FieldMessage } from "./text-field-message";
import { TextFieldPassword } from "./text-field-password";
import type { TextFieldProps } from "./text-field.types";
import { getInputValue } from "./text-field.utils";

export function TextField({
  label,
  variant = "box",
  labelOption = "appear",
  help,
  hasError = false,
  prefix,
  suffix,
  right,
  paddingTop,
  paddingBottom,
  format,
  error,
  id,
  className = "",
  value,
  defaultValue,
  onChange,
  "aria-describedby": describedBy,
  ...props
}: TextFieldProps) {
  const generated = useId();
  const inputId = id ?? generated;
  const hint = error || help;
  const invalid = hasError || Boolean(error);
  const [inputValue, setInputValue] = useState(
    getInputValue(value, defaultValue),
  );
  const hasValue = String(value ?? inputValue).length > 0;
  const hintId = `${inputId}-hint`;
  const describedByIds =
    [describedBy, hint ? hintId : undefined].filter(Boolean).join(" ") ||
    undefined;

  const styles = textFieldStyles(variant, props.disabled, invalid);

  return (
    <div
      className={styles.root}
      data-variant={variant}
      data-error={invalid || undefined}
      data-disabled={props.disabled || undefined}
      style={{ paddingTop, paddingBottom }}
    >
      {label && (
        <label
          htmlFor={inputId}
          className={styles.label}
          style={{
            visibility:
              labelOption === "sustain" || hasValue ? "visible" : "hidden",
          }}
        >
          {label}
        </label>
      )}
      <div className={styles.body}>
        <div className={styles.control}>
          {prefix && <span className={textFieldParts.affix}>{prefix}</span>}
          <input
            {...props}
            id={inputId}
            aria-label={props["aria-label"] ?? label}
            value={value}
            {...(value === undefined ? { defaultValue } : {})}
            aria-invalid={invalid || props["aria-invalid"] || undefined}
            aria-describedby={describedByIds}
            className={`${textFieldParts.input} ${className}`}
            onChange={(event) => {
              const nextValue = format
                ? format.transform(event.target.value)
                : event.target.value;
              if (value === undefined) setInputValue(nextValue);
              if (format && nextValue !== event.target.value)
                event.target.value = nextValue;
              onChange?.(event);
            }}
          />
          {suffix && <span className={textFieldParts.affix}>{suffix}</span>}
          {right && <span className={textFieldParts.right}>{right}</span>}
        </div>
      </div>
      <FieldMessage id={hintId} hasError={invalid}>
        {hint}
      </FieldMessage>
    </div>
  );
}

export namespace TextField {
  export const Clearable = TextFieldClearable;
  export const Password = TextFieldPassword;
  export const Button = TextFieldButton;
}
