import { NumberValueObject } from 'src/modules/ddd/shared/domain/number.value-object';

export class Count extends NumberValueObject<Count> {
  constructor(public value: number) {
    super(value);
  }
}
