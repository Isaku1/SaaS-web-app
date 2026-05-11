"use client";

import { Image as KonvaImage } from "react-konva";
import useImage from "use-image";
import type { CanvasElement } from "./types";

type Props = {
  element: Extract<CanvasElement, { type: "image" }>;
  isSelected: boolean;
  onSelect: () => void;
  onChange: (element: CanvasElement) => void;
};

export function CanvasImage({ element, onSelect, onChange }: Props) {
  const [image] = useImage(element.src, "anonymous");

  return (
    <KonvaImage
      id={element.id}
      image={image}
      x={element.x}
      y={element.y}
      width={element.width}
      height={element.height}
      draggable
      onClick={onSelect}
      onTap={onSelect}
      onDragEnd={(event) =>
        onChange({ ...element, x: event.target.x(), y: event.target.y() })
      }
      onTransformEnd={(event) => {
        const node = event.target;
        onChange({
          ...element,
          x: node.x(),
          y: node.y(),
          width: Math.max(40, node.width() * node.scaleX()),
          height: Math.max(40, node.height() * node.scaleY())
        });
        node.scaleX(1);
        node.scaleY(1);
      }}
    />
  );
}
