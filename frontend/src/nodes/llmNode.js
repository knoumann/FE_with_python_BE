import BaseNode from "./baseNode";

export const LLMNode = ({ id, data }) => (
  <BaseNode id={id} type="LLM" title="LLM" data={data} />
);
