import { BaseNode } from './BaseNode';

const LLMNode = ({ id }) => {
  return (
    <BaseNode
      title="LLM"
      inputs={[`${id}-system`, `${id}-prompt`]}
      outputs={[`${id}-response`]}
    >
      <div>
        <div><strong>System</strong></div>
        <div><strong>Prompt</strong></div>

        <div style={{ marginTop: 8, color: '#555' }}>
          Model response
        </div>
      </div>
    </BaseNode>
  );
};

export default LLMNode;
