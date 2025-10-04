import BaseNode from "./baseNode";

export const OutputNode = ({ id, data }) => (
  <BaseNode id={id} type="customOutput" title="Output" data={data} />
);
