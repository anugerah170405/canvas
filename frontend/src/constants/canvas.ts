import { Circle, Diamond, Square, Triangle } from "lucide-react";
import type { Collaborator } from "@/types/canvas";

export const SHAPE_OPTIONS = [
  { id: "rectangle", label: "Rectangle", icon: Square },
  { id: "ellipse", label: "Ellipse", icon: Circle },
  { id: "diamond", label: "Diamond", icon: Diamond },
  { id: "triangle", label: "Triangle", icon: Triangle },
] as const;

export const COMPONENT_CATEGORIES = [
  { value: "all", label: "All Shapes" },
  { value: "basic", label: "Basic Shapes" },
  { value: "flowchart", label: "Flowchart" },
  { value: "uml", label: "UML" },
  { value: "erd", label: "ERD" },
] as const;

export const INITIAL_COLLABORATORS: readonly Collaborator[] = [
  { id: "1", name: "Alex Morgan", color: "#2563EB" },
  { id: "2", name: "Sarah Wilson", color: "#DB2777" },
  { id: "3", name: "John Smith", color: "#16A34A" },
  { id: "4", name: "Emma Davis", color: "#EA580C" },
];


export const COMPONENT_SECTIONS = [
  { id: "basic", title: "Basic Shapes", items: SHAPE_OPTIONS },
  { id: "flowchart", title: "Flowchart", items: SHAPE_OPTIONS },
  // nanti UML, ERD tinggal tambah baris di sini
] as const;