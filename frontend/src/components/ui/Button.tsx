import { Button as BaseButton } from "@base-ui/react/button";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import {
  buttonBase,
  buttonVariants,
  controlSizes,
  type ButtonVariant,
  type ControlSize,
} from "./styles";

type Props = Omit<ComponentProps<typeof BaseButton>, "className"> & {
  variant?: ButtonVariant;
  size?: ControlSize;
  className?: string;
};

export function Button({
  variant = "ghost",
  size = "sm",
  type = "button",
  className,
  ...props
}: Props) {
  return (
    <BaseButton
      type={type}
      className={cn(buttonBase, buttonVariants[variant], controlSizes[size], className)}
      {...props}
    />
  );
}
