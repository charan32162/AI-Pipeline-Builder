import { ReactFlowProvider } from "reactflow";
import { PipelineToolbar } from "./toolbar";
import { PipelineUI } from "./ui";
import { SubmitButton } from "./submit";
import { UndoButton } from "./UndoButton";

function App() {
  return (
    <ReactFlowProvider>
      <PipelineToolbar />
      <UndoButton />
      <PipelineUI />
      <SubmitButton />
    </ReactFlowProvider>
  );
}

export default App;
