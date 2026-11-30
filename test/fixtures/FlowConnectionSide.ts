import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

interface Report {
  id: string;
  message: string;
}

type Linter = new (options: { config: { rules: Record<string, string> }; resolver: { resolveRule(): unknown; resolveConfig(): never } }) => { lint(root: unknown): Promise<Record<string, Report[]>> };

export class FlowConnectionSide {
  static async reportsOn(xml: string): Promise<Report[]> {
    const { BpmnModdle } = require('bpmn-moddle') as { BpmnModdle: new () => { fromXML(xml: string): Promise<{ rootElement: unknown }> } };
    const { Linter } = require('bpmnlint') as { Linter: Linter };
    const rule = require('@miragon/bpmnlint-plugin-rules/rules/flow-connection-side') as unknown;
    const resolver = {
      resolveRule: () => rule,
      resolveConfig: (): never => {
        throw new Error('flow-connection-side is linted on its own');
      },
    };
    const { rootElement } = await new BpmnModdle().fromXML(xml);
    const reports = await new Linter({ config: { rules: { 'flow-connection-side': 'error' } }, resolver }).lint(rootElement);
    return Object.values(reports).flat();
  }
}
