import BaseNode from "./baseNode";

export const ConditionNode = ({ id, data }) => (
  <BaseNode id={id} type="condition" title="Condition" data={data} />
);
