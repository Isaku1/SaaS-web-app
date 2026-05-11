export type CanvasElement =
  | {
      id: string;
      type: "text";
      text: string;
      x: number;
      y: number;
      width: number;
      height: number;
      fontSize: number;
      fill: string;
    }
  | {
      id: string;
      type: "image";
      src: string;
      x: number;
      y: number;
      width: number;
      height: number;
    }
  | {
      id: string;
      type: "shape";
      x: number;
      y: number;
      width: number;
      height: number;
      fill: string;
      radius: number;
    };

export type ProjectState = {
  title: string;
  background: string;
  elements: CanvasElement[];
  selectedId?: string;
};
