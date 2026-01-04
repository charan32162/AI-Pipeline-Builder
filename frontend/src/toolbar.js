import { DraggableNode } from "./draggableNode";

export const PipelineToolbar = () => {
    return (
        <div className="toolbar">
            <DraggableNode type="input" label="Input" />
            <DraggableNode type="llm" label="LLM" />
            <DraggableNode type="output" label="Output" />
            <DraggableNode type="text" label="Text" />
            <DraggableNode type="logger" label="Logger" />
        </div>
    );
};
