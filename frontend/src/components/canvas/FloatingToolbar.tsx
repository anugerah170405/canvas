import { Toolbar } from "@base-ui/react/toolbar";
import {
  Children,
  createContext,
  Fragment,
  isValidElement,
  useContext,
  type ComponentProps,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";

type Orientation = "horizontal" | "vertical";

const OrientationContext = createContext<Orientation>("horizontal");

type Props = {
  orientation?: Orientation;
  "aria-label"?: string;
  className?: string;
  children?: ReactNode;
};

type GroupProps = Omit<ComponentProps<typeof Toolbar.Group>, "className"> & {
  className?: string;
};

function FloatingToolbarGroup({ className, ...props }: GroupProps) {
  const orientation = useContext(OrientationContext);
  return (
    <Toolbar.Group
      className={cn(
        "flex gap-1",
        orientation === "vertical" ? "flex-col" : "items-center",
        className,
      )}
      {...props}
    />
  );
}

export function FloatingToolbar({
  orientation = "horizontal",
  "aria-label": ariaLabel,
  className,
  children,
}: Props) {
  const items = Children.toArray(children);
  const vertical = orientation === "vertical";

  return (
    <OrientationContext.Provider value={orientation}>
      <Toolbar.Root
        orientation={orientation}
        aria-label={ariaLabel}
        className={cn(
          "inline-flex items-center gap-2 rounded-xl border border-border bg-surface p-1 shadow-xs",
          vertical ? "flex-col" : "flex-row",
          className,
        )}
      >
        {items.map((child, index) => (
          <Fragment key={isValidElement(child) && child.key !== null ? child.key : index}>
            {index > 0 && (
              <Toolbar.Separator
                className={cn("shrink-0 bg-border", vertical ? "h-px w-4" : "h-4 w-px")}
              />
            )}
            {child}
          </Fragment>
        ))}
      </Toolbar.Root>
    </OrientationContext.Provider>
  );
}

FloatingToolbar.Group = FloatingToolbarGroup;
