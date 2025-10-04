// toolbar.js

import { DraggableNode } from "./draggableNode";

export const PipelineToolbar = () => {
  return (
    <div className="p-4">
      <div className="mt-5 flex flex-wrap gap-4">
        <DraggableNode
          type="customInput"
          label="Input"
          className="px-5 py-2 rounded-full font-medium text-white 
                     bg-gradient-to-r from-purple-500 to-blue-500 
                     shadow-md hover:shadow-lg hover:scale-105 
                     transition-transform duration-200"
        />
        <DraggableNode
          type="llm"
          label="LLM"
          className="px-5 py-2 rounded-full font-medium text-white 
                     bg-gradient-to-r from-pink-500 to-purple-600 
                     shadow-md hover:shadow-lg hover:scale-105 
                     transition-transform duration-200"
        />
        <DraggableNode
          type="customOutput"
          label="Output"
          className="px-5 py-2 rounded-full font-medium text-white 
                     bg-gradient-to-r from-green-500 to-teal-500 
                     shadow-md hover:shadow-lg hover:scale-105 
                     transition-transform duration-200"
        />
        <DraggableNode
          type="text"
          label="Text"
          className="px-5 py-2 rounded-full font-medium text-white 
                     bg-gradient-to-r from-indigo-500 to-cyan-500 
                     shadow-md hover:shadow-lg hover:scale-105 
                     transition-transform duration-200"
        />
        <DraggableNode
          type="file"
          label="File"
          className="px-5 py-2 rounded-full font-medium text-white 
                     bg-gradient-to-r from-indigo-500 to-cyan-500 
                     shadow-md hover:shadow-lg hover:scale-105 
                     transition-transform duration-200"
        />
        <DraggableNode
          type="api"
          label="CallAPI"
          className="px-5 py-2 rounded-full font-medium text-white 
                     bg-gradient-to-r from-indigo-500 to-cyan-500 
                     shadow-md hover:shadow-lg hover:scale-105 
                     transition-transform duration-200"
        />
        <DraggableNode
          type="condition"
          label="Condition"
          className="px-5 py-2 rounded-full font-medium text-white 
                     bg-gradient-to-r from-indigo-500 to-cyan-500 
                     shadow-md hover:shadow-lg hover:scale-105 
                     transition-transform duration-200"
        />
        <DraggableNode
          type="logger"
          label="Logger"
          className="px-5 py-2 rounded-full font-medium text-white 
                     bg-gradient-to-r from-indigo-500 to-cyan-500 
                     shadow-md hover:shadow-lg hover:scale-105 
                     transition-transform duration-200"
        />
        <DraggableNode
          type="math"
          label="Math"
          className="px-5 py-2 rounded-full font-medium text-white 
                     bg-gradient-to-r from-indigo-500 to-cyan-500 
                     shadow-md hover:shadow-lg hover:scale-105 
                     transition-transform duration-200"
        />
      </div>
    </div>
  );
};
