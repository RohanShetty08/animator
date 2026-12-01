//# sourceMappingURL=render.mjs.map
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import {
  setDrawing as set_drawing,
  setSpeed as set_speed,
  resetClock as reset_clock,
} from "./canvas.mjs";
import {
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  divideFloat,
} from "./gleam.mjs";
import * as $shape from "./shape.mjs";
import { Circle, ColorLine, Curve, Line, Point } from "./shape.mjs";
import { sin, cos } from "./trig_ffi.mjs";

export { reset_clock, set_drawing, set_speed };

export class RenderPath extends $CustomType {
  constructor(points, thickness, color, start, end) {
    super();
    this.points = points;
    this.thickness = thickness;
    this.color = color;
    this.start = start;
    this.end = end;
  }
}
export const RenderPath$RenderPath = (points, thickness, color, start, end) =>
  new RenderPath(points, thickness, color, start, end);
export const RenderPath$isRenderPath = (value) => value instanceof RenderPath;
export const RenderPath$RenderPath$points = (value) => value.points;
export const RenderPath$RenderPath$0 = (value) => value.points;
export const RenderPath$RenderPath$thickness = (value) => value.thickness;
export const RenderPath$RenderPath$1 = (value) => value.thickness;
export const RenderPath$RenderPath$color = (value) => value.color;
export const RenderPath$RenderPath$2 = (value) => value.color;
export const RenderPath$RenderPath$start = (value) => value.start;
export const RenderPath$RenderPath$3 = (value) => value.start;
export const RenderPath$RenderPath$end = (value) => value.end;
export const RenderPath$RenderPath$4 = (value) => value.end;

const circle_samples = 64;

const tau = 6.283185307179586;

const curve_samples = 48;

function indices_loop(loop$i, loop$acc) {
  while (true) {
    let i = loop$i;
    let acc = loop$acc;
    let $ = i < 0;
    if ($) {
      return acc;
    } else {
      loop$i = i - 1;
      loop$acc = listPrepend(i, acc);
    }
  }
}

function indices(n) {
  return indices_loop(n, $List$Empty$const);
}

function circle_points(center, radius) {
  return $list.map(
    indices(circle_samples),
    (i) => {
      let angle = divideFloat(
        (tau * $int.to_float(i)),
        $int.to_float(circle_samples)
      );
      return new Point(
        center.x + (radius * cos(angle)),
        center.y + (radius * sin(angle)),
      );
    },
  );
}

function bezier_points(a, control, b) {
  return $list.map(
    indices(curve_samples),
    (i) => {
      let t = divideFloat($int.to_float(i), $int.to_float(curve_samples));
      let s = 1.0 - t;
      let wa = s * s;
      let wc = (2.0 * s) * t;
      let wb = t * t;
      return new Point(
        ((wa * a.x) + (wc * control.x)) + (wb * b.x),
        ((wa * a.y) + (wc * control.y)) + (wb * b.y),
      );
    },
  );
}

/**
 * Render a path. Plain Lines use the given default color; the extension
 * shapes carry their own color.
 */
export function render_path(path, color) {
  let _block;
  let $1 = path.shape;
  if ($1 instanceof Line) {
    let a = $1.start;
    let b = $1.end;
    _block = [listPrepend(a, listPrepend(b, $List$Empty$const)), color];
  } else if ($1 instanceof ColorLine) {
    let a = $1.start;
    let b = $1.end;
    let c = $1.color;
    _block = [listPrepend(a, listPrepend(b, $List$Empty$const)), c];
  } else if ($1 instanceof Curve) {
    let a = $1.start;
    let control = $1.control;
    let b = $1.end;
    let c = $1.color;
    _block = [bezier_points(a, control, b), c];
  } else {
    let center = $1.center;
    let radius = $1.radius;
    let c = $1.color;
    _block = [circle_points(center, radius), c];
  }
  let $ = _block;
  let points = $[0];
  let color$1 = $[1];
  return new RenderPath(points, path.thickness, color$1, path.start, path.end);
}
