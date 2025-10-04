import BaseNode from "./baseNode";

export const FileNode = ({ id, data }) => (
  <BaseNode id={id} type="file" title="File" data={data} />
);
