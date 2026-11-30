import { describe, expect, it, vi } from 'vitest';
import { NodePngRasterizer } from '../../../src/png/node/NodePngRasterizer.js';

const files = vi.hoisted(() => ({ readFile: vi.fn() }));

vi.mock('node:fs/promises', async (importActual) => {
  const actual = await importActual<typeof import('node:fs/promises')>();
  files.readFile.mockImplementation(actual.readFile);
  return { ...actual, readFile: files.readFile };
});

describe('NodePngRasterizer', () => {
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="4" height="4"/>';

  it('finds the wasm file itself in Node and rasterises', async () => {
    const rasterizer = await NodePngRasterizer.load();
    expect(rasterizer.png({ svg }).length).toBeGreaterThan(0);
  });

  it('takes the wasm a caller passes', async () => {
    await expect(NodePngRasterizer.load({ wasm: new Uint8Array() })).resolves.toBeInstanceOf(NodePngRasterizer);
  });

  it('answers E_RENDER, not a raw error, when the wasm file cannot be read', async () => {
    files.readFile.mockRejectedValueOnce(new Error('ENOENT: no such file'));

    await expect(NodePngRasterizer.load()).rejects.toMatchObject({ name: 'RenderError', code: 'E_RENDER', message: expect.stringContaining('could not be loaded') });
  });
});
