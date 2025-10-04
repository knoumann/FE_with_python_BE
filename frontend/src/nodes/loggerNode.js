import BaseNode from "./baseNode";

export const LoggerNode = ({ id, data }) => (
  <BaseNode id={id} type="logger" title="Logger" data={data} />
);
