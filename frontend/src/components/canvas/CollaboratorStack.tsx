import { Avatar } from "@/components/ui/Avatar";
import { IconButton } from "@/components/ui/IconButton";
import { Popover } from "@/components/ui/Popover";
import { Tooltip } from "@/components/ui/Tooltip";
import { menuItem } from "@/components/ui/styles";
import type { Collaborator } from "@/types/canvas";

type Props = {
  collaborators: readonly Collaborator[];
  max?: number;
  onSelect?: (collaborator: Collaborator) => void;
};

export function CollaboratorStack({ collaborators, max = 3, onSelect }: Props) {
  const visible = collaborators.slice(0, max);
  const hidden = collaborators.slice(max);

  return (
    <div className="flex items-center -space-x-2.5">
      {visible.map((user) => (
        <Tooltip key={user.id} content={user.name} side="bottom">
          <Avatar
            render={<button type="button" />}
            src={user.avatar}
            fallback={user.name.charAt(0).toUpperCase()}
            aria-label={user.name}
            onClick={() => onSelect?.(user)}
            style={{ backgroundColor: user.color }}
            className="cursor-pointer border-2 border-surface text-white hover:z-10"
          />
        </Tooltip>
      ))}

      {hidden.length > 0 && (
        <Popover.Root>
          <Tooltip content={`${hidden.length} more collaborators`} side="bottom">
            <Popover.Trigger
              render={
                <IconButton
                  variant="secondary"
                  aria-label={`${hidden.length} more collaborators`}
                  className="relative border-2 border-surface hover:z-10"
                />
              }
            >
              +{hidden.length}
            </Popover.Trigger>
          </Tooltip>
          <Popover.Content side="bottom" align="end">
            {hidden.map((user) => (
              <button
                key={user.id}
                type="button"
                onClick={() => onSelect?.(user)}
                className={`${menuItem} py-1.5 text-left text-xs hover:bg-surface-hover`}
              >
                <Avatar
                  size="sm"
                  src={user.avatar}
                  fallback={user.name.charAt(0).toUpperCase()}
                  style={{ backgroundColor: user.color }}
                  className="text-white"
                />
                <span className="truncate">{user.name}</span>
              </button>
            ))}
          </Popover.Content>
        </Popover.Root>
      )}
    </div>
  );
}
