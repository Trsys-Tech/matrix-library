"use client";

import React, { useMemo, useRef } from "react";
import { Check, ChevronDown, Plus, Refresh, XMark } from "@trsys-tech/matrix-icons";

import { cn } from "../../lib/utils";
import { Button } from "../button/Button";
import { Popover, PopoverContent, PopoverTrigger } from "../popover/Popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "../command/Command";

type ComboboxProps<T extends string | number> = {
  /** Whether loading the options failed. */
  loadError?: boolean;
  /** Message displayed in the field after a load failure. */
  loadErrorText?: string;
  /** Called when the user activates retry. */
  onRetry?: () => void;
  /** Accessible label and tooltip for retry. */
  retryText?: string;

  /**
   * The options to display in the combobox.
   * Each option should have a label and a value.
   * The label is what is displayed in the combobox.
   * The value is what is returned when the option is selected.
   */
  options: ({ label: string; value: T } | { label: React.ReactElement; value: T; keyword: string })[];

  /**
   * The value of the combobox.
   */
  value?: T;

  /**
   * A function that is called when the value of the combobox changes.
   */
  onValueChange?: (value: T) => void;

  /**
   * Placeholder text to be displayed when no values are selected.
   * @default "Select an option"
   */
  placeholder?: string;

  /**
   * The modality of the popover. When set to true, interaction with outside elements
   * will be disabled and only popover content will be visible to screen readers.
   * Optional
   * @default false
   */
  modalPopover?: boolean;

  /**
   * The text to display in the search input.
   * @default "Search..."
   */
  searchText?: string;

  /**
   * The text to display when no results are found.
   * @default "No results found"
   */
  noResultsText?: string;

  /**
   * Whether the popover should close when an option is selected.
   * @default true
   */
  closeOnSelect?: boolean;

  /**
   * Whether the combobox is loading.
   * @default false
   */
  loading?: boolean;

  /**
   * Whether the combobox is disabled.
   * @default false
   */
  disabled?: boolean;

  /**
   * The text to display when the combobox is loading.
   * @default "Loading..."
   */
  loadingText?: string;

  /**
   * The text to display when there are no options.
   * @default "No Items"
   */
  emptyOptionsText?: string;

  /**
   * Whether to show the search input.
   * @default true
   */
  showSearchInput?: boolean;

  /**
   * Allow creating and selecting a new option from the search text.
   * Created values are strings, including when existing option values are numbers.
   * @default false
   */
  addOptionOnSearchNotFound?: boolean;

  /**
   * Whether to show the clear button.
   * @default false
   */
  clearable?: boolean;

  /**
   * Extra content to be displayed in the combobox dropdown.
   */
  extraContent?: React.ReactNode;
} & React.HTMLAttributes<HTMLButtonElement>;

const getOptionKeyword = (option: ComboboxProps<string | number>["options"][number]) => ("keyword" in option ? option.keyword : option.label);
const normalizeSearchText = (text: string) => text.trim().toLocaleLowerCase();

function Combobox<T extends string | number>(props: ComboboxProps<T>, ref: React.ForwardedRef<HTMLButtonElement>) {
  const {
    onValueChange,
    onKeyDown,
    options,
    value,
    className,
    clearable = false,
    closeOnSelect = true,
    loading,
    loadError,
    loadErrorText = "Unable to load options.",
    onRetry,
    retryText = "Retry",
    disabled,
    placeholder = "Select an option",
    searchText = "Search...",
    noResultsText = "No results found",
    loadingText = "Loading...",
    emptyOptionsText = "No Items",
    showSearchInput = true,
    addOptionOnSearchNotFound = false,
    modalPopover,
    extraContent,
    ...triggerProps
  } = props;
  const [isPopoverOpen, setIsPopoverOpen] = React.useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const setTriggerRef = React.useCallback(
    (trigger: HTMLButtonElement | null) => {
      triggerRef.current = trigger;
      if (typeof ref === "function") return ref(trigger);
      if (ref) ref.current = trigger;
    },
    [ref],
  );
  const commandRef = useRef<HTMLDivElement>(null);
  const [searchValue, setSearchValue] = React.useState("");
  const [addedOptions, setAddedOptions] = React.useState<{ label: string; value: T }[]>([]);
  const allOptions = useMemo(
    () => [...options, ...addedOptions.filter(added => !options.some(option => option.value === added.value))],
    [options, addedOptions],
  );
  const newValue = searchValue.trim();
  const normalizedSearch = normalizeSearchText(newValue);
  const canAddOption =
    !!newValue &&
    !allOptions.some(
      option => normalizeSearchText(String(option.value)) === normalizedSearch || normalizeSearchText(getOptionKeyword(option)) === normalizedSearch,
    );

  if (loadError && isPopoverOpen) {
    setIsPopoverOpen(false);
    setSearchValue("");
  }

  const handleOpenChange = React.useCallback(
    (open: boolean) => {
      if (open && loadError) return;
      setIsPopoverOpen(open);
      if (!open) setSearchValue("");
    },
    [loadError],
  );

  const handleAddOption = React.useCallback(() => {
    if (!canAddOption) return;
    const newOption = { label: newValue, value: newValue as T };
    setAddedOptions(prev => [...prev, newOption]);
    onValueChange?.(newOption.value);
    setSearchValue("");
    if (closeOnSelect) handleOpenChange(false);
  }, [canAddOption, newValue, onValueChange, closeOnSelect, handleOpenChange]);

  const handleInputKeyDown = React.useCallback(
    (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (event.key === "Enter" && addOptionOnSearchNotFound && canAddOption) {
        if (event.nativeEvent.isComposing || event.keyCode === 229) return;

        const highlightedOption = commandRef.current?.querySelector('[cmdk-item][aria-selected="true"]:not([aria-disabled="true"])');
        if (highlightedOption) return;

        event.preventDefault();
        event.stopPropagation();
        handleAddOption();
      } else if (event.key === "Backspace" && !event.currentTarget.value) {
        onValueChange?.(value!);
        if (closeOnSelect) handleOpenChange(false);
      }
    },
    [onValueChange, closeOnSelect, value, addOptionOnSearchNotFound, canAddOption, handleAddOption, handleOpenChange],
  );

  const handleSelect = React.useCallback(
    (currentValue: T) => {
      onValueChange?.(currentValue);
      if (closeOnSelect) handleOpenChange(false);
    },
    [onValueChange, closeOnSelect, handleOpenChange],
  );

  const handleClear = React.useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      onValueChange?.(undefined as unknown as T);
    },
    [onValueChange],
  );

  const handleFilter = React.useCallback((value: string, search: string, keywords: string[] = [""]) => {
    return normalizeSearchText(keywords.join("")).includes(normalizeSearchText(search)) ? 1 : 0;
  }, []);

  // when search input is not shown, we need to focus on the command manually to enable keyboard navigation
  const handleOpenAutoFocus = React.useCallback(
    (e: Event) => {
      if (!showSearchInput) {
        e.preventDefault();
        commandRef.current?.focus();
      }
    },
    [showSearchInput],
  );

  const showPlaceholder = value === undefined || value === "";

  const label = useMemo(() => {
    if (showPlaceholder && loading) return loadingText;
    if (showPlaceholder) return placeholder;
    return allOptions.find(option => option.value === value)?.label || placeholder;
  }, [showPlaceholder, value, allOptions, placeholder, loading, loadingText]);

  const isRetrying = loadError && loading;
  const canRetry = loadError && onRetry && !(disabled || loading);

  return (
    <Popover open={isPopoverOpen} onOpenChange={handleOpenChange} modal={modalPopover}>
      <PopoverTrigger asChild>
        <Button
          ref={setTriggerRef}
          variant="text"
          role="combobox"
          type="button"
          aria-expanded={isPopoverOpen}
          className={cn(
            "mtx-group mtx-flex mtx-h-8 mtx-w-full mtx-items-center mtx-justify-between mtx-whitespace-nowrap mtx-overflow-hidden mtx-rounded-sm mtx-border mtx-border-input mtx-bg-transparent mtx-px-3 mtx-py-1.5 mtx-text-xs mtx-ring-offset-background data-[placeholder]:mtx-text-muted-foreground hover:mtx-border hover:mtx-border-primary hover:mtx-bg-transparent focus:mtx-border focus:mtx-border-primary focus:mtx-outline-none focus:mtx-ring focus:mtx-ring-primary-100 disabled:mtx-cursor-not-allowed disabled:mtx-bg-gray-100 disabled:mtx-text-text-300 disabled:mtx-border-gray-100 [&_svg]:disabled:mtx-text-text-300",
            "aria-disabled:mtx-cursor-not-allowed aria-disabled:mtx-bg-gray-100 aria-disabled:mtx-text-text-300 aria-disabled:mtx-border-gray-100 aria-disabled:hover:mtx-bg-gray-100 aria-disabled:hover:mtx-border-gray-100",
            className,
          )}
          data-value={value}
          data-placeholder={showPlaceholder ? "" : undefined}
          loading={loading && !loadError}
          disabled={disabled}
          aria-busy={loading || undefined}
          aria-description={canRetry ? retryText : undefined}
          onKeyDown={event => {
            onKeyDown?.(event);
            if (event.defaultPrevented || !loadError || disabled) return;

            if (onRetry && (event.key === "Enter" || event.key === " ")) {
              event.preventDefault();
              if (canRetry && !event.repeat) onRetry();
            }
          }}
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
                className="!mtx-h-4.5 !mtx-w-4.5 mtx-cursor-pointer group-data-[state=open]:mtx-rotate-180 mtx-transition-transform mtx-ms-auto"
              />
            )
          }
          {...triggerProps}
          aria-disabled={isRetrying || triggerProps["aria-disabled"]}
        >
          <span className="mtx-text-start mtx-text-ellipsis mtx-whitespace-nowrap mtx-overflow-hidden mtx-flex-1 mtx-max-w-[calc(100%-24px)]">
            {loadError ? (
              <span className={cn("mtx-text-danger group-disabled:mtx-text-text-300 group-aria-disabled:mtx-text-text-300")}>{loadErrorText}</span>
            ) : (
              label
            )}
          </span>
          {!loadError && clearable && value !== undefined && value !== null ? (
            <span
              onClick={handleClear}
              className="mtx-p-0 mtx-rounded-sm mtx-text-xs mtx-font-normal mtx-transition-colors focus-visible:mtx-outline-none disabled:mtx-pointer-events-none disabled:mtx-bg-muted disabled:mtx-text-text-300 mtx-text-primary hover:mtx-bg-primary-50 focus:mtx-bg-transparent focus:mtx-ring active:mtx-bg-primary-50 active:mtx-text-primary-700 [&>svg]:mtx-h-4.5 [&>svg]:mtx-w-4.5"
              role="button"
              aria-label="Clear selection"
            >
              <XMark />
            </span>
          ) : null}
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

      <PopoverContent className={cn("mtx-w-auto mtx-p-0", loadError && "!mtx-hidden")} align="start" onOpenAutoFocus={handleOpenAutoFocus}>
        <Command
          className="mtx-w-[--radix-popper-anchor-width] focus-visible:mtx-outline-none"
          filter={handleFilter}
          defaultValue={value !== undefined && value !== null ? String(value) : undefined} // highlight selected value on open
          ref={commandRef}
        >
          {showSearchInput && (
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
          )}
          {extraContent}
          <CommandList>
            {!loading && (!loadError || allOptions.length > 0) && <CommandEmpty>{noResultsText}</CommandEmpty>}
            {!loading && !loadError && !allOptions.length ? (
              <CommandItem value="8fdcaeb67c8ad943c80fe54c3b1059b700d9254389a38a4a1fc39a6eee7564623" disabled>
                {emptyOptionsText}
              </CommandItem>
            ) : null}
            <CommandGroup>
              {allOptions.map(option => (
                <CommandItem
                  key={String(option.value)}
                  value={option.value}
                  keywords={[getOptionKeyword(option)]}
                  onSelect={handleSelect as React.ComponentProps<typeof CommandItem>["onSelect"]}
                >
                  {option.label}
                  <Check className={cn("mtx-ml-auto", value === option.value ? "mtx-opacity-100" : "mtx-opacity-0")} />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

const ForwardedCombobox = React.forwardRef(Combobox) as (<T extends string | number>(
  props: ComboboxProps<T> & { ref?: React.Ref<HTMLButtonElement> },
) => React.ReactElement) & { displayName?: string };

ForwardedCombobox.displayName = "Combobox";

export { ForwardedCombobox as Combobox, type ComboboxProps };
