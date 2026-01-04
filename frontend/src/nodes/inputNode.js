import { BaseNode } from "./BaseNode";

export default function InputNode({ id, data }) {
  return (
    <BaseNode
      title="Input"
      outputs={["input"]}   // MUST match TextNode
    >
      <div>
        <div>Name:</div>
        <input value="input" readOnly />
      </div>
    </BaseNode>
  );
}
