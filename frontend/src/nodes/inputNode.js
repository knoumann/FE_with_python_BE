import BaseNode from "./baseNode";

export const InputNode = ({ id, data }) => (
  <BaseNode id={id} type="customInput" title="Input" data={data} />
);
