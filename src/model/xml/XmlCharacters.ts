export class XmlCharacters {
  static readonly FORBIDDEN_MESSAGE = 'must not contain a control character that XML 1.0 forbids';

  private static readonly FORBIDDEN = /[\x00-\x08\x0B\x0C\x0E-\x1F￾￿]/;

  static forbids(text: string): boolean {
    return XmlCharacters.FORBIDDEN.test(text);
  }
}
