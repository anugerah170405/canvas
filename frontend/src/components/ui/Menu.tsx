import { Menu as BaseMenu } from "@base-ui/react/menu";
import { Check } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { menuItem, menuPopup } from "./styles";

type ContentProps = Omit<ComponentProps<typeof BaseMenu.Popup>, "className"> & {
  side?: ComponentProps<typeof BaseMenu.Positioner>["side"];
  align?: ComponentProps<typeof BaseMenu.Positioner>["align"];
  sideOffset?: number;
  className?: string;
};

export const Menu = {
  Root: BaseMenu.Root,
  Trigger: BaseMenu.Trigger,
  RadioGroup: BaseMenu.RadioGroup,

  Content({ side = "bottom", align = "start", sideOffset = 6, className, ...props }: ContentProps) {
    return (
      <BaseMenu.Portal>
        <BaseMenu.Positioner side={side} align={align} sideOffset={sideOffset} className="z-50">
          <BaseMenu.Popup className={cn(menuPopup, "min-w-40", className)} {...props} />
        </BaseMenu.Positioner>
      </BaseMenu.Portal>
    );
  },

  RadioItem({
    className,
    children,
    ...props
  }: Omit<ComponentProps<typeof BaseMenu.RadioItem>, "className"> & {
    className?: string;
    children?: ReactNode;
  }) {
    return (
      <BaseMenu.RadioItem
        className={cn(menuItem, "justify-between py-1.5 text-xs data-checked:text-primary", className)}
        {...props}
      >
        <span className="flex flex-1 items-center gap-2 truncate">{children}</span>
        <BaseMenu.RadioItemIndicator className="shrink-0 text-primary">
          <Check size={14} aria-hidden="true" />
        </BaseMenu.RadioItemIndicator>
      </BaseMenu.RadioItem>
    );
  },
};
