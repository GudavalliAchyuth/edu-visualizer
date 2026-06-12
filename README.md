<h1 align="center">🚀 EDU Visualizer</h1>

<p align="center">
  <strong>An Interactive 2.5D Data Structures & Algorithms Learning Platform Powered by AI</strong>
</p>

---

## 📌 The Problem
Abstract concepts like dynamic memory allocation, heuristic pathfinding, and recursion call stacks can make computer science daunting for beginners. Static textbooks and dry code snippets often fail to bridge the gap between complex algorithmic logic and actual comprehension.

## 💡 The Solution
**EDU Visualizer** is a full-stack, interactive learning ecosystem designed to turn static theory into an engaging, visual laboratory. It introduces a unified **Visualize ➔ Learn ➔ Test** closed-loop environment, allowing students to physically manipulate data structures, watch execution architectures unfold in real-time, and consult a context-aware AI Theory Mentor.

---

## 🌟 Key Features

* **10+ Interactive Modules:** Real-time visual manipulation of Arrays, Linked Lists, Stacks, Queues, Binary Search Trees, Min/Max Heaps, and Graphs.
* **Dual-View Algorithmic Sorting:** Toggle seamlessly between classic bar graphs and a contiguous array view utilizing dynamic Bezier curves for element swaps.
* **Live Blueprint Execution:** As an algorithm runs, the built-in execution panel highlights the active pseudocode line-by-line, wiring the visual animation directly to the underlying programming logic.
* **Advanced Pathfinding Grid:** Custom grid environments for A* Search, Dijkstra, BFS, and DFS. Computes real-time optimal routing coordinates via heuristic G, H, and F scores around dynamic blockades.
* **AI Theory Mentor:** Powered by the Google Gemini API, the platform acts as a state machine. It intercepts the user's active module variables to deliver hyper-targeted, context-specific explanations rather than generalized clutter.
* **Dynamic Assessment Engine:** A built-in evaluation module that parses structured JSON payloads from the LLM to generate context-specific multiple-choice questions, correct indexes, and deterministic diagnostic feedback completely on the fly.

---

## 🛠️ Technical Architecture

### **Frontend**
* **React.js (Vite):** Core SPA framework.
* **Tailwind CSS:** Modern, responsive UI design and strict layout constraints.
* **Custom Animation Engine:** State-driven CSS and canvas logic to guarantee fluid element transitions across all modules.

### **Backend & AI**
* **Python / FastAPI:** High-performance asynchronous backend server.
* **Google Gemini API:** Core LLM driving the AI Theory Mentor and Dynamic JSON Quiz generation.
* **Axios:** Decoupled networking layer handling robust communication pipelines with low-latency updates.

---

## 🚀 Run Locally

**1. Clone the repository:**
```bash
git clone [https://github.com/YOUR_USERNAME/edu-visualizer.git](https://github.com/YOUR_USERNAME/edu-visualizer.git)
cd edu-visualizer
