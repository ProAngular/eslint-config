/** Reads its caller. */
export function trace(): void {
  console.warn(arguments.callee);
}
