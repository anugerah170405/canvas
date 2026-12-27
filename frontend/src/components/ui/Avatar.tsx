import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { focusRing, iconSizes, type IconSize } from "./styles";

type Props = Omit<ComponentProps<typeof BaseAvatar.Root>, "className"> & {
  src?: string;
  fallback: string;
  size?: IconSize;
  className?: string;
};

export function Avatar({ src, fallback, size = "md", className, ...props }: Props) {
  return (
    <BaseAvatar.Root
      className={cn(
        "relative inline-flex shrink-0 select-none items-center justify-center overflow-hidden font-medium focus-visible:z-10",
        focusRing,
        iconSizes[size],
        className,
      )}
      {...props}
    >
      <BaseAvatar.Image src={src} alt="" className="size-full object-cover" />
      <BaseAvatar.Fallback>{fallback}</BaseAvatar.Fallback>
    </BaseAvatar.Root>
  );
}
