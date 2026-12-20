"use client";

import { Spinner } from "@trsys-tech/matrix-icons";
import { ControllerProps, FieldPath, FieldValues, useController } from "react-hook-form";
import { SelectContentProps, SelectItemProps, SelectProps, SelectValueProps } from "@radix-ui/react-select";

import { cn } from "../../lib/utils";

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "../form/Form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, type SelectTriggerProps } from "../select/Select";

type FormSelectProps<TFieldValues extends FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>> = Omit<
  ControllerProps<TFieldValues, TName>,
  "render"
> &
  React.ComponentProps<typeof FormItem> & {
    /** Whether loading the options failed. */
    loadError?: boolean;
    /** Message displayed in the field after a load failure. */
    loadErrorText?: string;
    /** Called when the user clicks the refresh icon. */
    onRetry?: () => void;
    /** Accessible description and tooltip for retry. */
    retryText?: string;
    label: string;
    options: { value: string | number; label: string | number }[];
    loading?: boolean;
    loadingText?: string;
    emptyOptionsText?: string;
    placeholder?: string;
    required?: boolean;
    readOnly?: boolean;
    slotProps?: {
      formLabelProps?: React.HTMLAttributes<HTMLLabelElement> & React.RefAttributes<HTMLLabelElement>;
      formMessageProps?: React.HTMLAttributes<HTMLParagraphElement> & React.RefAttributes<HTMLParagraphElement>;
      selectProps?: SelectProps;
      selectTriggerProps?: Omit<SelectTriggerProps, "loading" | "loadError" | "loadErrorText" | "onRetry" | "retryText">;
      selectValueProps?: Omit<SelectValueProps, "placeholder">;
      selectContentProps?: SelectContentProps;
      selectItemProps?: SelectItemProps;
    };
  };

const FormSelect = <TFieldValues extends FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>(
  props: FormSelectProps<TFieldValues, TName>,
) => {
  const {
    name,
    control,
    defaultValue,
    disabled,
    readOnly,
    rules,
    shouldUnregister,
    label,
    options,
    loading,
    loadError,
    loadErrorText = "Unable to load options.",
    onRetry,
    retryText,
    loadingText,
    emptyOptionsText,
    placeholder,
    slotProps,
    required,
    ...formItemProps
  } = props;

  const { field } = useController({ name, control, rules, defaultValue, disabled, shouldUnregister });

  const isNumericValue = typeof options[0]?.value === "number";

  const handleChange = (value: string) => {
    if (isNumericValue) {
      field.onChange(Number(value));
    } else {
      field.onChange(value);
    }
  };

  return (
    <FormField
      control={control}
      name={name}
      defaultValue={defaultValue}
      disabled={disabled}
      rules={rules}
      shouldUnregister={shouldUnregister}
      render={({ field }) => {
        return (
          <FormItem {...formItemProps}>
            <FormLabel {...(slotProps?.formLabelProps ?? {})}>
              {label}
              {required && <span className="mtx-text-danger mtx-text-sm mtx-leading-4">*</span>}
            </FormLabel>
            <Select
              {...(slotProps?.selectProps ?? {})}
              disabled={disabled || readOnly}
              onValueChange={handleChange}
              value={field.value !== undefined ? String(field.value) : undefined}
            >
              <FormControl>
                <SelectTrigger
                  loadError={loadError}
                  loadErrorText={loadErrorText}
                  onRetry={onRetry}
                  retryText={retryText}
                  loading={loading}
                  aria-required={required}
                  disabled={disabled}
                  {...(slotProps?.selectTriggerProps ?? {})}
                  className={cn("*:mtx-truncate [&>span]:mtx-inline-block", slotProps?.selectTriggerProps?.className)}
                >
                  <SelectValue {...(slotProps?.selectValueProps ?? {})} placeholder={placeholder ?? label} />
                </SelectTrigger>
              </FormControl>
              <SelectContent {...(slotProps?.selectContentProps ?? {})}>
                {loading && !loadError && (
                  <SelectItem {...(slotProps?.selectItemProps ?? {})} value="-1" disabled>
                    <Spinner className="mtx-inline-block mtx-mb-0.5" /> {loadingText || "Loading..."}
                  </SelectItem>
                )}
                {!options.length && (loadError || !loading) ? (
                  <SelectItem
                    {...(slotProps?.selectItemProps ?? {})}
                    value="8fdcaeb67c8ad943c80fe54c3b1059b700d9254389a38a4a1fc39a6eee728623"
                    disabled
                  >
                    {loadError ? loadErrorText : emptyOptionsText || "No Items"}
                  </SelectItem>
                ) : null}
                {options?.map((option, index) => (
                  <SelectItem {...(slotProps?.selectItemProps ?? {})} value={String(option.value)} key={index + "_" + label}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FormMessage {...(slotProps?.formMessageProps ?? {})} />
          </FormItem>
        );
      }}
    />
  );
};
export { FormSelect, type FormSelectProps };
