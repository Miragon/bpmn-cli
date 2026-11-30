import { type Family, Kinds } from '../../model/index.js';
import { FieldSets, FieldValues, OperationCheck, OperationDefinition, OperationField, RefusalWording, type OperationOf } from '../fields/index.js';
import { SplitNodeDefinition } from './SplitNodeDefinition.js';

export type AddOperation = OperationOf<AddOperationDefinition>;

export class AddOperationDefinition extends OperationDefinition {
  private static readonly NODE = new SplitNodeDefinition().fields;

  readonly name = 'add';
  readonly description = 'Create one element and wire it in.';
  readonly fields = {
    kind: FieldSets.kind,
    name: AddOperationDefinition.NODE.name,
    id: AddOperationDefinition.NODE.id,
    as: AddOperationDefinition.NODE.as,
    flowAs: AddOperationDefinition.NODE.flowAs,
    outAs: OperationField.alias('Batch alias of the flow the add creates out of the new node (a splice: to the old successor; a prepend: to the anchor; else to `to`); E_USAGE when it creates none or two.'),
    refAs: FieldSets.refAs,
    ...FieldSets.placement,
    flows: OperationField.optional(FieldValues.references(2), 'Gateways only: two or more sequence flows to gather, one shared target (the gateway joins them in front of it) or one shared source (it forks them behind it).'),
    to:OperationField.optional(FieldValues.reference, 'Also connect the new node to this target (a branch that re-joins).'),
    lane: AddOperationDefinition.NODE.lane,
    ...FieldSets.flowIntoNode,
    ifAbsent: OperationField.optional(FieldValues.flag, 'With an explicit id: succeed without changes when the element already exists.'),
    set: FieldSets.elementKeys,
    process: AddOperationDefinition.NODE.process,
    blackBox: AddOperationDefinition.NODE.blackBox,
    members: AddOperationDefinition.NODE.members,
  };
  override readonly referenceKeys = ['after', 'before', 'flow', 'flows', 'in', 'on', 'to', 'lane', 'process', 'members'];
  override readonly aliasKeyOfNewId = { id: 'as', flowId: 'flowAs' };
  override readonly schemaRules = [...FieldSets.placementRules, FieldSets.noDefaultWithCondition, { if: { required: ['ifAbsent'], properties: { ifAbsent: { const: true } } }, then: { required: ['id'] } }];

  protected override check(operation: OperationCheck): void {
    const family = operation.kind();
    this.checkOutAs(operation, family);
    operation.placement();
    AddOperationDefinition.checkFlows(operation, family);
    operation.flowIntoNode();
    if (operation.fields['ifAbsent'] === true && operation.fields['id'] === undefined) {
      throw operation.fail((key) => `${key('ifAbsent')} needs an explicit ${key('id')} to check for`, RefusalWording.onlyInBatch('Add "id": "<Prefix>_<Name>" or drop ifAbsent.'));
    }
  }

  private static checkFlows(operation: OperationCheck, family: Family | undefined): void {
    if (operation.fields['flows'] === undefined) {
      return;
    }
    if (family && family !== 'gateway') {
      throw operation.fail((key) => `${key('flows')} gathers sequence flows through a gateway; ${operation.fields['kind']} is a ${family}`, (key) => `Add a gateway with ${key('flows')}, or splice the ${family} into one flow with ${key('flow')}.`);
    }
    const placed = operation.present(OperationCheck.PLACEMENT_KEYS);
    if (placed.length) {
      throw operation.fail((key) => `${placed.map(key).join(', ')} and ${key('flows')} cannot be combined`, (key) => `${key('flows')} places the gateway itself: in front of the shared target or behind the shared source.`);
    }
    const unfit = operation.present(['to', 'outAs', 'flowName', 'flowId', 'condition', 'language', 'default', 'flowAs']);
    if (unfit.length) {
      throw operation.fail((key) => `${unfit.map(key).join(', ')} cannot be combined with ${key('flows')}`, 'The gathered flows keep their names and conditions; name the new flow afterwards with set.');
    }
  }

  private checkOutAs(operation: OperationCheck, family: Family | undefined): void {
    if (operation.fields['outAs'] === undefined) {
      return;
    }
    if (family && !Kinds.FLOW_NODE_FAMILIES.has(family)) {
      throw operation.fail(`"outAs": add ${operation.fields['kind']} creates no sequence flow out of it`, 'Drop "outAs"; name a connection with a connect op that has "as".');
    }
    if (!operation.present(['after', 'before', 'flow', 'to']).length) {
      throw operation.fail('"outAs" names the flow out of the node and needs "after", "before", "flow" or "to"', 'With "in" or "on" alone no sequence flow leaves the node; give "to", or connect the node with a connect op that has "as".');
    }
  }
}
