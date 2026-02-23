export class NumberValueObject<T extends NumberValueObject<T>> {
  constructor(
    public value: number,
    min?: number,
    max?: number,
  ) {
    if (min !== undefined && value < min) {
      throw new Error(`Value must be at least ${min}`);
    }
    if (max !== undefined && value > max) {
      throw new Error(`Value must be at most ${max}`);
    }
    this.value = value;
  }

  public static from<T extends NumberValueObject<T>>(this: new (value: number) => T, value: number): T {
    return new this(value);
  }
}
