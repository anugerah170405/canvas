import { Button as BaseButton } from "@base-ui/react/button";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import {
  buttonBase,
  buttonVariants,
  iconSizes,
  type ButtonVariant,
  type IconSize,
} from "./styles";

type Props = Omit<ComponentProps<typeof BaseButton>, "className"> & {
  "aria-label": string;
  variant?: ButtonVariant;
  size?: IconSize;
  className?: string;
};

export function IconButton({
  variant = "ghost",
  size = "md",
  type = "button",
  className,
  ...props
}: Props) {
  return (
    <BaseButton
      type={type}
      className={cn(buttonBase, buttonVariants[variant], iconSizes[size], className)}
      {...props}
    />
  );
}
