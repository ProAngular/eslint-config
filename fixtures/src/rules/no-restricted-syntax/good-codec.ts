interface Codec<T> {
  decode: (input: unknown) => T;
}

function createCodec<T>(decode: (input: unknown) => T): Codec<T> {
  return { decode };
}

/** Is the source of its own type, so an annotation would only repeat it. */
export const NameDtoCodec = createCodec((input: unknown): string =>
  String(input),
);

/** Keeps its codec next to the fields the codec describes. */
export class NameModel {
  public static readonly Codec = NameDtoCodec;

  public readonly name: string = '';
}
