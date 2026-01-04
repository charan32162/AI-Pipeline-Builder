import { BaseNode } from "./BaseNode";

export default function LoggerNode({ id }) {
    return (
        <BaseNode
            title="Logger"
            inputs={[`${id}-input`]}
            outputs={[`${id}-output`]}
        >
            <div style={{ fontSize: 12, color: "#555" }}>
                Logs incoming data
            </div>
        </BaseNode>
    );
}
