# VectorShift Frontend Technical Assessment

This project was built as part of the VectorShift Frontend Technical Assessment.  
It is a simple visual pipeline builder where users can create and connect nodes, and the pipeline is validated using a backend API.

---

## What this project does

- Lets users create a pipeline using drag-and-drop nodes
- Nodes can be connected visually to define data flow
- The Text node supports variables like `{{input}}`
- The pipeline is sent to a backend which checks:
  - how many nodes and edges exist
  - whether the pipeline is a valid DAG (no cycles)
- The result is shown to the user in an alert

---

## Technologies used

**Frontend**
- React
- React Flow
- Zustand
- JavaScript
- CSS

**Backend**
- Python
- FastAPI

---

## Node types

- Input
- Text
- LLM
- Output
- Logger

All nodes share a common base component to avoid repeated code.

---

## How to run the project

### Start the backend
```bash
cd backend
uvicorn main:app --reload

Backend will run at:

http://127.0.0.1:8000


Swagger docs:

http://127.0.0.1:8000/docs

Start the frontend
cd frontend
npm install
npm start


Frontend will run at:

http://localhost:3000

How it works (simple flow)

Drag nodes from the toolbar

Connect them to form a pipeline

Use variables like {{input}} in the Text node

Click Submit Pipeline

Backend validates the pipeline and returns results

Results are shown in an alert

Example backend response
{
  "num_nodes": 5,
  "num_edges": 4,
  "is_dag": true
}

Why this project

This project shows how visual workflow tools work in real applications, especially for AI pipelines.
It also demonstrates frontend-backend integration and graph validation.

Author

GitHub: https://github.com/charan32162