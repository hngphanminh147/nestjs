import { StringValueObject } from 'src/modules/ddd/shared/domain/string.value-object';

export class Name extends StringValueObject<Name> {
  constructor(public value: string) {
    super(value);
  }
}
