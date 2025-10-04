from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # frontend origin
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"Ping": "Pong"}

@app.post("/pipelines/parse")
async def parse_pipeline(pipeline: dict):
    nodes = pipeline.get("nodes", [])
    edges = pipeline.get("edges", [])
    num_nodes = len(nodes)
    num_edges = len(edges)

    # DAG check
    graph = {n["id"]: [] for n in nodes}
    for e in edges:
        graph[e["source"]].append(e["target"])

    visited, stack, is_dag = set(), set(), True

    def dfs(node):
        nonlocal is_dag
        if node in stack:
            is_dag = False
            return
        if node in visited:
            return
        visited.add(node)
        stack.add(node)
        for nei in graph.get(node, []):
            dfs(nei)
        stack.remove(node)

    for n in graph:
        if n not in visited:
            dfs(n)
    print(f"[DEBUG] Pipeline received → nodes={num_nodes}, edges={num_edges}, is_dag={is_dag}")

    return {
        "num_nodes": num_nodes,
        "num_edges": num_edges,
        "is_dag": is_dag,
    }
