import { type ReactNode } from 'react'
import { Tooltip } from '../ui/Tooltip';
import { cn } from '@/lib/cn';
import { focusRing } from '../ui/styles';

type Props = {
    label: string;
    children: ReactNode;
    onClick?: () => void;
    className?: string;
}

export default function ComponentItem({ label, children, onClick, className }: Props) {
    return (
        <Tooltip content={label} side='top'>
            <button aria-label={label}
                onClick={onClick}
                className={cn(
                    "flex aspect-square w-full cursor-pointer items-center justify-center rounded-lg text-foreground transition-colors hover:bg-surface-hover active:bg-surface-active",
                    focusRing,
                    className
                )}
            >
                {children}
            </button>
        </Tooltip>
    )
}