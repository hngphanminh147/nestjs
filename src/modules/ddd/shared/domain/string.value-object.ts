export class StringValueObject<T extends StringValueObject<T>> {
  public readonly value: string;

  constructor(value: string, minLength?: number, maxLength?: number) {
    if (!value) {
      throw new Error('Value cannot be null or undefined');
    }
    if (minLength && value.toString().length < minLength) {
      throw new Error(`Value must be at least ${minLength} characters long`);
    }
    if (maxLength && value.toString().length > maxLength) {
      throw new Error(`Value must be at most ${maxLength} characters long`);
    }

    this.value = value;
  }

  public static from<T extends StringValueObject<T>>(this: new (value: string) => T, value: string): T {
    return new this(value);
  }
}
