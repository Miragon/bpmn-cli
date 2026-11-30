import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { RenderError } from '../../read/RenderError.js';
import { PngRasterizer } from '../engine/PngRasterizer.js';

export class NodePngRasterizer {
  private static readonly WASM_FILE = '@resvg/resvg-wasm/index_bg.wasm';

  private constructor(private readonly rasterizer: PngRasterizer) {}

  static async load(options: { wasm?: Uint8Array | ArrayBuffer } = {}): Promise<NodePngRasterizer> {
    const wasm = options.wasm ?? (await NodePngRasterizer.wasmFile());
    return new NodePngRasterizer(await PngRasterizer.load({ wasm }));
  }

  private static async wasmFile(): Promise<Uint8Array> {
    try {
      return new Uint8Array(await readFile(createRequire(import.meta.url).resolve(NodePngRasterizer.WASM_FILE)));
    } catch (cause) {
      throw new RenderError('E_RENDER', `The PNG rasteriser (@resvg/resvg-wasm) could not be loaded: ${(cause as Error).message}`);
    }
  }

  png(image: { svg: string }): Uint8Array {
    return this.rasterizer.png(image);
  }
}
