import { useStore } from "./store";

export const SubmitButton = () => {
  const handleSubmit = async () => {
    const { nodes, edges } = useStore.getState();

    // -------------------------------
    // LEVEL 2 – VALIDATION
    // -------------------------------
    if (nodes.length === 0) {
      alert("No nodes in pipeline");
      return;
    }

    if (edges.length === 0) {
      alert("No connections found");
      return;
    }

    const hasInput = nodes.some((n) => n.type === "input");
    const hasLLM = nodes.some((n) => n.type === "llm");
    const hasOutput = nodes.some((n) => n.type === "output");

    if (!hasInput || !hasLLM || !hasOutput) {
      alert("Pipeline must contain Input → LLM → Output");
      return;
    }

    // -------------------------------
    // LEVEL 3 – LOCAL EXECUTION (DEMO)
    // -------------------------------
    const inputNode = nodes.find((n) => n.type === "input");
    const inputValue = inputNode?.data?.name || "input_1";

    const textNode = nodes.find((n) => n.type === "text");
    let textOutput = "";

    if (textNode) {
      const rawText = textNode.data?.text || "{{input}}";
      textOutput = rawText.replace("{{input}}", inputValue);
    }

    const llmResponse = `LLM processed: "${textOutput}"`;

    console.log("🚀 LOCAL PIPELINE RESULT");
    console.log({ inputValue, textOutput, llmResponse });

    // -------------------------------
    // LEVEL 4 – BACKEND INTEGRATION
    // -------------------------------
    try {
      const response = await fetch(
        "http://127.0.0.1:8000/pipelines/parse",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ nodes, edges }),
        }
      );

      const data = await response.json();

      alert(
        `Pipeline Analysis ✅

Nodes: ${data.num_nodes}
Edges: ${data.num_edges}
Is DAG: ${data.is_dag ? "Yes ✅" : "No ❌"}

LLM Output:
${llmResponse}`
      );
    } catch (error) {
      console.error(error);
      alert("❌ Backend connection failed");
    }
  };

  return (
    <div style={{ textAlign: "center", margin: "20px" }}>
      <button className="action-btn" onClick={handleSubmit}>
        Submit Pipeline
      </button>
    </div>
  );
};
