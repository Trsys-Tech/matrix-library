"use client";

import * as React from "react";
import { tv, type VariantProps } from "tailwind-variants";
import { Check, ChevronDown, CircleXmark, Plus, Refresh, XMark } from "@trsys-tech/matrix-icons";

import { cn } from "../../lib/utils";
import { Status } from "../status/Status";
import { Button } from "../button/Button";
import { Separator } from "../separator/Separator";
import { Popover, PopoverContent, PopoverTrigger } from "../popover/Popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "../command/Command";

/**
 * Variants for the multi-select component to handle different styles.
 * Uses tailwind-variants (cva) to define different styles based on "variant" prop.
 */
const multiSelectVariants = tv({
  base: "mtx-flex mtx-gap-1 mtx-items-center mtx-py-0.5 mtx-px-2 mtx-rounded-xl",
  variants: {
    variant: {
      default: "mtx-border-none mtx-shadow-none mtx-bg-primary-50 mtx-text-primary hover:mtx-bg-primary-50",
      secondary: "mtx-border-foreground/10 mtx-bg-secondary mtx-text-secondary-foreground hover:mtx-bg-secondary/80",
      destructive: "mtx-border-transparent mtx-bg-destructive mtx-text-destructive-foreground hover:mtx-bg-destructive/80",
      inverted: "mtx-inverted",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

/**
 * Props for MultiSelect component
 */
interface MultiSelectProps<T extends string | number>
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "value" | "defaultValue">,
    VariantProps<typeof multiSelectVariants> {
  /** Whether loading the options failed. */
  loadError?: boolean;
  /** Message displayed in the field after a load failure. */
  loadErrorText?: string;
  /** Called when the user activates retry. */
  onRetry?: () => void;
  /** Accessible label and tooltip for retry. */
  retryText?: string;

  /**
   * An array of option objects to be displayed in the multi-select component.
   * Each option object has a label, value, and an optional icon.
   *
   * *Important: Use a constant Array*
   */
  options: {
    /** The text to display for the option. */
    label: string;
    /** The unique value associated with the option. */
    value: T;
    /** Optional icon component to display alongside the option. */
    icon?: React.ComponentType<{ className?: string }>;
  }[];

  /**
   * Callback function triggered when the selected values change.
   * Receives an array of the new selected values.
   */
  onValueChange: (value: T[]) => void;

  /**
   * selected values in the multi-select component.
   */
  value?: T[];

  /** The default selected values when the component mounts. */
  defaultValue?: T[];

  /**
   * Placeholder text to be displayed when no values are selected.
   * Optional, defaults to "Select options".
   */
  placeholder?: string;

  /**
   * Maximum number of items to display. Extra selected items will be summarized.
   * Optional, defaults to 3.
   */
  maxCount?: number;

  /**
   * The modality of the popover. When set to true, interaction with outside elements
   * will be disabled and only popover content will be visible to screen readers.
   * Optional, defaults to false.
   */
  modalPopover?: boolean;

  /**
   * If true, renders the multi-select component as a child of another component.
   * Optional, defaults to false.
   */
  asChild?: boolean;

  /**
   * Additional class names to apply custom styles to the multi-select component.
   * Optional, can be used to add custom styles.
   */
  className?: string;

  /**
   * Whether to show the select all option or not
   */
  showSelectAll?: boolean;

  /**
   * Text to display on the select all button when the multi-select component is open.
   */
  selectAllText?: string;

  /**
   * Text to display in the search input.
   */
  searchText?: string;

  /**
   * If true, a new option will be added when the user submits a search query if it doesn't already exist.
   * Optional, defaults to false.
   */
  addOptionOnSearchNotFound?: boolean;

  /**
   * Text to display on the more button when the multi-select component is open.
   */
  moreText?: string;

  /**
   * Text to display when no results are found in the search input.
   */
  noResultsText?: string;

  /**
   * If true, the multi-select component will be in a loading state.
   */
  loading?: boolean;

  /**
   * Text to display when the multi-select component is in a loading state.
   */
  loadingText?: string;
}

const MultiSelect = <T extends string | number>(
  {
    options: _options,
    onValueChange,
    onKeyDown,
    value,
    variant,
    disabled,
    defaultValue = [],
    placeholder = "Select options",
    maxCount = 3,
    modalPopover = false,
    // asChild = false,
    className,
    moreText = "more",
    selectAllText = "Select All",
    noResultsText = "No results found.",
    searchText = "Search...",
    addOptionOnSearchNotFound = false,
    showSelectAll = true,
    loading,
    loadError,
    loadErrorText = "Unable to load options.",
    onRetry,
    retryText = "Retry",
    loadingText = "Loading...",
    ...props
  }: MultiSelectProps<T>,
  ref: React.ForwardedRef<HTMLButtonElement>,
) => {
  const triggerRef = React.useRef<HTMLButtonElement | null>(null);
  const setTriggerRef = React.useCallback(
    (trigger: HTMLButtonElement | null) => {
      triggerRef.current = trigger;
      if (typeof ref === "function") return ref(trigger);
      if (ref) ref.current = trigger;
    },
    [ref],
  );
  const isControlled = value !== undefined;
  const [internalSelectedValues, setInternalSelectedValues] = React.useState<T[]>(defaultValue);
  const selectedValues = isControlled ? value : internalSelectedValues;
  const [isPopoverOpen, setIsPopoverOpen] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [searchValue, setSearchValue] = React.useState("");
  const [isWrapped, setIsWrapped] = React.useState(false);
  type MultiSelectOption = MultiSelectProps<T>["options"][number];
  const [addedOptions, setAddedOptions] = React.useState<Map<T, MultiSelectOption>>(new Map());
  const propOptions = React.useMemo(() => new Map<T, MultiSelectOption>(_options.map(option => [option.value, option] as const)), [_options]);
  const options = React.useMemo(() => {
    const mergedOptions = new Map(propOptions);

    addedOptions.forEach((option, value) => {
      if (!mergedOptions.has(value)) {
        mergedOptions.set(value, option);
      }
    });

    return mergedOptions;
  }, [addedOptions, propOptions]);

  const canAddOption = !!searchValue && !options.has(searchValue as T);
  const handleAddOption = React.useCallback(() => {
    if (!canAddOption) return;
    const newOption = { value: searchValue as T, label: searchValue };
    setAddedOptions(prev => new Map(prev).set(newOption.value, newOption));
    const newSelectedValues = [...selectedValues, newOption.value];
    if (!isControlled) setInternalSelectedValues(newSelectedValues);
    onValueChange(newSelectedValues);
    setSearchValue("");
  }, [canAddOption, searchValue, selectedValues, isControlled, onValueChange]);

  const handleInputKeyDown = React.useCallback(
    (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (event.key === "Enter" && addOptionOnSearchNotFound && (canAddOption || !searchValue)) {
        event.preventDefault();
        event.stopPropagation();
        if (canAddOption) handleAddOption();
      } else if (event.key === "Enter") {
        setIsPopoverOpen(true);
      } else if (event.key === "Backspace" && !event.currentTarget.value) {
        const newSelectedValues = [...selectedValues];
        newSelectedValues.pop();
        if (!isControlled) setInternalSelectedValues(newSelectedValues);
        onValueChange(newSelectedValues);
      }
    },
    [addOptionOnSearchNotFound, canAddOption, handleAddOption, onValueChange, selectedValues, isControlled, searchValue],
  );

  const toggleOption = React.useCallback(
    (option: T) => {
      const newSelectedValues = selectedValues.includes(option) ? selectedValues.filter(value => value !== option) : [...selectedValues, option];
      if (!isControlled) {
        setInternalSelectedValues(newSelectedValues);
      }
      onValueChange(newSelectedValues);
    },
    [onValueChange, selectedValues, isControlled],
  );

  const handleClear = React.useCallback(() => {
    if (!isControlled) {
      setInternalSelectedValues([]);
    }
    onValueChange([]);
    if (addOptionOnSearchNotFound) {
      setAddedOptions(new Map());
    }
  }, [onValueChange, addOptionOnSearchNotFound, isControlled]);

  if (loadError && isPopoverOpen) setIsPopoverOpen(false);

  const handleTogglePopover = React.useCallback(() => {
    if (!loadError) setIsPopoverOpen(prev => !prev);
  }, [loadError]);

  const clearExtraOptions = React.useCallback(() => {
    const newSelectedValues = selectedValues.slice(0, maxCount);
    if (!isControlled) {
      setInternalSelectedValues(newSelectedValues);
    }
    onValueChange(newSelectedValues);
  }, [maxCount, selectedValues, onValueChange, isControlled]);

  const toggleAll = React.useCallback(() => {
    if (selectedValues.length === options.size) {
      handleClear();
    } else {
      const allValues = Array.from(options.keys());
      if (!isControlled) {
        setInternalSelectedValues(allValues);
      }
      onValueChange(allValues);
    }
  }, [handleClear, onValueChange, options, selectedValues.length, isControlled]);

  React.useLayoutEffect(() => {
    if (containerRef.current) {
      if ((containerRef?.current?.firstChild as HTMLElement)?.offsetTop < (containerRef?.current?.lastChild as HTMLElement)?.offsetTop) {
        setIsWrapped(true);
      } else {
        setIsWrapped(false);
      }
    }
  }, [selectedValues, loadError]);

  const isRetrying = loadError && loading;
  const canRetry = loadError && onRetry && !(disabled || loading);

  return (
    <Popover open={isPopoverOpen} onOpenChange={open => setIsPopoverOpen(open && !loadError)} modal={modalPopover}>
      <PopoverTrigger asChild>
        <Button
          ref={setTriggerRef}
          variant="text"
          loading={loading && !loadError}
          disabled={disabled}
          aria-busy={loading || undefined}
          type="button"
          {...props}
          onClick={handleTogglePopover}
          aria-disabled={isRetrying || props["aria-disabled"]}
          aria-description={canRetry ? [props["aria-description"], retryText].filter(Boolean).join(" ") : props["aria-description"]}
          onKeyDown={event => {
            onKeyDown?.(event);
            if (event.defaultPrevented || !loadError || disabled) return;

            if (onRetry && (event.key === "Enter" || event.key === " ")) {
              event.preventDefault();
              if (canRetry && !event.repeat) onRetry();
            }
          }}
          className={cn(
            "mtx-group mtx-flex mtx-max-h-14 mtx-h-8 mtx-w-full mtx-items-center mtx-justify-between mtx-whitespace-nowrap mtx-rounded-sm mtx-border mtx-border-input mtx-bg-transparent mtx-px-3 mtx-py-1.5 mtx-text-sm mtx-ring-offset-background data-[placeholder]:mtx-text-muted-foreground hover:mtx-border hover:mtx-border-primary hover:mtx-bg-transparent focus:mtx-border focus:mtx-border-primary focus:mtx-outline-none focus:mtx-ring focus:mtx-ring-primary-100 disabled:mtx-cursor-not-allowed disabled:mtx-bg-gray-100 disabled:mtx-text-text-300 disabled:mtx-border-gray-100 [&>span]:mtx-line-clamp-1 [&_svg]:disabled:mtx-text-text-300",
            "aria-disabled:mtx-cursor-not-allowed aria-disabled:mtx-bg-gray-100 aria-disabled:mtx-text-text-300 aria-disabled:mtx-border-gray-100 aria-disabled:hover:mtx-bg-gray-100 aria-disabled:hover:mtx-border-gray-100",
            !loadError && isWrapped && "mtx-h-auto mtx-max-h-fit",
            className,
          )}
          data-placeholder={!selectedValues.length ? "" : undefined}
          endIcon={
            loadError ? (
              <span
                title={onRetry ? retryText : undefined}
                className="mtx-inline-flex mtx-shrink-0"
                onClick={event => {
                  if (!onRetry) return;
                  event.stopPropagation();
                  if (canRetry) onRetry();
                }}
              >
                <Refresh
                  className={cn(
                    "mtx-size-5 !mtx-text-danger group-disabled:!mtx-text-text-300 group-aria-disabled:!mtx-text-text-300",
                    loading && "mtx-animate-spin",
                  )}
                  aria-hidden="true"
                />
              </span>
            ) : (
              <ChevronDown
                role="button"
                aria-label="Expand dropdown"
                className="!mtx-h-4.5 !mtx-w-4.5 mtx-cursor-pointer group-data-[state=open]:mtx-rotate-180 mtx-transition-transform"
              />
            )
          }
        >
          {loadError ? (
            <span className="mtx-truncate mtx-text-xs mtx-text-danger group-disabled:mtx-text-text-300 group-aria-disabled:mtx-text-text-300">
              {loadErrorText}
            </span>
          ) : (
            <>
              {selectedValues.length > 0 ? (
                <div className="mtx-flex mtx-justify-between mtx-items-center mtx-w-full">
                  <div className="mtx-flex mtx-flex-wrap mtx-items-center mtx-gap-2" ref={containerRef}>
                    {selectedValues.slice(0, maxCount).map(value => {
                      const option = options.get(value);
                      const IconComponent = option?.icon;
                      return (
                        <Status key={value} className={cn(multiSelectVariants({ variant }), { "text-gray-400 bg-gray-200": disabled || loading })}>
                          <XMark
                            className="mtx-h-4 mtx-w-4 mtx-cursor-pointer"
                            onClick={event => {
                              event.stopPropagation();
                              toggleOption(value);
                            }}
                          />
                          {IconComponent && <IconComponent className="mtx-h-4 mtx-w-4 mtx-mr-2" />}
                          {option?.label}
                        </Status>
                      );
                    })}
                    {selectedValues.length > maxCount && (
                      <Status className={cn(multiSelectVariants({ variant }))}>
                        {`+ ${selectedValues.length - maxCount} ${moreText}`}
                        <CircleXmark
                          role="button"
                          className="mtx-ml-2 mtx-h-4.5 mtx-w-4.5 mtx-cursor-pointer"
                          onClick={event => {
                            event.stopPropagation();
                            clearExtraOptions();
                          }}
                        />
                      </Status>
                    )}
                    {loading && loadingText ? loadingText : null}
                  </div>
                  <div className="mtx-flex mtx-items-center mtx-justify-between mtx-gap-1">
                    <XMark
                      role="button"
                      className="mtx-h-5 mtx-w-5 mtx-text-muted-foreground mtx-cursor-pointer"
                      onClick={event => {
                        event.stopPropagation();
                        handleClear();
                      }}
                      aria-label="Clear"
                    />
                    <Separator orientation="vertical" className="mtx-flex mtx-min-h-5 mtx-h-full" />
                  </div>
                </div>
              ) : (
                <>{loading && loadingText ? loadingText : placeholder}</>
              )}
            </>
          )}
        </Button>
      </PopoverTrigger>
      {loadError && (
        <span role="alert" className="mtx-sr-only">
          {loadErrorText}
        </span>
      )}
      {loadError && onRetry && !disabled && (
        <button
          type="button"
          className="mtx-sr-only"
          tabIndex={-1}
          disabled={loading}
          onClick={() => {
            triggerRef.current?.focus();
            onRetry();
          }}
        >
          {retryText}
        </button>
      )}

      <PopoverContent className={cn("mtx-w-auto mtx-p-0", loadError && "!mtx-hidden")} align="start" onEscapeKeyDown={() => setIsPopoverOpen(false)}>
        <Command className="mtx-w-[--radix-popper-anchor-width] mtx-max-h-[--radix-popper-available-height]">
          <CommandInput
            placeholder={searchText}
            onKeyDown={handleInputKeyDown}
            value={searchValue}
            onValueChange={setSearchValue}
            endAdornment={
              addOptionOnSearchNotFound && (
                <button
                  type="button"
                  aria-label="Add option"
                  disabled={!canAddOption}
                  onClick={handleAddOption}
                  onKeyDown={event => {
                    if (event.key === "Enter") event.stopPropagation();
                  }}
                  className="mtx-shrink-0 mtx-text-primary disabled:mtx-opacity-50"
                >
                  <Plus className="mtx-h-4 mtx-w-4" aria-hidden="true" />
                </button>
              )
            }
          />
          <CommandList className="">
            {!loading && (!loadError || options.size > 0) && <CommandEmpty>{noResultsText}</CommandEmpty>}
            <CommandGroup>
              {showSelectAll && ((!loadError && !loading) || options.size > 0) && (
                <CommandItem key="all" onSelect={toggleAll} className="mtx-cursor-pointer">
                  <div
                    className={cn(
                      "mtx-mr-2 mtx-flex mtx-h-4.5 mtx-w-4.5 mtx-items-center mtx-justify-center mtx-rounded-sm mtx-border mtx-border-primary",
                      selectedValues.length === options.size ? "mtx-bg-primary mtx-text-primary-foreground" : "mtx-opacity-50 [&_svg]:mtx-invisible",
                    )}
                  >
                    <Check className="mtx-h-4.5 mtx-w-4.5" />
                  </div>
                  <span>({selectAllText})</span>
                </CommandItem>
              )}
              {Array.from(options.values()).map(option => {
                const isSelected = selectedValues.includes(option.value);
                return (
                  <CommandItem key={option.value} onSelect={() => toggleOption(option.value)} className="mtx-cursor-pointer">
                    <div
                      className={cn(
                        "mtx-mr-2 mtx-flex mtx-h-4.5 mtx-w-4.5 mtx-items-center mtx-justify-center mtx-rounded-sm mtx-border mtx-border-primary",
                        isSelected ? "mtx-bg-primary mtx-text-primary-foreground" : "mtx-opacity-50 [&_svg]:mtx-invisible",
                      )}
                    >
                      <Check className="mtx-h-4.5 mtx-w-4.5" />
                    </div>
                    {option.icon && <option.icon className="mtx-mr-2 mtx-h-4.5 mtx-w-4.5 mtx-text-muted-foreground" />}
                    <span>{option.label}</span>
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};

const ForwardedMultiSelect = React.forwardRef(MultiSelect) as (<T extends string | number>(
  props: MultiSelectProps<T> & { ref?: React.Ref<HTMLButtonElement> },
) => React.ReactElement) & { displayName?: string };

ForwardedMultiSelect.displayName = "MultiSelect";

export { ForwardedMultiSelect as MultiSelect, type MultiSelectProps };
