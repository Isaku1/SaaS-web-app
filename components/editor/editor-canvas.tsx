"use client";

import { useEffect, useRef } from "react";
import { Layer, Rect, Stage, Text, Transformer } from "react-konva";
import type Konva from "konva";
import { CanvasImage } from "./canvas-image";
import type { CanvasElement, ProjectState } from "./types";

type Props = {
  project: ProjectState;
  onSelect: (id?: string) => void;
  onElementChange: (element: CanvasElement) => void;
  stageRef: React.RefObject<Konva.Stage | null>;
};

export function EditorCanvas({ project, onSelect, onElementChange, stageRef }: Props) {
  const transformerRef = useRef<Konva.Transformer>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const transformer = transformerRef.current;
    if (!stage || !transformer || !project.selectedId) {
      transformer?.nodes([]);
      return;
    }

    const selectedNode = stage.findOne(`#${project.selectedId}`);
    transformer.nodes(selectedNode ? [selectedNode] : []);
    transformer.getLayer()?.batchDraw();
  }, [project.selectedId, stageRef, project.elements]);

  return (
    <div className="grid min-h-[520px] place-items-center overflow-auto rounded-[2rem] bg-muted p-4 shadow-inner md:p-8">
      <Stage
        ref={stageRef}
        width={720}
        height={540}
        className="rounded-[1.5rem] bg-white shadow-soft"
        onMouseDown={(event) => {
          if (event.target === event.target.getStage()) onSelect(undefined);
        }}
        onTouchStart={(event) => {
          if (event.target === event.target.getStage()) onSelect(undefined);
        }}
      >
        <Layer>
          <Rect width={720} height={540} fill={project.background} />
          {project.elements.map((element) => {
            if (element.type === "text") {
              return (
                <Text
                  key={element.id}
                  id={element.id}
                  text={element.text}
                  x={element.x}
                  y={element.y}
                  width={element.width}
                  height={element.height}
                  fontSize={element.fontSize}
                  fill={element.fill}
                  fontStyle="600"
                  fontFamily="Inter"
                  draggable
                  onClick={() => onSelect(element.id)}
                  onTap={() => onSelect(element.id)}
                  onDblClick={() => onSelect(element.id)}
                  onDragEnd={(event) =>
                    onElementChange({ ...element, x: event.target.x(), y: event.target.y() })
                  }
                  onTransformEnd={(event) => {
                    const node = event.target;
                    onElementChange({
                      ...element,
                      x: node.x(),
                      y: node.y(),
                      width: Math.max(80, element.width * node.scaleX()),
                      height: Math.max(36, element.height * node.scaleY())
                    });
                    node.scaleX(1);
                    node.scaleY(1);
                  }}
                />
              );
            }

            if (element.type === "shape") {
              return (
                <Rect
                  key={element.id}
                  id={element.id}
                  x={element.x}
                  y={element.y}
                  width={element.width}
                  height={element.height}
                  fill={element.fill}
                  cornerRadius={element.radius}
                  draggable
                  onClick={() => onSelect(element.id)}
                  onTap={() => onSelect(element.id)}
                  onDragEnd={(event) =>
                    onElementChange({ ...element, x: event.target.x(), y: event.target.y() })
                  }
                  onTransformEnd={(event) => {
                    const node = event.target;
                    onElementChange({
                      ...element,
                      x: node.x(),
                      y: node.y(),
                      width: Math.max(30, element.width * node.scaleX()),
                      height: Math.max(30, element.height * node.scaleY())
                    });
                    node.scaleX(1);
                    node.scaleY(1);
                  }}
                />
              );
            }

            return (
              <CanvasImage
                key={element.id}
                element={element}
                isSelected={project.selectedId === element.id}
                onSelect={() => onSelect(element.id)}
                onChange={onElementChange}
              />
            );
          })}
          <Transformer
            ref={transformerRef}
            borderStroke="#007aff"
            anchorFill="#ffffff"
            anchorStroke="#007aff"
            anchorSize={10}
            rotateEnabled
          />
        </Layer>
      </Stage>
    </div>
  );
}
