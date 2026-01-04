import { Handle, Position } from "reactflow";

export const BaseNode = ({
    title,
    children,
    inputs = [],
    outputs = [],
}) => {
    return (
        <div className="node-card">
            {inputs.map((input, index) => (
                <Handle
                    key={input}
                    type="target"
                    position={Position.Left}
                    id={input}
                    style={{
                        top: `${((index + 1) * 100) / (inputs.length + 1)}%`,
                    }}
                />
            ))}

            <div className="node-title">{title}</div>

            <div>{children}</div>

            {outputs.map((output, index) => (
                <Handle
                    key={output}
                    type="source"
                    position={Position.Right}
                    id={output}
                    style={{
                        top: `${((index + 1) * 100) / (outputs.length + 1)}%`,
                    }}
                />
            ))}
        </div>
    );
};
