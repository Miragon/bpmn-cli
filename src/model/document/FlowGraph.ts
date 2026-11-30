import type { BpmnElement } from './BpmnElement.js';
import type { BpmnTree } from './BpmnTree.js';

export class FlowGraph {
  constructor(private readonly tree: BpmnTree) {}

  incoming(node: BpmnElement): BpmnElement[] {
    return node.list('incoming').filter((flow) => flow.is('bpmn:SequenceFlow'));
  }

  outgoing(node: BpmnElement): BpmnElement[] {
    return node.list('outgoing').filter((flow) => flow.is('bpmn:SequenceFlow'));
  }

  compensation(event: BpmnElement): BpmnElement[] {
    const associations = (event.parent?.list('artifacts') ?? []).filter((artifact) => artifact.is('bpmn:Association'));
    const handlerOf = (association: BpmnElement): BpmnElement | undefined => association.peek<BpmnElement>('targetRef');
    return associations.filter((association) => association.peek('sourceRef') === event && handlerOf(association)?.peek('isForCompensation') === true);
  }

  joinsAndForks(node: BpmnElement): boolean {
    return node.is('bpmn:Gateway') && this.incoming(node).length > 1 && this.outgoing(node).length > 1;
  }

  sequenceFlows(scope: BpmnElement): BpmnElement[] {
    return scope.list('flowElements').filter((element) => element.is('bpmn:SequenceFlow'));
  }

  messageFlows(): readonly BpmnElement[] {
    return this.tree.collaboration()?.list('messageFlows') ?? [];
  }

  participants(): readonly BpmnElement[] {
    return this.tree.collaboration()?.list('participants') ?? [];
  }

  participantOf(process: BpmnElement): BpmnElement | undefined {
    return this.participants().find((participant) => participant.get<BpmnElement | undefined>('processRef') === process);
  }
}
