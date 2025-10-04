import BaseNode from "./baseNode";

export const CallAPINode = ({ id, data }) => (
  <BaseNode id={id} type="api" title="API Call" data={data} />
);
