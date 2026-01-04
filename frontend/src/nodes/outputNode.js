import { BaseNode } from './BaseNode';

export default function OutputNode({ id }) {
  return (
    <BaseNode
      title="Output"
      inputs={[`${id}-value`]}
    >
      <div>
        <div>Name:</div>
        <input defaultValue="output_1" />
      </div>

      <div>
        <div>Type:</div>
        <select>
          <option>Text</option>
          <option>File</option>
        </select>
      </div>
    </BaseNode>
  );
}
