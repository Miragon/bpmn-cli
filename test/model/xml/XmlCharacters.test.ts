import { describe, expect, it } from 'vitest';
import { XmlCharacters } from '../../../src/model/xml/XmlCharacters.js';

describe('XmlCharacters', () => {
  it.each(['a\x01b', 'a\x00', 'a￾b', 'a\x1F'])('forbids %j', (text) => {
    expect(XmlCharacters.forbids(text)).toBe(true);
  });

  it.each(['a\tb\nc\rd', 'äöü', '😀', ''])('allows %j', (text) => {
    expect(XmlCharacters.forbids(text)).toBe(false);
  });
});
