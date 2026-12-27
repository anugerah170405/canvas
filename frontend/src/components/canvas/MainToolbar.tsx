import {
  Component,
  Hand,
  MousePointer2,
  Redo2,
  Search,
  SplinePointer,
  Type,
  Undo2,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import { Dropdown } from "@/components/ui/Dropdown";
import { Menu } from "@/components/ui/Menu";
import { Popover } from "@/components/ui/Popover";
import { TextField } from "@/components/ui/TextField";
import { Tooltip } from "@/components/ui/Tooltip";
import { COMPONENT_CATEGORIES, COMPONENT_SECTIONS, SHAPE_OPTIONS } from "@/constants/canvas";
import type { CanvasTool, ComponentCategoryId, ShapeOption } from "@/types/canvas";
import { FloatingToolbar } from "./FloatingToolbar";
import { ToolButton } from "./ToolButton";
import ComponentItem from "./ComponentItem";
import { CollapsiblePanel } from "../ui/CollapsiblePanel";

type Props = {
  activeTool: CanvasTool;
  onToolChange: (tool: CanvasTool) => void;
  selectedShape: ShapeOption;
  onShapeChange: (shape: ShapeOption) => void;
};

type SimpleTool = {
  id: CanvasTool;
  label: string;
  tooltip: string;
  icon: LucideIcon;
};

const NAVIGATION_TOOLS: readonly SimpleTool[] = [
  { id: "select", label: "Select", tooltip: "Select (V)", icon: MousePointer2 },
  { id: "hand", label: "Hand", tooltip: "Pan (H)", icon: Hand },
];

const MAIN_TOOLS: readonly SimpleTool[] = [
  { id: "text", label: "Text", tooltip: "Text (T)", icon: Type },
  { id: "line", label: "Line", tooltip: "Line (L)", icon: SplinePointer },
];

const POPUP_POSITION = { side: "right", align: "center", sideOffset: 12 } as const;

export function MainToolbar({
  activeTool,
  onToolChange,
  selectedShape,
  onShapeChange,
}: Props) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<ComponentCategoryId>("basic");

  const ShapeIcon = selectedShape.icon;
  const shapeLabel = `Shape: ${selectedShape.label}`;

  const toolProps = (tool: CanvasTool) => ({
    selected: activeTool === tool,
    onClick: () => onToolChange(tool),
  });

  const renderSimpleTool = ({ id, label, tooltip, icon: Icon }: SimpleTool) => (
    <ToolButton key={id} aria-label={label} tooltip={tooltip} {...toolProps(id)}>
      <Icon size={16} />
    </ToolButton>
  );

  return (
    <FloatingToolbar orientation="vertical" aria-label="Canvas tools">
      <FloatingToolbar.Group aria-label="Navigation">
        {NAVIGATION_TOOLS.map(renderSimpleTool)}
      </FloatingToolbar.Group>

      <FloatingToolbar.Group aria-label="Drawing">
        <Menu.Root modal={false}>
          <Tooltip content={shapeLabel} side="right">
            <Menu.Trigger render={<ToolButton aria-label={shapeLabel} {...toolProps("shape")} />}>
              <ShapeIcon size={16} />
            </Menu.Trigger>
          </Tooltip>
          <Menu.Content {...POPUP_POSITION}>
            <Menu.RadioGroup
              value={selectedShape.id}
              onValueChange={(value) => {
                const next = SHAPE_OPTIONS.find((s) => s.id === value);
                if (next) onShapeChange(next);
              }}
            >
              {SHAPE_OPTIONS.map(({ id, label, icon: Icon }) => (
                <Menu.RadioItem key={id} value={id}>
                  <Icon size={14} />
                  <span>{label}</span>
                </Menu.RadioItem>
              ))}
            </Menu.RadioGroup>
          </Menu.Content>
        </Menu.Root>

        <Popover.Root>
          <Tooltip content="Components" side="right">
            <Popover.Trigger
              render={<ToolButton aria-label="Components" {...toolProps("component")} />}
            >
              <Component size={16} />
            </Popover.Trigger>
          </Tooltip>
          <Popover.Content {...POPUP_POSITION}>
            <div className="flex h-96 w-48 flex-col gap-2">
              <TextField
                variant="filled"
                placeholder="Search component"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                left={<Search size={14} />}
              />
              <Dropdown
                variant="filled"
                aria-label="Component category"
                value={selectedCategory}
                onValueChange={setSelectedCategory}
                options={COMPONENT_CATEGORIES}
              />

              <div className="overflow-y-auto">
                {COMPONENT_SECTIONS.map((section) => (
                  <CollapsiblePanel key={section.id} title={section.title} defaultOpen>
                    <div className="grid grid-cols-[repeat(auto-fill,minmax(2rem,1fr))] gap-1 pt-1">
                      {section.items.map(({ id, label, icon: Icon }) => (
                        <ComponentItem key={id} label={label}>
                          <Icon size={16} />
                        </ComponentItem>
                      ))}
                    </div>
                  </CollapsiblePanel>
                ))}
              </div>

            </div>
          </Popover.Content>
        </Popover.Root>

        {MAIN_TOOLS.map(renderSimpleTool)}
      </FloatingToolbar.Group>

      <FloatingToolbar.Group aria-label="History">
        <ToolButton aria-label="Undo" tooltip="Undo" disabled>
          <Undo2 size={16} />
        </ToolButton>
        <ToolButton aria-label="Redo" tooltip="Redo">
          <Redo2 size={16} />
        </ToolButton>
      </FloatingToolbar.Group>
    </FloatingToolbar>
  );
}
