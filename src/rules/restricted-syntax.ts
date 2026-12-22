/** One `no-restricted-syntax` selector and the message it reports. */
export interface RestrictedSyntax {
  message: string;
  selector: string;
}

const FIELD_MESSAGE: string = 'Give every class field an explicit type.';
const PARAMETER_MESSAGE: string = 'Give every parameter an explicit type.';

/**
 * Every restricted selector, in one list. A later config block replaces the
 * whole `no-restricted-syntax` list instead of adding to it, so a second entry
 * anywhere would switch these off.
 */
export const RESTRICTED_SYNTAX: RestrictedSyntax[] = [
  {
    selector: 'TSEnumDeclaration[const=true]',
    message: 'Use a regular string enum, not a const enum.',
  },
  {
    selector:
      "TSEnumMember:not([initializer.type='Literal'][initializer.value=type(string)])",
    message: 'Enum members must be string literals.',
  },
  {
    selector: 'ExportAllDeclaration',
    message: 'Export names explicitly. Do not use export *.',
  },
  // TypeScript does not allow an annotation on the loop variable of `for...of`
  // and `for...in`, so that variable is skipped. So is a name ending in `Codec`,
  // because a codec is the source of its type and an annotation would repeat it.
  {
    selector:
      'VariableDeclarator:not(ForOfStatement > VariableDeclaration > VariableDeclarator, ForInStatement > VariableDeclaration > VariableDeclarator):not([id.typeAnnotation]):not([id.name=/Codec$/])',
    message: 'Give every variable an explicit type.',
  },
  // `protected readonly ThemeEnum = ThemeEnum;` is how a component exposes an
  // enum to its template, so that form needs no annotation. Neither does a codec,
  // such as a model's `static readonly Codec`.
  {
    selector:
      ":matches(PropertyDefinition, AccessorProperty):not([typeAnnotation]):not([key.name=/Codec$/]):not([key.name=/Enum$/][value.type='Identifier'][value.name=/Enum$/])",
    message: FIELD_MESSAGE,
  },
  {
    selector:
      ':function > :matches(Identifier, ObjectPattern, ArrayPattern, RestElement).params:not([typeAnnotation])',
    message: PARAMETER_MESSAGE,
  },
  {
    selector:
      ':function > AssignmentPattern.params > .left:not([typeAnnotation])',
    message: PARAMETER_MESSAGE,
  },
  {
    selector:
      'TSParameterProperty > Identifier.parameter:not([typeAnnotation])',
    message: PARAMETER_MESSAGE,
  },
  {
    selector:
      'TSParameterProperty > AssignmentPattern.parameter > .left:not([typeAnnotation])',
    message: PARAMETER_MESSAGE,
  },
];
