import { type BpmnElement, BpmnError, type ChangeSet, IdRequests, Kinds, Triggers } from '../../model/index.js';
import { ElementContainment } from '../containers/ElementContainment.js';
import type { EditSession } from '../session/EditSession.js';

export type RootRefType = 'bpmn:Message' | 'bpmn:Error' | 'bpmn:Signal' | 'bpmn:Escalation';

export class RootElements {
  private static readonly ROOT_PREFIX: Record<RootRefType, string> = {
    'bpmn:Message': 'Message',
    'bpmn:Error': 'Error',
    'bpmn:Signal': 'Signal',
    'bpmn:Escalation': 'Escalation',
  };

  constructor(private readonly edit: EditSession) {}

  ensure(type: RootRefType, nameOrId: string, extra: Record<string, string | undefined> = {}, user?: BpmnElement): { el: BpmnElement; created: boolean } {
    const document = this.edit.document;
    const key = nameOrId.trim();
    if (!key) {
      throw BpmnError.model('E_INVALID_VALUE', `The ${RootElements.ROOT_PREFIX[type].toLowerCase()} name is empty`, { hint: 'Pass a name, e.g. message=OrderReceived.' });
    }
    const existing = document.tree.rootElementsOfType(type);
    let el = existing.find((candidate) => candidate.id === key) ?? existing.find((candidate) => candidate.get<string | undefined>('name') === key);
    let created = false;
    if (!el) {
      el = document.tree.create(type, { id: this.edit.allocator.allocate(IdRequests.typeRequest(type, { name: key })).id, name: key });
      document.tree.definitions.add('rootElements', el);
      created = true;
    } else {
      this.assertNoSharedCodeChange(el, extra, user);
    }
    for (const [prop, value] of Object.entries(extra)) {
      if (value !== undefined) {
        el.set(prop, value || undefined);
      }
    }
    document.tree.invalidate();
    return { el, created };
  }

  private assertNoSharedCodeChange(root: BpmnElement, extra: Record<string, string | undefined>, user: BpmnElement | undefined): void {
    const changed = Object.entries(extra).find(([prop, value]) => value !== undefined && (value || undefined) !== root.get(prop));
    const others = new ElementContainment(this.edit.document.tree.definitions)
      .referencesToAny(new Set([root]))
      .map(({ holder }) => holder.parent)
      .filter((event): event is BpmnElement => !!event && event !== user);
    if (!changed || !others.length) {
      return;
    }
    const ids = others.map(({ id }) => id);
    throw BpmnError.model('E_INVALID_VALUE', `${root.id} is also used by ${ids.join(', ')}; its ${changed[0]} would change for them too`, {
      element: root.id,
      related: ids,
      hint: `Change it for all of them: \`bpmn set <file> ${root.id} ${changed[0]}=<value>\`; or give this event another name.`,
    });
  }

  ensureMessage(name: string, changes: ChangeSet): BpmnElement {
    const { el, created } = this.ensure('bpmn:Message', name);
    if (created) {
      changes.create({ id: el.id, kind: 'message', name: el.get<string>('name'), detail: 'root element' });
    }
    return el;
  }

  static bindRefAs(changes: ChangeSet, alias: string | undefined, el: BpmnElement | undefined): void {
    if (!alias || !el) {
      return;
    }
    const roots = RootElements.referencedBy(el);
    const id = el.get<string | undefined>('id') ?? el.type;
    if (roots.length !== 1) {
      throw BpmnError.usage(`refAs ${alias}: ${Kinds.label(el)} ${id} references ${roots.length ? `${roots.length} root elements (${roots.map((root) => root.get<string>('id')).join(', ')})` : 'no message, error, signal or escalation'}`, {
        element: id,
        hint: roots.length ? 'Refer to one of them by its id.' : 'refAs names the message / error / signal / escalation the element references: give it one in the same op ("message": "<Name>", "error": ..., "signal": ..., "escalation": ...).',
      });
    }
    changes.bind(alias, roots[0]);
  }

  private static referencedBy(el: BpmnElement): BpmnElement[] {
    const out: BpmnElement[] = [];
    const add = (root: BpmnElement | undefined): void => {
      if (root && !out.includes(root)) {
        out.push(root);
      }
    };
    if (el.is('bpmn:SendTask') || el.is('bpmn:ReceiveTask') || el.is('bpmn:MessageFlow')) {
      add(el.get<BpmnElement | undefined>('messageRef'));
    }
    if (el.is('bpmn:Event')) {
      for (const def of el.get<BpmnElement[] | undefined>('eventDefinitions') ?? []) {
        for (const { definition, root } of Object.values(Triggers.TABLE)) {
          if (root && def.is(definition)) {
            add(def.get<BpmnElement | undefined>(root.refProperty));
          }
        }
      }
    }
    return out;
  }
}
