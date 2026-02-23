export class GuidId {
  constructor(public readonly value: string) {
    if (!GuidId.isValid(this.value)) {
      throw new Error('Invalid GUID');
    }
    this.value = value;
  }

  static from(value: string): GuidId {
    if (!value || value.trim() === '') {
      throw new Error('Value is required');
    }
    if (!GuidId.isValid(value)) {
      throw new Error('Invalid GUID');
    }
    return new GuidId(value);
  }

  static isValid(value: string): boolean {
    const guidRegex = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/;
    return guidRegex.test(value);
  }

  static uuidV4(): GuidId {
    const uuid = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      // eslint-disable-next-line no-bitwise
      return (+c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (+c / 4)))).toString(16);
    });
    return new GuidId(uuid);
  }
}
