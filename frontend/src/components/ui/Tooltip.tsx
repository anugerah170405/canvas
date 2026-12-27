import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import type { ComponentProps, ReactElement, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { popupSurface } from "./styles";

export function TooltipProvider(props: ComponentProps<typeof BaseTooltip.Provider>) {
  return <BaseTooltip.Provider delay={400} closeDelay={0} {...props} />;
}

export type TooltipProps = {
  content?: ReactNode;
  children: ReactElement;
  side?: ComponentProps<typeof BaseTooltip.Positioner>["side"];
  className?: string;
};

export function Tooltip({ content, children, side = "top", className }: TooltipProps) {
  if (!content) return children;

  return (
    <BaseTooltip.Root>
      <BaseTooltip.Trigger render={children} />
      <BaseTooltip.Portal>
        <BaseTooltip.Positioner side={side} sideOffset={8} className="z-50">
          <BaseTooltip.Popup
            className={cn(
              popupSurface,
              "rounded-lg px-2 py-1 text-xs font-medium text-foreground",
              className,
            )}
          >
            {content}
          </BaseTooltip.Popup>
        </BaseTooltip.Positioner>
      </BaseTooltip.Portal>
    </BaseTooltip.Root>
  );
}
