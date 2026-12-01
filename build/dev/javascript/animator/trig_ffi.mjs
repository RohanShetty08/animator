// Trigonometry for builtins.gleam (gleam_stdlib has no sin/cos).

export function sin(x) {
  return Math.sin(x);
}

export function cos(x) {
  return Math.cos(x);
}
