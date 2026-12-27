import { Collapsible } from "@base-ui/react/collapsible";
import { ChevronDown } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { focusRing } from "./styles";

type Props = Omit<ComponentProps<typeof Collapsible.Root>, "className" | "children"> & {
    title: ReactNode;
    children: ReactNode;
    className?: string;
};

export function CollapsiblePanel({ title, children, className, ...props }: Props) {
    return (
        <Collapsible.Root className={className} {...props}>
            <Collapsible.Trigger
                className={cn(
                    "group flex w-full cursor-pointer select-none items-center rounded-lg px-2 py-1 text-xs font-medium text-foreground transition-colors hover:bg-surface-hover",
                    focusRing,
                )}
            >
                <span className="truncate">{title}</span>
                <ChevronDown
                    size={14}
                    aria-hidden="true"
                    className="ml-auto shrink-0 transition-transform duration-150 group-data-panel-open:rotate-180"
                />
            </Collapsible.Trigger>

            <Collapsible.Panel className="flex h-(--collapsible-panel-height) flex-col justify-end overflow-hidden transition-[height,opacity] duration-150 ease-out [&[hidden]:not([hidden='until-found'])]:hidden data-starting-style:h-0 data-starting-style:opacity-0 data-ending-style:h-0 data-ending-style:opacity-0">
                {children}
            </Collapsible.Panel>
        </Collapsible.Root>
    );
}