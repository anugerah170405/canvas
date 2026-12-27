import { Select as BaseSelect } from "@base-ui/react/select";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";
import {
  controlSizes,
  fieldVariants,
  menuItem,
  menuPopup,
  type ControlSize,
  type FieldVariant,
} from "./styles";

export type DropdownOption<T extends string = string> = {
  value: T;
  label: string;
  disabled?: boolean;
};

type Props<T extends string> = {
  value: T;
  onValueChange: (value: NoInfer<T>) => void;
  options: readonly DropdownOption<T>[];
  placeholder?: string;
  variant?: FieldVariant;
  size?: ControlSize;
  disabled?: boolean;
  "aria-label"?: string;
  className?: string;
};

const itemSizes: Record<ControlSize, string> = {
  sm: "py-1.5 text-xs",
  md: "py-2 text-sm",
  lg: "py-2.5 text-base",
};

export function Dropdown<T extends string>({
  value,
  onValueChange,
  options,
  placeholder = "Select...",
  variant = "default",
  size = "sm",
  disabled,
  "aria-label": ariaLabel,
  className,
}: Props<T>) {
  return (
    <BaseSelect.Root
      value={value}
      items={options}
      disabled={disabled}
      modal={false}
      onValueChange={(next) => {
        if (next !== null) onValueChange(next as T);
      }}
    >
      <BaseSelect.Trigger
        aria-label={ariaLabel}
        className={cn(
          "group flex w-full cursor-pointer shrink-0 items-center border text-foreground outline-none transition-colors focus-visible:border-primary data-popup-open:border-primary data-disabled:cursor-not-allowed data-disabled:opacity-50",
          fieldVariants[variant],
          controlSizes[size],
          className,
        )}
      >
        <BaseSelect.Value placeholder={placeholder} className="min-w-0 flex-1 truncate text-left" />
        <BaseSelect.Icon className="shrink-0 text-muted transition-transform group-data-popup-open:rotate-180">
          <ChevronDown size={14} aria-hidden="true" />
        </BaseSelect.Icon>
      </BaseSelect.Trigger>

      <BaseSelect.Portal>
        <BaseSelect.Positioner side="bottom" align="start" sideOffset={4} alignItemWithTrigger={false} className="z-50">
          <BaseSelect.Popup className={cn(menuPopup, "w-(--anchor-width)")}>
            <BaseSelect.List>
              {options.map((option) => (
                <BaseSelect.Item
                  key={option.value}
                  value={option.value}
                  disabled={option.disabled}
                  className={cn(menuItem, "justify-between data-selected:text-primary", itemSizes[size])}
                >
                  <BaseSelect.ItemText className="truncate">{option.label}</BaseSelect.ItemText>
                  <BaseSelect.ItemIndicator className="shrink-0 text-primary">
                    <Check size={14} aria-hidden="true" />
                  </BaseSelect.ItemIndicator>
                </BaseSelect.Item>
              ))}
            </BaseSelect.List>
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    </BaseSelect.Root>
  );
}
