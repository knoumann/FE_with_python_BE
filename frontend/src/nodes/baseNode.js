// BaseNode.js
import React, {
  useEffect,
  useRef,
  useState,
  useMemo,
  useCallback,
} from "react";
import { Handle, Position } from "reactflow";
import { useStore } from "../store";

const ALLOWED_NODE_TYPES = [
  "customInput",
  "llm",
  "customOutput",
  "text",
  "file",
  "api",
  "condition",
  "logger",
  "math",
];

// helpers
const extractVariables = (text) =>
  Array.from(
    new Set(
      [...text.matchAll(/\{\{([A-Za-z_]\w*)\}\}/g)].map((m) => m[1].trim())
    )
  );

const normalizeType = (v) =>
  ALLOWED_NODE_TYPES.find(
    (nodeType) => nodeType.toLowerCase() === v.toLowerCase()
  );

const BaseNode = ({ id, title, type, data = {}, children }) => {
  const nodeRef = useRef(null);
  const headerRef = useRef(null);

  const [textValue, setTextValue] = useState("");
  const [variables, setVariables] = useState([]);
  const [size, setSize] = useState({ width: 300, height: 140 });
  const [name, setName] = useState(data?.name || id);
  const [fieldType, setFieldType] = useState(data?.type || "Text");

  // track new vars → auto node creation
  // track new vars → auto node creation
  useEffect(() => {
    if (type !== "Text") return;

    const uniq = extractVariables(textValue);

    // Only update if the variable set changed
    if (uniq.join(",") !== variables.join(",")) {
      const newVars = uniq.filter((v) => !variables.includes(v));

      newVars.forEach((v) => {
        const matchType = normalizeType(v);
        if (!matchType) return;

        const newNodeId = useStore.getState().getNodeID(matchType);
        useStore.getState().addNode({
          id: newNodeId,
          type: matchType,
          data: { label: matchType },
          position: {
            x: Math.random() * 400 + 100,
            y: Math.random() * 400 + 100,
          },
        });

        useStore.getState().onConnect({
          id: `edge-${newNodeId}-to-${id}-${v}`,
          source: newNodeId,
          sourceHandle: `${newNodeId}-output`,
          target: id,
          targetHandle: `${id}-${v}`,
        });
      });

      setVariables(uniq);
    }
  }, [textValue, type, variables, id]);

  // ResizeObserver for dynamic sizing
  useEffect(() => {
    if (!nodeRef.current) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ width: Math.round(width), height: Math.round(height) });
    });
    ro.observe(nodeRef.current);
    return () => ro.disconnect();
  }, []);

  // Inputs & Outputs by type
  const { inputs, outputs } = useMemo(() => {
    switch (type) {
      case "customInput":
        return { inputs: [], outputs: [`${id}-value`] };
      case "customOutput":
        return { inputs: [`${id}-value`], outputs: [] };
      case "Text":
        return {
          inputs: variables.map((v) => `${id}-${v}`),
          outputs: [`${id}-output`],
        };
      case "LLM":
        return {
          inputs: [`${id}-system`, `${id}-prompt`],
          outputs: [`${id}-response`],
        };
      case "math":
        return {
          inputs: [`${id}-a`, `${id}-b`],
          outputs: [`${id}-result`],
        };
      case "file":
        return {
          inputs: [`${id}-a`, `${id}-b`],
          outputs: [`${id}-result`],
        };
      case "logger":
        return {
          inputs: [`${id}-a`, `${id}-b`],
          outputs: [`${id}-result`],
        };
      case "api":
        return {
          inputs: [`${id}-a`, `${id}-b`],
          outputs: [`${id}-result`],
        };
      case "condition":
        return {
          inputs: [`${id}-a`, `${id}-b`],
          outputs: [`${id}-result`],
        };
      default:
        return { inputs: [], outputs: [] };
    }
  }, [type, variables, id]);

  // handle positioning
  const computeHandleTop = useCallback(
    (index, total) => {
      const headerH = headerRef.current?.offsetHeight || 48;
      const available = Math.max(
        24,
        size.height - headerH - 24 // padding
      );
      const spacing = available / (total + 1);
      return Math.round(headerH + 12 + spacing * (index + 1));
    },
    [size.height]
  );

  // auto sizing for Text node
  const autoMinWidth = useMemo(
    () =>
      type === "Text"
        ? Math.min(900, Math.max(240, Math.round(textValue.length * 7 + 80)))
        : 240,
    [textValue, type]
  );

  const autoMinHeight = useMemo(
    () =>
      type === "Text"
        ? Math.max(100, Math.round(textValue.split("\n").length * 22 + 80))
        : 120,
    [textValue, type]
  );

  // content renderer
  const renderContent = () => {
    if (children) return children;

    switch (type) {
      case "customInput":
      case "customOutput":
        return (
          <div className="flex flex-col gap-2 text-sm text-gray-700">
            <label className="flex flex-col text-xs text-gray-600">
              Name:
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 px-2 py-1 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </label>
            <label className="flex flex-col text-xs text-gray-600">
              Type:
              <select
                value={fieldType}
                onChange={(e) => setFieldType(e.target.value)}
                className="mt-1 px-2 py-1 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                <option value="Text">Text</option>
                <option value="Image">Image</option>
                <option value="File">File</option>
              </select>
            </label>
          </div>
        );
      case "file":
        return (
          <div className="flex flex-col gap-2 text-sm text-gray-700">
            <label className="flex flex-col text-xs text-gray-600">
              Name:
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 px-2 py-1 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </label>
            <label className="flex flex-col text-xs text-gray-600">
              Type:
              <select
                value={fieldType}
                onChange={(e) => setFieldType(e.target.value)}
                className="mt-1 px-2 py-1 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                <option value="Image">Image</option>
                <option value="File">File</option>
              </select>
            </label>
          </div>
        );
      case "Text":
        return (
          <div className="flex flex-col gap-2">
            <label className="flex flex-col text-xs text-white">
              <span>Enter text:</span>
              <textarea
                value={textValue}
                onChange={(e) => setTextValue(e.target.value)}
                placeholder="Type something... (use {{variable}})"
                className="mt-1 w-full px-3 py-2 border rounded-md text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/90 text-black"
                rows={Math.max(1, textValue.split("\n").length)}
                style={{
                  width: "100%",
                  minHeight: Math.max(40, textValue.split("\n").length * 20),
                }}
              />
            </label>
            {variables.length > 0 && (
              <div className="text-xs text-white/80 mt-1">
                Variables: {variables.join(", ")}
              </div>
            )}
          </div>
        );
      default:
        break;
    }

    return <p className="text-sm text-white">Node: {type}</p>;
  };

  return (
    <div
      ref={nodeRef}
      className="relative bg-gradient-to-br from-purple-600 via-indigo-700 to-black border border-white/10 rounded-2xl shadow-lg p-4 flex flex-col"
      style={{ minWidth: autoMinWidth, minHeight: autoMinHeight }}
    >
      <div ref={headerRef} className="mb-2">
        <h4 className="text-base font-semibold text-white tracking-wide drop-shadow">
          {title}
        </h4>
      </div>

      {/* Inputs */}
      {inputs.map((input, i) => (
        <Handle
          key={`in-${input}`}
          type="target"
          position={Position.Left}
          id={input}
          style={{ top: computeHandleTop(i, inputs.length) }}
          className="!w-3 !h-3 !bg-gradient-to-r from-purple-400 to-blue-500 !border-2 !border-white rounded-full shadow-md hover:!scale-125 hover:!brightness-125 transition"
        />
      ))}

      {/* Content */}
      <div className="mt-2 p-3 bg-white/10 rounded-lg text-sm text-black min-w-0">
        {renderContent()}
      </div>

      {/* Outputs */}
      {outputs.map((output, i) => (
        <Handle
          key={`out-${output}`}
          type="source"
          position={Position.Right}
          id={output}
          style={{ top: computeHandleTop(i, outputs.length) }}
          className="!w-3 !h-3 !bg-gradient-to-r from-green-400 to-emerald-500 !border-2 !border-white rounded-full shadow-md hover:!scale-125 hover:!brightness-125 transition"
        />
      ))}
    </div>
  );
};

export default BaseNode;
