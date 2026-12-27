import { Popover as BasePopover } from "@base-ui/react/popover";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { popupSurface } from "./styles";

type ContentProps = Omit<ComponentProps<typeof BasePopover.Popup>, "className"> & {
  side?: ComponentProps<typeof BasePopover.Positioner>["side"];
  align?: ComponentProps<typeof BasePopover.Positioner>["align"];
  sideOffset?: number;
  className?: string;
};

export const Popover = {
  Root: BasePopover.Root,
  Trigger: BasePopover.Trigger,
  Content({
    side = "bottom",
    align = "center",
    sideOffset = 8,
    className,
    ...props
  }: ContentProps) {
    return (
      <BasePopover.Portal>
        <BasePopover.Positioner side={side} align={align} sideOffset={sideOffset} className="z-50">
          <BasePopover.Popup
            className={cn(popupSurface, "min-w-40 rounded-xl p-1.5 text-xs", className)}
            {...props}
          />
        </BasePopover.Positioner>
      </BasePopover.Portal>
    );
  },
};
