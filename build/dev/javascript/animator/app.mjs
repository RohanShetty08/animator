//# sourceMappingURL=app.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $option from "../gleam_stdlib/gleam/option.mjs";
import { Some, Option$None$const } from "../gleam_stdlib/gleam/option.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $keyed from "../lustre/lustre/element/keyed.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $data from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import {
  Ok,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
  isEqual,
} from "./gleam.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";

const FILEPATH = "src/app.gleam";

export class Model extends $CustomType {
  constructor(source, library, menu_version, code_open, paths, error, shape_slider, speed, paused) {
    super();
    this.source = source;
    this.library = library;
    this.menu_version = menu_version;
    this.code_open = code_open;
    this.paths = paths;
    this.error = error;
    this.shape_slider = shape_slider;
    this.speed = speed;
    this.paused = paused;
  }
}
export const Model$Model = (source, library, menu_version, code_open, paths, error, shape_slider, speed, paused) =>
  new Model(source,
  library,
  menu_version,
  code_open,
  paths,
  error,
  shape_slider,
  speed,
  paused);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$source = (value) => value.source;
export const Model$Model$0 = (value) => value.source;
export const Model$Model$library = (value) => value.library;
export const Model$Model$1 = (value) => value.library;
export const Model$Model$menu_version = (value) => value.menu_version;
export const Model$Model$2 = (value) => value.menu_version;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$3 = (value) => value.code_open;
export const Model$Model$paths = (value) => value.paths;
export const Model$Model$4 = (value) => value.paths;
export const Model$Model$error = (value) => value.error;
export const Model$Model$5 = (value) => value.error;
export const Model$Model$shape_slider = (value) => value.shape_slider;
export const Model$Model$6 = (value) => value.shape_slider;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$7 = (value) => value.speed;
export const Model$Model$paused = (value) => value.paused;
export const Model$Model$8 = (value) => value.paused;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class SelectDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawing = ($0) => new SelectDrawing($0);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$0 = (value) => value[0];

export class NewDrawingNamed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$NewDrawingNamed = ($0) => new NewDrawingNamed($0);
export const Msg$isNewDrawingNamed = (value) =>
  value instanceof NewDrawingNamed;
export const Msg$NewDrawingNamed$0 = (value) => value[0];

export class SetShapeSlider extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShapeSlider = ($0) => new SetShapeSlider($0);
export const Msg$isSetShapeSlider = (value) => value instanceof SetShapeSlider;
export const Msg$SetShapeSlider$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class TogglePause extends $CustomType {}
export const Msg$TogglePause$const = new TogglePause();
export const Msg$TogglePause = () => Msg$TogglePause$const;
export const Msg$isTogglePause = (value) => value instanceof TogglePause;

export class Restart extends $CustomType {}
export const Msg$Restart$const = new Restart();
export const Msg$Restart = () => Msg$Restart$const;
export const Msg$isRestart = (value) => value instanceof Restart;

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

const path_color = "#89ddff";

const default_shape_slider = 50;

const default_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n";

const new_drawing_value = "";

const speed_max = 3.0;

const speed_min = -3.0;

const shape_slider_max = 100;

const shape_slider_min = 0;

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = false;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = false;

function show_paths(paths, restart) {
  return $effect.from(
    (_) => {
      let _pipe = paths;
      let _pipe$1 = $list.map(
        _pipe,
        (_capture) => { return $render.render_path(_capture, path_color); },
      );
      $render.set_drawing(_pipe$1);
      if (restart) {
        return $render.reset_clock();
      } else {
        return undefined;
      }
    },
  );
}

function run_source(shape_slider, source) {
  let $ = $parser.parse_program(source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    let _pipe = $drawing.try_draw(shape_slider, program);
    return $result.map_error(_pipe, $errors.error_message);
  } else {
    return $;
  }
}

function open_drawing(model, library) {
  let source = $data.current_source(library);
  let model$1 = new Model(
    source,
    library,
    model.menu_version,
    model.code_open,
    model.paths,
    model.error,
    model.shape_slider,
    model.speed,
    model.paused,
  );
  let _block;
  let $1 = run_source(model$1.shape_slider, source);
  if ($1 instanceof Ok) {
    let paths = $1[0];
    _block = [
      new Model(
        model$1.source,
        model$1.library,
        model$1.menu_version,
        model$1.code_open,
        paths,
        Option$None$const,
        model$1.shape_slider,
        model$1.speed,
        model$1.paused,
      ),
      paths,
    ];
  } else {
    let msg = $1[0];
    _block = [
      new Model(
        model$1.source,
        model$1.library,
        model$1.menu_version,
        model$1.code_open,
        $List$Empty$const,
        new Some(msg),
        model$1.shape_slider,
        model$1.speed,
        model$1.paused,
      ),
      $List$Empty$const,
    ];
  }
  let $ = _block;
  let model$2 = $[0];
  let paths = $[1];
  return [
    model$2,
    $effect.batch(
      listPrepend(
        $editor.mount(source, (var0) => { return new SetCode(var0); }),
        listPrepend(
          show_paths(paths, true),
          listPrepend(
            $effect.from((_) => { return $data.save_index(library); }),
            $List$Empty$const,
          ),
        ),
      ),
    ),
  ];
}

export function init(_) {
  let library = $data.load();
  let model = new Model(
    "",
    library,
    0,
    true,
    $List$Empty$const,
    Option$None$const,
    default_shape_slider,
    1.0,
    false,
  );
  let $ = open_drawing(model, library);
  let model$1 = $[0];
  let open_effect = $[1];
  return [
    model$1,
    $effect.batch(
      listPrepend(
        $effect.from((_) => { return $data.save(library); }),
        listPrepend(open_effect, $List$Empty$const),
      ),
    ),
  ];
}

function parse_number(value) {
  let $ = $float.parse(value);
  if ($ instanceof Ok) {
    return $;
  } else {
    let _pipe = $int.parse(value);
    return $result.map(_pipe, $int.to_float);
  }
}

function evaluate(model, restart) {
  let $ = run_source(model.shape_slider, model.source);
  if ($ instanceof Ok) {
    let paths = $[0];
    let restart$1 = restart && (!isEqual(paths, model.paths));
    return [
      new Model(
        model.source,
        model.library,
        model.menu_version,
        model.code_open,
        paths,
        Option$None$const,
        model.shape_slider,
        model.speed,
        model.paused,
      ),
      show_paths(paths, restart$1),
    ];
  } else {
    let msg = $[0];
    return [
      new Model(
        model.source,
        model.library,
        model.menu_version,
        model.code_open,
        model.paths,
        new Some(msg),
        model.shape_slider,
        model.speed,
        model.paused,
      ),
      $effect.none(),
    ];
  }
}

export function update(model, msg) {
  if (msg instanceof SetCode) {
    let text = msg[0];
    let library = $data.set_current_source(model.library, text);
    let $ = evaluate(
      new Model(
        text,
        library,
        model.menu_version,
        model.code_open,
        model.paths,
        model.error,
        model.shape_slider,
        model.speed,
        model.paused,
      ),
      true,
    );
    let model$1 = $[0];
    let eval_effect = $[1];
    return [
      model$1,
      $effect.batch(
        listPrepend(
          $effect.from(
            (_) => { return $data.save_drawing(library.current, text); },
          ),
          listPrepend(eval_effect, $List$Empty$const),
        ),
      ),
    ];
  } else if (msg instanceof SelectDrawing) {
    let value = msg[0];
    let model$1 = new Model(
      model.source,
      model.library,
      model.menu_version + 1,
      model.code_open,
      model.paths,
      model.error,
      model.shape_slider,
      model.speed,
      model.paused,
    );
    let $ = value === new_drawing_value;
    if ($) {
      return [
        model$1,
        $effect.from(
          (dispatch) => {
            return dispatch(new NewDrawingNamed($data.prompt_drawing_name()));
          },
        ),
      ];
    } else {
      return open_drawing(model$1, $data.open(model$1.library, value));
    }
  } else if (msg instanceof NewDrawingNamed) {
    let name = msg[0];
    let $ = $string.trim(name);
    if ($ === "") {
      return [
        new Model(
          model.source,
          model.library,
          model.menu_version + 1,
          model.code_open,
          model.paths,
          model.error,
          model.shape_slider,
          model.speed,
          model.paused,
        ),
        $effect.none(),
      ];
    } else {
      let name$1 = $;
      let library = $data.add(model.library, name$1, default_code);
      let $1 = open_drawing(model, library);
      let model$1 = $1[0];
      let open_effect = $1[1];
      return [
        model$1,
        $effect.batch(
          listPrepend(
            $effect.from((_) => { return $data.save(library); }),
            listPrepend(open_effect, $List$Empty$const),
          ),
        ),
      ];
    }
  } else if (msg instanceof SetShapeSlider) {
    let value = msg[0];
    let $ = $int.parse(value);
    if ($ instanceof Ok) {
      let n = $[0];
      return evaluate(
        new Model(
          model.source,
          model.library,
          model.menu_version,
          model.code_open,
          model.paths,
          model.error,
          n,
          model.speed,
          model.paused,
        ),
        false,
      );
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof SetSpeed) {
    let value = msg[0];
    let $ = parse_number(value);
    if ($ instanceof Ok) {
      let rate = $[0];
      return [
        new Model(
          model.source,
          model.library,
          model.menu_version,
          model.code_open,
          model.paths,
          model.error,
          model.shape_slider,
          rate,
          false,
        ),
        $effect.from((_) => { return $render.set_speed(rate); }),
      ];
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof TogglePause) {
    let paused = !model.paused;
    let _block;
    if (paused) {
      _block = 0.0;
    } else {
      _block = model.speed;
    }
    let rate = _block;
    return [
      new Model(
        model.source,
        model.library,
        model.menu_version,
        model.code_open,
        model.paths,
        model.error,
        model.shape_slider,
        model.speed,
        paused,
      ),
      $effect.from((_) => { return $render.set_speed(rate); }),
    ];
  } else if (msg instanceof Restart) {
    let _block;
    let $ = model.speed;
    {
      let s = $;
      if (s < 0.0) {
        _block = $float.absolute_value(s);
      } else {
        let s$1 = $;
        if (s$1 === 0.0) {
          _block = 1.0;
        } else {
          _block = $;
        }
      }
    }
    let rate = _block;
    return [
      new Model(
        model.source,
        model.library,
        model.menu_version,
        model.code_open,
        model.paths,
        model.error,
        model.shape_slider,
        rate,
        false,
      ),
      $effect.from(
        (_) => {
          $render.reset_clock();
          return $render.set_speed(rate);
        },
      ),
    ];
  } else {
    return [
      new Model(
        model.source,
        model.library,
        model.menu_version,
        !model.code_open,
        model.paths,
        model.error,
        model.shape_slider,
        model.speed,
        model.paused,
      ),
      $effect.none(),
    ];
  }
}

function view_error(model) {
  let $ = model.error;
  if ($ instanceof Some) {
    let msg = $[0];
    return $html.pre(
      listPrepend(
        $attr.class$("error-banner"),
        listPrepend($attr.role("alert"), $List$Empty$const),
      ),
      listPrepend($html.text(msg), $List$Empty$const),
    );
  } else {
    return $element.none();
  }
}

function view_controls(model) {
  return $html.div(
    listPrepend($attr.class$("controls"), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("control-buttons"), $List$Empty$const),
        listPrepend(
          $html.button(
            listPrepend(
              $attr.class$("icon-btn"),
              listPrepend(
                $attr.attribute("data-test-id", "play-pause"),
                listPrepend(
                  $attr.attribute(
                    "title",
                    (() => {
                      let $ = model.paused;
                      if ($) {
                        return "Play";
                      } else {
                        return "Pause";
                      }
                    })(),
                  ),
                  listPrepend(
                    $event.on_click(Msg$TogglePause$const),
                    $List$Empty$const,
                  ),
                ),
              ),
            ),
            listPrepend(
              $html.text(
                (() => {
                  let $ = model.paused;
                  if ($) {
                    return "▶";
                  } else {
                    return "⏸";
                  }
                })(),
              ),
              $List$Empty$const,
            ),
          ),
          listPrepend(
            $html.button(
              listPrepend(
                $attr.class$("icon-btn"),
                listPrepend(
                  $attr.attribute("data-test-id", "restart"),
                  listPrepend(
                    $attr.attribute("title", "Restart"),
                    listPrepend(
                      $event.on_click(Msg$Restart$const),
                      $List$Empty$const,
                    ),
                  ),
                ),
              ),
              listPrepend($html.text("⟲"), $List$Empty$const),
            ),
            $List$Empty$const,
          ),
        ),
      ),
      listPrepend(
        $html.label(
          listPrepend($attr.class$("control"), $List$Empty$const),
          listPrepend(
            $html.span(
              listPrepend($attr.class$("control-label"), $List$Empty$const),
              listPrepend($html.text("shape_slider"), $List$Empty$const),
            ),
            listPrepend(
              $html.input(
                listPrepend(
                  $attr.type_("range"),
                  listPrepend(
                    $attr.attribute("data-test-id", "shape-slider"),
                    listPrepend(
                      $attr.min($int.to_string(shape_slider_min)),
                      listPrepend(
                        $attr.max($int.to_string(shape_slider_max)),
                        listPrepend(
                          $attr.step("1"),
                          listPrepend(
                            $attr.value($int.to_string(model.shape_slider)),
                            listPrepend(
                              $event.on_input(
                                (var0) => { return new SetShapeSlider(var0); },
                              ),
                              $List$Empty$const,
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
              listPrepend(
                $html.span(
                  listPrepend($attr.class$("control-value"), $List$Empty$const),
                  listPrepend(
                    $html.text($int.to_string(model.shape_slider)),
                    $List$Empty$const,
                  ),
                ),
                $List$Empty$const,
              ),
            ),
          ),
        ),
        listPrepend(
          $html.label(
            listPrepend($attr.class$("control"), $List$Empty$const),
            listPrepend(
              $html.span(
                listPrepend($attr.class$("control-label"), $List$Empty$const),
                listPrepend($html.text("speed"), $List$Empty$const),
              ),
              listPrepend(
                $html.input(
                  listPrepend(
                    $attr.type_("range"),
                    listPrepend(
                      $attr.attribute("data-test-id", "speed-slider"),
                      listPrepend(
                        $attr.min($float.to_string(speed_min)),
                        listPrepend(
                          $attr.max($float.to_string(speed_max)),
                          listPrepend(
                            $attr.step("0.1"),
                            listPrepend(
                              $attr.value($float.to_string(model.speed)),
                              listPrepend(
                                $event.on_input(
                                  (var0) => { return new SetSpeed(var0); },
                                ),
                                $List$Empty$const,
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
                listPrepend(
                  $html.span(
                    listPrepend(
                      $attr.class$("control-value"),
                      $List$Empty$const,
                    ),
                    listPrepend(
                      $html.text(
                        $float.to_string($float.to_precision(model.speed, 1)) + "×",
                      ),
                      $List$Empty$const,
                    ),
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
          $List$Empty$const,
        ),
      ),
    ),
  );
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn reveal-code"),
        listPrepend(
          $attr.attribute("title", "Show code"),
          listPrepend($event.on_click(Msg$ToggleCode$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_anim(model) {
  return $html.div(
    listPrepend($attr.class$("canvas-area"), $List$Empty$const),
    listPrepend(
      view_reveal_code(model),
      listPrepend(
        $html.canvas(
          listPrepend(
            $attr.id("animation-canvas"),
            listPrepend($attr.class$("canvas"), $List$Empty$const),
          ),
        ),
        listPrepend(
          view_controls(model),
          listPrepend(view_error(model), $List$Empty$const),
        ),
      ),
    ),
  );
}

function view_drawing_menu(model) {
  let current = model.library.current;
  let options = $list.map(
    model.library.drawings,
    (drawing) => {
      return $html.option(
        listPrepend(
          $attr.value(drawing[0]),
          listPrepend($attr.selected(drawing[0] === current), $List$Empty$const),
        ),
        drawing[0],
      );
    },
  );
  return $keyed.fragment(
    listPrepend(
      [
        $int.to_string(model.menu_version),
        $html.select(
          listPrepend(
            $attr.class$("drawing-select"),
            listPrepend(
              $attr.attribute("data-test-id", "drawing-select"),
              listPrepend(
                $attr.attribute("title", "Open or create a drawing"),
                listPrepend(
                  $event.on_change(
                    (var0) => { return new SelectDrawing(var0); },
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
          $list.append(
            options,
            listPrepend(
              $html.option(
                listPrepend($attr.value(new_drawing_value), $List$Empty$const),
                "＋ New drawing…",
              ),
              $List$Empty$const,
            ),
          ),
        ),
      ],
      $List$Empty$const,
    ),
  );
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("code-col"), $List$Empty$const),
        listPrepend(
          $editor.view_panel(view_drawing_menu(model), Msg$ToggleCode$const),
          $List$Empty$const,
        ),
      ),
      listPrepend(view_anim(model), $List$Empty$const),
    ),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      456,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 15004,
        end: 15053,
        pattern_start: 15015,
        pattern_end: 15020
      }
    )
  }
  return undefined;
}
