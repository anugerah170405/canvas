import { Toolbar } from "@base-ui/react/toolbar";
import {
  Background,
  BackgroundVariant,
  Panel,
  ReactFlow,
  useReactFlow,
  useViewport,
} from "@xyflow/react";
import {
  ArrowLeft,
  CloudCheck,
  Maximize,
  Minus,
  Moon,
  Plus,
  Share2,
  Sun,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Tooltip } from "@/components/ui/Tooltip";
import { INITIAL_COLLABORATORS, SHAPE_OPTIONS } from "@/constants/canvas";
import { useTheme } from "@/hooks/useTheme";
import type { CanvasTool, ShapeOption } from "@/types/canvas";
import { CollaboratorStack } from "./CollaboratorStack";
import { MainToolbar } from "./MainToolbar";
import { FloatingToolbar } from "./FloatingToolbar";
import { ToolButton } from "./ToolButton";

export function CanvasWorkspace() {
  const { resolvedTheme, setTheme } = useTheme();
  const { zoomIn, zoomOut, zoomTo, fitView } = useReactFlow();
  const { zoom } = useViewport();

  const [activeTool, setActiveTool] = useState<CanvasTool>("select");
  const [selectedShape, setSelectedShape] = useState<ShapeOption>(SHAPE_OPTIONS[0]);

  const toggleTheme = () => setTheme(resolvedTheme === "light" ? "dark" : "light");

  return (
    <div className="h-screen w-screen bg-canvas">
      <ReactFlow
        forceColorMode={resolvedTheme}
        proOptions={{ hideAttribution: true }}
        panOnScroll
        panOnDrag={activeTool === "hand"}
        selectionOnDrag={activeTool === "select"}
      >
        <Background
          variant={BackgroundVariant.Dots}
          color="var(--canvas-dots)"
          bgColor="var(--canvas)"
          gap={8}
          size={1}
        />

        <Panel position="top-left">
          <FloatingToolbar aria-label="Document">
            <ToolButton aria-label="Back" tooltip="Back" tooltipSide="bottom">
              <ArrowLeft size={16} />
            </ToolButton>
            <span className="px-1 text-xs font-medium text-foreground">Untitled</span>
            <Tooltip content="Saved" side="bottom">
              <span className="inline-flex size-8 items-center justify-center text-muted">
                <CloudCheck size={16} />
              </span>
            </Tooltip>
          </FloatingToolbar>
        </Panel>

        <Panel position="top-right">
          <FloatingToolbar aria-label="Collaboration">
            <CollaboratorStack collaborators={INITIAL_COLLABORATORS} />
            <Toolbar.Button render={<Button variant="primary" />}>
              <Share2 size={14} />
              Share
            </Toolbar.Button>
          </FloatingToolbar>
        </Panel>

        <Panel position="center-left">
          <MainToolbar
            activeTool={activeTool}
            onToolChange={setActiveTool}
            selectedShape={selectedShape}
            onShapeChange={setSelectedShape}
          />
        </Panel>

        <Panel position="bottom-right">
          <FloatingToolbar aria-label="Zoom">
            <FloatingToolbar.Group>
              <ToolButton aria-label="Zoom out" tooltip="Zoom out" tooltipSide="top" onClick={() => zoomOut()}>
                <Minus size={16} />
              </ToolButton>
              <ToolButton
                tooltip="Reset zoom"
                tooltipSide="top"
                className="px-2.5 font-medium"
                onClick={() => zoomTo(1)}
              >
                {Math.round(zoom * 100)}%
              </ToolButton>
              <ToolButton aria-label="Zoom in" tooltip="Zoom in" tooltipSide="top" onClick={() => zoomIn()}>
                <Plus size={16} />
              </ToolButton>
            </FloatingToolbar.Group>
            <ToolButton aria-label="Fit view" tooltip="Fit view" tooltipSide="top" onClick={() => fitView()}>
              <Maximize size={16} />
            </ToolButton>
          </FloatingToolbar>
        </Panel>

        <Panel position="bottom-left">
          <FloatingToolbar aria-label="Theme">
            <ToolButton
              aria-label="Toggle theme"
              tooltip={resolvedTheme === "light" ? "Dark mode" : "Light mode"}
              tooltipSide="top"
              onClick={toggleTheme}
            >
              {resolvedTheme === "light" ? <Sun size={16} /> : <Moon size={16} />}
            </ToolButton>
          </FloatingToolbar>
        </Panel>
      </ReactFlow>
    </div>
  );
}
