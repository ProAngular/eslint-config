/** Leans on the parameter type of the function it is passed to. */
export function run(callback: () => void): void {
  callback();
}

run(() => {
  console.warn('called');
});
