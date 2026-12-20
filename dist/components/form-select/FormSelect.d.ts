import { ControllerProps, FieldPath, FieldValues } from 'react-hook-form';
import { SelectContentProps, SelectItemProps, SelectProps, SelectValueProps } from '@radix-ui/react-select';
import { FormItem } from '../form/Form';
import { SelectTriggerProps } from '../select/Select';
type FormSelectProps<TFieldValues extends FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>> = Omit<ControllerProps<TFieldValues, TName>, "render"> & React.ComponentProps<typeof FormItem> & {
    /** Whether loading the options failed. */
    loadError?: boolean;
    /** Message displayed in the field after a load failure. */
    loadErrorText?: string;
    /** Called when the user clicks the refresh icon. */
    onRetry?: () => void;
    /** Accessible description and tooltip for retry. */
    retryText?: string;
    label: string;
    options: {
        value: string | number;
        label: string | number;
    }[];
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
declare const FormSelect: <TFieldValues extends FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>(props: FormSelectProps<TFieldValues, TName>) => import("react").JSX.Element;
export { FormSelect, type FormSelectProps };
//# sourceMappingURL=FormSelect.d.ts.map