// submit.js
import { useStore } from "./store";
export const SubmitButton = () => {
  const { nodes, edges } = useStore();

  const handleClick = async () => {
    const pipeline = {
      nodes: nodes,
      edges: edges,
    };

    try {
      const res = await fetch("http://localhost:8000/pipelines/parse", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(pipeline),
      });

      const data = await res.json();
      alert(
        `Pipeline Summary:\n\n` +
          `Nodes: ${data.num_nodes}\n` +
          `Edges: ${data.num_edges}\n` +
          `Is DAG: ${data.is_dag ? "Yes" : "No"}`
      );
    } catch (err) {
      console.error("Submit failed", err);
      alert("Error submitting pipeline!");
    }
  };
  return (
    <div className="flex items-center justify-center mt-6">
      <button
        type="button"
        onClick={handleClick}
        className="bg-gradient-to-r from-purple-500 to-blue-500 
                   text-white font-medium py-2 px-6 rounded-full 
                   shadow-md hover:from-purple-600 hover:to-blue-600 
                   transition-transform transform hover:scale-105"
      >
        Submit
      </button>
    </div>
  );
};
