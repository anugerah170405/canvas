export const focusRing =
  "outline-none focus-visible:outline-2 focus-visible:outline-primary";

export const popupSurface =
  "origin-(--transform-origin) border border-border bg-surface shadow-md outline-none transition-[opacity,scale] data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0";

export const menuPopup = `${popupSurface} rounded-xl p-1`;

export const menuItem =
  "flex w-full cursor-pointer select-none items-center gap-2 rounded-lg px-2 text-foreground outline-none transition-colors data-highlighted:bg-surface-hover data-disabled:pointer-events-none data-disabled:opacity-50";

export const controlSizes = {
  sm: "h-8 gap-2 rounded-lg px-2.5 text-xs",
  md: "h-9 gap-2.5 rounded-lg px-3 text-sm",
  lg: "h-11 gap-3 rounded-xl px-3.5 text-base",
} as const;

export const iconSizes = {
  sm: "size-6 rounded-lg text-[10px]",
  md: "size-8 rounded-lg text-xs",
  lg: "size-9 rounded-lg text-sm",
} as const;

export const fieldVariants = {
  default: "border-border bg-surface",
  filled: "border-transparent bg-surface-hover",
  outline: "border-border bg-transparent",
} as const;

export const buttonBase =
  `inline-flex shrink-0 cursor-pointer items-center justify-center font-medium transition-colors disabled:pointer-events-none disabled:opacity-50 ${focusRing}`;

export const buttonVariants = {
  primary: "bg-primary text-primary-foreground hover:bg-primary-hover",
  secondary: "bg-surface-hover text-foreground hover:bg-surface-active",
  outline: "border border-border text-foreground hover:bg-surface-hover",
  ghost: "text-foreground hover:bg-surface-hover",
} as const;

export type ControlSize = keyof typeof controlSizes;
export type IconSize = keyof typeof iconSizes;
export type FieldVariant = keyof typeof fieldVariants;
export type ButtonVariant = keyof typeof buttonVariants;
