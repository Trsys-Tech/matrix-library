import { ControllerProps, FieldPath, FieldValues } from 'react-hook-form';
import { FormItem } from '../form/Form';
import { MultiSelect } from '../multi-select/MultiSelect';
type FormMultiSelectProps<TFieldValues extends FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>> = Omit<ControllerProps<TFieldValues, TName>, "render"> & React.ComponentProps<typeof FormItem> & {
    /** Whether loading the options failed. */
    loadError?: boolean;
    /** Message displayed in the field after a load failure. */
    loadErrorText?: string;
    /** Called when the user clicks the refresh icon. */
    onRetry?: () => void;
    /** Accessible description and tooltip for retry. */
    retryText?: string;
    label: string;
    loading?: boolean;
    loadingText?: string;
    options: React.ComponentPropsWithoutRef<typeof MultiSelect>["options"];
    placeholder?: string;
    required?: boolean;
    readOnly?: boolean;
    slotProps?: {
        multiSelectProps?: Omit<React.ComponentProps<typeof MultiSelect>, "onValueChange" | "value" | "options" | "loading" | "loadingText" | "loadError" | "loadErrorText" | "onRetry" | "retryText" | "placeholder" | "disabled">;
        formLabelProps?: React.HTMLAttributes<HTMLLabelElement> & React.RefAttributes<HTMLLabelElement>;
        formMessageProps?: React.HTMLAttributes<HTMLParagraphElement> & React.RefAttributes<HTMLParagraphElement>;
    };
};
declare const FormMultiSelect: <TFieldValues extends FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>(props: FormMultiSelectProps<TFieldValues, TName>) => import("react").JSX.Element;
export { FormMultiSelect, type FormMultiSelectProps };
//# sourceMappingURL=FormMultiSelect.d.ts.map