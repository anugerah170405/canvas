import { Input as BaseInput } from "@base-ui/react/input";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import {
  controlSizes,
  fieldVariants,
  type ControlSize,
  type FieldVariant,
} from "./styles";

type Props = Omit<ComponentProps<typeof BaseInput>, "className" | "size"> & {
  variant?: FieldVariant;
  size?: ControlSize;
  left?: ReactNode;
  right?: ReactNode;
  className?: string;
};

export function TextField({
  variant = "default",
  size = "sm",
  left,
  right,
  className,
  disabled,
  ...props
}: Props) {
  return (
    <div
      className={cn(
        "flex w-full items-center border transition-colors focus-within:border-primary shrink-0",
        fieldVariants[variant],
        controlSizes[size],
        disabled && "cursor-not-allowed opacity-50",
        className,
      )}
    >
      {left && <span className="shrink-0 text-muted">{left}</span>}
      <BaseInput
        disabled={disabled}
        className="min-w-0 flex-1 bg-transparent text-foreground outline-none placeholder:text-muted disabled:cursor-not-allowed"
        {...props}
      />
      {right && <span className="shrink-0 text-muted">{right}</span>}
    </div>
  );
}
