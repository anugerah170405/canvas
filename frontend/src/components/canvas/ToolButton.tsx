import { Toolbar } from "@base-ui/react/toolbar";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Tooltip, type TooltipProps } from "@/components/ui/Tooltip";
import { focusRing } from "@/components/ui/styles";

export type ToolButtonProps = Omit<ComponentProps<typeof Toolbar.Button>, "className"> & {
  selected?: boolean;
  tooltip?: ReactNode;
  tooltipSide?: TooltipProps["side"];
  className?: string;
};

export function ToolButton({
  selected,
  tooltip,
  tooltipSide = "right",
  className,
  ...props
}: ToolButtonProps) {
  const button = (
    <Toolbar.Button
      type="button"
      aria-pressed={selected}
      data-pressed={selected ? "" : undefined}
      className={cn(
        "inline-flex h-8 min-w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-xs text-foreground transition-colors hover:bg-surface-active data-pressed:bg-primary data-pressed:text-primary-foreground data-pressed:hover:bg-primary-hover data-disabled:pointer-events-none data-disabled:opacity-50",
        focusRing,
        className,
      )}
      {...props}
    />
  );

  return tooltip ? (
    <Tooltip content={tooltip} side={tooltipSide}>
      {button}
    </Tooltip>
  ) : (
    button
  );
}
