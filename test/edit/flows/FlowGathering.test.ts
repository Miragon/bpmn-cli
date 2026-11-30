import { describe, expect, it } from 'vitest';
import { FlowGathering } from '../../../src/edit/flows/FlowGathering.js';
import { EditSession } from '../../../src/edit/session/EditSession.js';
import { Fixtures } from '../../support/Fixtures.js';
import { type BpmnElement, ChangeSet } from '../../support/ModelValues.js';

async function gather(ids: string[], type = 'bpmn:ExclusiveGateway') {
  const document = await Fixtures.readForWrite('edit/flows-gathering.bpmn');
  const edit = new EditSession(document);
  edit.begin();
  const changes = new ChangeSet();
  const gateway = document.tree.create(type, { id: 'gw' });
  FlowGathering.of(edit, ids).gather(gateway, changes);
  const element = (id: string) => document.tree.require(id);
  return { changes, document, element, gateway };
}

const endIds = (flows: BpmnElement[], end: 'sourceRef' | 'targetRef') => flows.map((flow) => flow.get<BpmnElement>(end).id);

describe('FlowGathering', () => {
  it('joins the incoming flows of a task in a gateway in front of it', async () => {
    const { changes, document, element, gateway } = await gather(['f_leftIn', 'f_rightIn']);

    expect(endIds([element('f_leftIn'), element('f_rightIn')], 'targetRef')).toEqual(['gw', 'gw']);
    expect(endIds(document.flows.incoming(element('t_join')), 'sourceRef')).toEqual(['gw']);
    expect(document.flows.outgoing(gateway)).toHaveLength(1);
    expect(changes.notes).toEqual(['gw joins f_leftIn, f_rightIn in front of t_join']);
  });

  it('forks the outgoing flows of a task in a gateway behind it', async () => {
    const { document, element } = await gather(['f_toLeft', 'f_toRight'], 'bpmn:ParallelGateway');

    expect(endIds([element('f_toLeft'), element('f_toRight')], 'sourceRef')).toEqual(['gw', 'gw']);
    expect(endIds(document.flows.outgoing(element('t_split')), 'targetRef')).toEqual(['gw']);
  });

  it('hands the default flow of an activity to the exclusive gateway that forks it, keeping the condition of the other', async () => {
    const { element, gateway } = await gather(['f_ok', 'f_else']);

    expect(gateway.get('default')).toBe(element('f_else'));
    expect(element('t_choose').get('default')).toBeUndefined();
    expect(element('f_ok').get('conditionExpression')).toBeDefined();
  });

  it('refuses to fork a default flow behind a parallel gateway, which has none', async () => {
    await expect(gather(['f_ok', 'f_else'], 'bpmn:ParallelGateway')).rejects.toMatchObject({ code: 'E_INVALID_DEFAULT' });
  });

  it('refuses flows that share neither their target nor their source', async () => {
    await expect(gather(['f_toLeft', 'f_leftIn'])).rejects.toMatchObject({ code: 'E_INVALID_PLACEMENT', message: expect.stringContaining('share neither their target nor their source') });
  });

  it('names the shared end of known flows and nothing for an unknown one', async () => {
    const document = await Fixtures.read('edit/flows-gathering.bpmn');

    expect(FlowGathering.sharedEnd(document, ['f_toLeft', 'f_toRight'])?.id).toBe('t_split');
    expect(FlowGathering.sharedEnd(document, ['f_toLeft', 'nope'])).toBeUndefined();
  });
});
