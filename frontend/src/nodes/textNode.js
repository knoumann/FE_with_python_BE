import BaseNode from "./baseNode";

export const TextNode = ({ id, data }) => (
  <BaseNode id={id} type="Text" title="Text" data={data} />
);
