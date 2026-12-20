"use client";

import * as React from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "@trsys-tech/matrix-icons";
import type { DayEventHandler, Matcher, OnSelectHandler, PropsBase, PropsSingle } from "react-day-picker";

import { cn } from "../../lib/utils";
import { Calendar } from "./calendar";
import { toCalendarDate, toDateOnlyString, type DateOnlyString, type DateValue } from "./dateValue";
import { Button } from "../button/Button";
import { Popover, PopoverContent, PopoverTrigger } from "../popover/Popover";

/**
 * Props for the desktop-only single-date picker.
 *
 * Inherits the single-date calendar props from react-day-picker, but normalizes
 * the public value contract to Date | YYYY-MM-DD on input and YYYY-MM-DD on output.
 */
type DesktopDatePickerProps = Omit<PropsBase, "disabled"> &
  Omit<PropsSingle, "mode" | "disabled" | "selected" | "onSelect"> & {
    /** Display format used in the trigger and accessibility label. */
    formatStr?: string;
    /** Placeholder shown when no date is selected. */
    placeholder?: string;
    /** Class name forwarded to the calendar content. */
    calendarClassName?: string;
    /** Current value as a native Date or a YYYY-MM-DD string. */
    selected?: DateValue;
    /** Called with a YYYY-MM-DD string when the user selects a date. */
    onSelect?: (date: DateOnlyString | undefined) => void;
    /** Prevents clearing the selection when true. */
    required?: boolean;
    /** Closes the popover immediately after a day is picked. */
    closeOnSelect?: boolean;
    /** Disables the trigger button. */
    disabled?: boolean;
    /** Dates disabled in the calendar. */
    disabledDates?: Matcher | Matcher[];
  };

/**
 * Desktop-only single-date picker rendered in a popover.
 * Use this component when you want the desktop experience regardless of screen size.
 */
const DesktopDatePicker: React.FC<DesktopDatePickerProps> = ({
  formatStr,
  selected,
  placeholder,
  className,
  calendarClassName,
  closeOnSelect = true,
  onSelect,
  onDayClick,
  disabled,
  disabledDates,
  id,
  ...props
}) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const selectedDate = toCalendarDate(selected);

  const handleDayClick: DayEventHandler<React.MouseEvent<Element, MouseEvent>> = (date, modifiers, e) => {
    onDayClick?.(date, modifiers, e);
  };

  const handleSelect: OnSelectHandler<Date | undefined> = date => {
    onSelect?.(toDateOnlyString(date));
    if (closeOnSelect) setIsOpen(false);
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="text"
          className={cn(
            "mtx-flex mtx-h-8 mtx-w-full mtx-items-center mtx-justify-between mtx-whitespace-nowrap mtx-rounded-sm mtx-border mtx-border-input mtx-bg-transparent mtx-ps-3 mtx-pe-1 mtx-py-1.5 mtx-text-xs mtx-ring-offset-background data-[placeholder]:mtx-text-muted-foreground hover:mtx-border hover:mtx-border-primary hover:mtx-bg-transparent focus:mtx-border focus:mtx-border-primary focus:mtx-outline-none focus:mtx-ring focus:mtx-ring-primary-100 disabled:mtx-cursor-not-allowed disabled:mtx-bg-gray-100 disabled:mtx-text-text-300 disabled:mtx-border-gray-100 [&>span]:mtx-line-clamp-1 [&_svg]:disabled:mtx-text-text-300",
            className,
          )}
          data-placeholder={!selectedDate ? "" : undefined}
          aria-label={selectedDate ? `Selected date: ${format(selectedDate, formatStr ?? "yyyy/MM/dd")}` : "Pick a date"}
          aria-haspopup="dialog"
          disabled={disabled}
          type="button"
          id={id}
        >
          {selectedDate ? format(selectedDate, formatStr ?? "yyyy/MM/dd") : <span>{placeholder ?? "Pick a date"}</span>}
          <CalendarIcon className="mtx-mr-2 mtx-ms-auto" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="mtx-w-auto mtx-p-0">
        <Calendar
          defaultMonth={selectedDate}
          startMonth={new Date(2000, 0, 1)}
          endMonth={new Date(new Date().getFullYear() + 2, 11, 31)}
          {...props}
          mode="single"
          selected={selectedDate}
          captionLayout="dropdown-years"
          className={calendarClassName}
          onSelect={handleSelect}
          onDayClick={handleDayClick}
          disabled={disabledDates}
        />
      </PopoverContent>
    </Popover>
  );
};

export { DesktopDatePicker, type DesktopDatePickerProps };
