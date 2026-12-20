"use client";

import { ControllerProps, FieldPath, FieldValues } from "react-hook-form";

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "../form/Form";
import { Combobox } from "../combobox/Combobox";

type FormComboboxProps<TFieldValues extends FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>> = Omit<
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
    options: React.ComponentProps<typeof Combobox>["options"];
    loading?: boolean;
    loadingText?: string;
    emptyOptionsText?: string;
    showSearchInput?: boolean;
    clearable?: boolean;
    placeholder?: string;
    required?: boolean;
    readOnly?: boolean;
    slotProps?: {
      formLabelProps?: React.HTMLAttributes<HTMLLabelElement> & React.RefAttributes<HTMLLabelElement>;
      formMessageProps?: React.HTMLAttributes<HTMLParagraphElement> & React.RefAttributes<HTMLParagraphElement>;
      comboboxProps?: Omit<
        React.ComponentPropsWithoutRef<typeof Combobox>,
        | "options"
        | "value"
        | "onValueChange"
        | "loading"
        | "loadingText"
        | "loadError"
        | "loadErrorText"
        | "onRetry"
        | "retryText"
        | "emptyOptionsText"
        | "placeholder"
        | "disabled"
        | "showSearchInput"
      >;
    };
  };

const FormCombobox = <TFieldValues extends FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>(
  props: FormComboboxProps<TFieldValues, TName>,
) => {
  const {
    name,
    control,
    clearable = false,
    defaultValue,
    disabled,
    readOnly,
    rules,
    shouldUnregister,
    label,
    options,
    loading,
    loadError,
    loadErrorText,
    onRetry,
    retryText,
    loadingText,
    emptyOptionsText,
    showSearchInput,
    placeholder,
    slotProps,
    required,
    ...formItemProps
  } = props;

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
            <FormControl>
              <Combobox
                options={options}
                value={field.value}
                onValueChange={field.onChange}
                loading={loading}
                loadingText={loadingText}
                loadError={loadError}
                loadErrorText={loadErrorText}
                onRetry={onRetry}
                retryText={retryText}
                emptyOptionsText={emptyOptionsText}
                placeholder={placeholder}
                disabled={disabled || readOnly}
                showSearchInput={showSearchInput}
                clearable={clearable}
                {...(slotProps?.comboboxProps ?? {})}
              />
            </FormControl>

            <FormMessage {...(slotProps?.formMessageProps ?? {})} />
          </FormItem>
        );
      }}
    />
  );
};
export { FormCombobox, type FormComboboxProps };
