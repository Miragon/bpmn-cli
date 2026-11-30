import { type BpmnDocument, type BpmnElement, BpmnError, ChangeEntries, type ChangeSet, FlowEnds } from '../../model/index.js';
import type { EditSession } from '../session/EditSession.js';
import { DeclarationOrder } from './DeclarationOrder.js';
import { FlowConditions } from './FlowConditions.js';
import { SequenceFlows } from './SequenceFlows.js';

export class FlowGathering {
  private constructor(
    private readonly edit: EditSession,
    private readonly flows: readonly BpmnElement[],
    readonly end: BpmnElement,
    readonly joins: boolean,
  ) {}

  static of(edit: EditSession, ids: readonly string[]): FlowGathering {
    const flows = [...new Set(ids)].map((id) => edit.require(id, 'bpmn:SequenceFlow', 'sequence flow'));
    const shared = FlowGathering.sharedEndOf(flows);
    if (!shared) {
      throw BpmnError.model('E_INVALID_PLACEMENT', `Flows ${ids.join(', ')} share neither their target nor their source`, {
        element: ids[0]!,
        related: ids.slice(1),
        hint: 'Gather the incoming flows of one node (the gateway joins them in front of it) or the outgoing flows of one node (it forks them behind it).',
      });
    }
    return new FlowGathering(edit, flows, shared.end, shared.joins);
  }

  static sharedEnd(document: BpmnDocument, ids: readonly string[]): BpmnElement | undefined {
    const flows = ids.map((id) => document.tree.byId(id)).filter((flow): flow is BpmnElement => !!flow?.is('bpmn:SequenceFlow'));
    return flows.length === ids.length ? FlowGathering.sharedEndOf(flows)?.end : undefined;
  }

  private static sharedEndOf(flows: readonly BpmnElement[]): { end: BpmnElement; joins: boolean } | undefined {
    const targets = new Set(flows.map((flow) => new FlowEnds(flow).target));
    if (targets.size === 1) {
      return { end: [...targets][0]!, joins: true };
    }
    const sources = new Set(flows.map((flow) => new FlowEnds(flow).source));
    return sources.size === 1 ? { end: [...sources][0]!, joins: false } : undefined;
  }

  gather(gateway: BpmnElement, changes: ChangeSet): void {
    if (this.joins) {
      this.join(gateway, changes);
    } else {
      this.fork(gateway, changes);
    }
  }

  private join(gateway: BpmnElement, changes: ChangeSet): void {
    const { end } = this;
    new DeclarationOrder(this.edit.document.scopes.scopeOf(end)!).insertBefore(end, gateway);
    for (const flow of this.flows) {
      this.redirect(flow, { target: gateway }, `${new FlowEnds(flow).source.id} -> ${gateway.id} (was -> ${end.id})`, changes);
    }
    changes.create(ChangeEntries.ofFlow(new SequenceFlows(this.edit).create(gateway, end, {}, gateway)));
    changes.note(`${gateway.id} joins ${this.ids()} in front of ${end.id}`);
  }

  private fork(gateway: BpmnElement, changes: ChangeSet): void {
    const { end } = this;
    const order = new DeclarationOrder(this.edit.document.scopes.scopeOf(end)!);
    const defaultFlow = this.flows.find((flow) => end.get<BpmnElement | undefined>('default') === flow);
    order.insertAfter(order.lastFlowOf(end) ?? end, gateway);
    changes.create(ChangeEntries.ofFlow(new SequenceFlows(this.edit).create(end, gateway, {}, gateway)));
    for (const flow of this.flows) {
      this.redirect(flow, { source: gateway }, `${gateway.id} -> ${new FlowEnds(flow).target.id} (was ${end.id} ->)`, changes);
    }
    if (defaultFlow) {
      new FlowConditions(this.edit).setDefault(defaultFlow, true);
    }
    new FlowConditions(this.edit).dropIgnoredConditions(gateway, changes, [...this.flows]);
    changes.note(`${gateway.id} forks ${this.ids()} behind ${end.id}`);
  }

  private redirect(flow: BpmnElement, ends: { source?: BpmnElement; target?: BpmnElement }, detail: string, changes: ChangeSet): void {
    const renamed = new SequenceFlows(this.edit).redirect(flow, ends);
    changes.change(ChangeEntries.ofFlow(flow, `${detail}${ChangeEntries.renamedNote(renamed)}`));
  }

  private ids(): string {
    return this.flows.map((flow) => flow.id).join(', ');
  }
}
