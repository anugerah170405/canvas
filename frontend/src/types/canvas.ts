import type { COMPONENT_CATEGORIES, SHAPE_OPTIONS } from "@/constants/canvas";

export type CanvasTool = "select" | "hand" | "shape" | "component" | "text" | "line";

export type ShapeOption = (typeof SHAPE_OPTIONS)[number];
export type ShapeType = ShapeOption["id"];

export type ComponentCategory = (typeof COMPONENT_CATEGORIES)[number];
export type ComponentCategoryId = ComponentCategory["value"];

export interface Collaborator {
  id: string;
  name: string;
  avatar?: string;
  color: string;
}
