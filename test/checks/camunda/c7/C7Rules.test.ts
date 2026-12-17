import { describe, expect, it } from 'vitest';
import { C7Rules } from '../../../../src/checks/camunda/c7/C7Rules.js';
import { RuleContext } from '../../../../src/checks/camunda/rules/RuleContext.js';
import { RuleReporter } from '../../../../src/checks/camunda/rules/RuleReporter.js';
import type { BpmnDocument, BpmnElement } from '../../../../src/model/index.js';
import { EngineRows } from '../../../support/EngineRows.js';
import { Fixtures } from '../../../support/Fixtures.js';

class ActingDefinitionRule extends C7Rules {
  check(element: BpmnElement, reporter: RuleReporter): void {
    const acted = this.actedOn(element).map((definition) => this.triggerName(definition)).join();
    reporter.practice({ code: 'W_C7_TEST', element, subject: acted, message: this.describe(element, undefined), hint: acted });
  }
}

class SelectorRule extends C7Rules {
  check(): void {}

  selector(host: BpmnElement, vendorElement: BpmnElement): string {
    return this.selectorOf(host, vendorElement);
  }
}

const fieldsXml = (names: string[]) => `<?xml version="1.0" encoding="UTF-8"?>
<bpmn:definitions xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:camunda="http://camunda.org/schema/1.0/bpmn" id="Definitions_fields" targetNamespace="http://bpmn.io/schema/bpmn">
  <bpmn:process id="Process_fields" isExecutable="true">
    <bpmn:serviceTask id="call" camunda:class="org.example.Call">
      <bpmn:extensionElements>
        ${names.map((name) => `<camunda:field name="${name.replace(/"/g, '&quot;')}" stringValue="v" />`).join('\n        ')}
      </bpmn:extensionElements>
    </bpmn:serviceTask>
  </bpmn:process>
</bpmn:definitions>`;

describe('C7Rules', () => {
  it.each([
    ['a plain name bare', 'customer', 'camunda:field[name=customer]'],
    ['a name with a double quote in single quotes', 'say "hi"', `camunda:field[name='say "hi"']`],
    ['a name with a single quote in double quotes', "it's", `camunda:field[name="it's"]`],
    ['a name with both quotes by its position', `it's "x"`, 'camunda:field[0]'],
  ])('selects %s in a form the selector parser reads back', async (_case, name, selector) => {
    const document = await Fixtures.parse(fieldsXml([name, 'other']));
    const call = document.tree.require('call');
    const field = call.peek<BpmnElement>('extensionElements')!.list<BpmnElement>('values').find((child) => child.peek('name') === name)!;
    const rule = new SelectorRule(new RuleContext(document, EngineRows.namespacesOf(document), 'camunda'));

    expect(rule.selector(call, field)).toBe(selector);
  });

  const reported = (document: BpmnDocument, id: string) => {
    const rule = new ActingDefinitionRule(new RuleContext(document, EngineRows.namespacesOf(document), 'camunda'));
    const reporter = new RuleReporter(document.tree.definitions);
    rule.check(document.tree.require(id), reporter);
    return reporter.findings[0]!;
  };

  it('reads the definition the engines act on when an event has several', async () => {
    const document = await Fixtures.read('engine/structure/event-with-two-definitions.bpmn');

    expect(reported(document, 'Start').subject).toBe('timer');
  });

  it('names an element by its kind and id', async () => {
    const document = await Fixtures.read('engine/structure/cancel-boundary-on-a-task.bpmn');

    expect(reported(document, 'T').message).toBe('task T');
  });
});
