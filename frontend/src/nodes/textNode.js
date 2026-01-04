import { useEffect, useState } from "react";
import { BaseNode } from "./BaseNode";
import { useStore } from "../store";

const VARIABLE_REGEX = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

export default function TextNode({ id, data }) {
  const updateNodeField = useStore((s) => s.updateNodeField);
  const [text, setText] = useState(data?.text || "");

  useEffect(() => {
    // still parse variables for logic/demo
    const matches = [...text.matchAll(VARIABLE_REGEX)];
    const vars = [...new Set(matches.map(m => m[1]))];

    updateNodeField(id, "text", text);
    updateNodeField(id, "variables", vars);
  }, [text, id, updateNodeField]);

  return (
    <BaseNode
      title="Text"
      inputs={["input"]}     // ✅ STABLE HANDLE (FIX)
      outputs={["text"]}
    >
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="hello {{input}}"
        style={{ width: "100%", resize: "none" }}
      />
    </BaseNode>
  );
}
