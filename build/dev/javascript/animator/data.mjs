//# sourceMappingURL=data.mjs.map
import * as $json from "../gleam_json/gleam/json.mjs";
import * as $decode from "../gleam_stdlib/gleam/dynamic/decode.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import {
  storageGet as storage_get,
  storageSet as storage_set,
  promptDrawingName as prompt_drawing_name,
} from "./data_ffi.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
} from "./gleam.mjs";

export { prompt_drawing_name, storage_get, storage_set };

export class Library extends $CustomType {
  constructor(current, drawings) {
    super();
    this.current = current;
    this.drawings = drawings;
  }
}
export const Library$Library = (current, drawings) =>
  new Library(current, drawings);
export const Library$isLibrary = (value) => value instanceof Library;
export const Library$Library$current = (value) => value.current;
export const Library$Library$0 = (value) => value.current;
export const Library$Library$drawings = (value) => value.drawings;
export const Library$Library$1 = (value) => value.drawings;

const drawing_key_prefix = "animator:drawing:";

const index_key = "animator:library";

/**
 * The library a browser with nothing saved starts with: the examples, with the
 * first one open.
 */
export function default_library() {
  let _block;
  let $ = $examples.all;
  if ($ instanceof $Empty) {
    _block = "";
  } else {
    let name = $.head[0];
    _block = name;
  }
  let current = _block;
  return new Library(current, $examples.all);
}

function index_decoder() {
  return $decode.field(
    "current",
    $decode.string,
    (current) => {
      return $decode.field(
        "names",
        $decode.list($decode.string),
        (names) => { return $decode.success([current, names]); },
      );
    },
  );
}

/**
 * Restore the library saved in localStorage, or the examples if there is none
 * (or it can't be read).
 */
export function load() {
  let index = $result.try$(
    storage_get(index_key),
    (text) => {
      let _pipe = $json.parse(text, index_decoder());
      return $result.replace_error(_pipe, undefined);
    },
  );
  if (index instanceof Ok) {
    let current = index[0][0];
    let names = index[0][1];
    let drawings = $list.filter_map(
      names,
      (name) => {
        let _pipe = storage_get(drawing_key_prefix + name);
        return $result.map(_pipe, (source) => { return [name, source]; });
      },
    );
    if (drawings instanceof $Empty) {
      return default_library();
    } else {
      let first = drawings.head[0];
      let $ = $list.key_find(drawings, current);
      if ($ instanceof Ok) {
        return new Library(current, drawings);
      } else {
        return new Library(first, drawings);
      }
    }
  } else {
    return default_library();
  }
}

/**
 * Write just the menu (names and which drawing is open).
 */
export function save_index(library) {
  let _pipe = $json.object(
    listPrepend(
      ["current", $json.string(library.current)],
      listPrepend(
        [
          "names",
          $json.array(
            $list.map(library.drawings, (d) => { return d[0]; }),
            $json.string,
          ),
        ],
        $List$Empty$const,
      ),
    ),
  );
  let _pipe$1 = $json.to_string(_pipe);
  return ((_capture) => { return storage_set(index_key, _capture); })(_pipe$1);
}

/**
 * Write one drawing's source.
 */
export function save_drawing(name, source) {
  return storage_set(drawing_key_prefix + name, source);
}

/**
 * Write the whole library to localStorage.
 */
export function save(library) {
  $list.each(
    library.drawings,
    (drawing) => { return save_drawing(drawing[0], drawing[1]); },
  );
  return save_index(library);
}

/**
 * The source of the open drawing.
 */
export function current_source(library) {
  let _pipe = $list.key_find(library.drawings, library.current);
  return $result.unwrap(_pipe, "");
}

/**
 * Replace the open drawing's source.
 */
export function set_current_source(library, source) {
  return new Library(
    library.current,
    $list.key_set(library.drawings, library.current, source),
  );
}

/**
 * Open the named drawing, if it exists.
 */
export function open(library, name) {
  let $ = $list.key_find(library.drawings, name);
  if ($ instanceof Ok) {
    return new Library(name, library.drawings);
  } else {
    return library;
  }
}

/**
 * Add a drawing at the end of the menu and open it. If the name is taken, open
 * the existing drawing instead.
 */
export function add(library, name, source) {
  let $ = $list.key_find(library.drawings, name);
  if ($ instanceof Ok) {
    return new Library(name, library.drawings);
  } else {
    return new Library(
      name,
      $list.append(
        library.drawings,
        listPrepend([name, source], $List$Empty$const),
      ),
    );
  }
}
