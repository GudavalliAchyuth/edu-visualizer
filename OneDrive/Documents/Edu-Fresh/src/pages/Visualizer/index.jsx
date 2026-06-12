import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import LinkedListCanvas from "../../components/Visualizer/LinkedListCanvas";
import StackCanvas from "../../components/Visualizer/StackCanvas";
import QueueCanvas from "../../components/Visualizer/QueueCanvas";
import TreeCanvas from "../../components/Visualizer/TreeCanvas";
import GraphCanvas from "../../components/Visualizer/GraphCanvas";
import SortingCanvas from "../../components/Visualizer/SortingCanvas";
import HeapCanvas from "../../components/Visualizer/HeapCanvas"; 
import MinHeapCanvas from "../../components/Visualizer/MinHeapCanvas";
import PathfindingCanvas from "../../components/Visualizer/PathfindingCanvas";
import ArrayCanvas from "../../components/Visualizer/ArrayCanvas";

// --- Recursive Visual Split/Merge Tree Layout Node ---
function MergeNode({ values, active }) {
  return (
    <div
      className={`border rounded-lg px-4 py-2 text-sm font-mono transition-all duration-500 font-bold ${
        active
          ? "bg-green-500 scale-110 shadow-lg shadow-green-500/50 text-slate-950 border-green-400"
          : "bg-slate-800 text-white border-slate-700"
      }`}
    >
      {Array.isArray(values) ? values.join(" ") : "Empty"}
    </div>
  );
}

function buildMergeTree(arr, level = 0, nodes = []) {
  nodes.push({ id: nodes.length, level, values: [...arr], type: "split" });
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const left = buildMergeTree(arr.slice(0, mid), level + 1, nodes);
  const right = buildMergeTree(arr.slice(mid), level + 1, nodes);
  const merged = [...left, ...right].sort((a, b) => a - b);
  nodes.push({ id: nodes.length, level, values: merged, type: "merge" });
  return merged;
}

function buildQuickTree(arr, level = 0, nodes = []) {
  if (!Array.isArray(arr) || arr.length === 0) return;
  nodes.push({ id: nodes.length, level, values: [...arr], type: "partition" });
  if (arr.length <= 1) return;
  const pivotVal = arr[arr.length - 1];
  const leftSubarray = [];
  const rightSubarray = [];
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] < pivotVal) leftSubarray.push(arr[i]);
    else rightSubarray.push(arr[i]);
  }
  buildQuickTree(leftSubarray, level + 1, nodes);
  buildQuickTree(rightSubarray, level + 1, nodes);
}

const initialTree = {
  value: 50,
  left: { value: 30, left: { value: 20, left: null, right: null }, right: { value: 40, left: null, right: null } },
  right: { value: 70, left: { value: 60, left: null, right: null }, right: { value: 80, left: null, right: null } },
};

const dsInfo = {
  linkedlist: { title: "Linked List", description: "A linear data structure where nodes are connected using pointers.", complexity: { "Search": "O(n)", "Insert": "O(1)", "Delete": "O(1)" }, usage: "Used in music playlists, browser history, undo-redo systems." },
  stack: { title: "Stack", description: "Follows Last In First Out (LIFO).", complexity: { "Push": "O(1)", "Pop": "O(1)", "Peek": "O(1)" }, usage: "Function calls, recursion, undo operations." },
  queue: { title: "Queue", description: "Follows First In First Out (FIFO).", complexity: { "Enqueue": "O(1)", "Dequeue": "O(1)", "Front": "O(1)" }, usage: "CPU scheduling, printers, task queues." },
  tree: { title: "Binary Search Tree", description: "Hierarchical structure with left and right children.", complexity: { "Search": "O(log n)", "Insert": "O(log n)", "Delete": "O(log n)" }, usage: "Databases, file systems, indexing." },
  heap: { title: "Max Heap", description: "A complete binary tree where the parent node value is always greater than or equal to its children.", complexity: { "Get Max": "O(1)", "Insert": "O(log n)", "Delete Root": "O(log n)" }, usage: "Priority queues, scheduling algorithms, Heap Sort." },
  minheap: { title: "Min Heap", description: "A complete binary tree where the parent node value is always less than or equal to its children.", complexity: { "Get Min": "O(1)", "Insert": "O(log n)", "Delete Root": "O(log n)" }, usage: "Priority queues (ascending), Dijkstra's shortest path, Prim's spanning tree." },
  graph: { title: "Graph", description: "Collection of vertices connected by edges.", complexity: { "BFS": "O(V + E)", "DFS": "O(V + E)" }, usage: "Maps, social networks, recommendation systems." },
  sorting: { title: "Sorting", description: "Arrange data in a particular order.", complexity: { "Bubble Sort": "O(n²)", "Merge Sort": "O(n log n)", "Quick Sort": "O(n log n)" }, usage: "Databases, searching, analytics." },
  pathfinding: { title: "Pathfinding Grid", description: "A 2D node map matrix utilized to simulate short path computations around obstacle blocks.", complexity: { "BFS / DFS": "O(V + E)", "Dijkstra": "O((V + E) log V)", "A* Search": "O(b^d) worst" }, usage: "GPS mapping engines, video game AI routing, network packet tracking." },
  array: { title: "Array", description: "A collection of items stored at contiguous memory locations.", complexity: { "Access": "O(1)", "Search": "O(n)", "Insertion": "O(n)", "Deletion": "O(n)" }, usage: "Storing lookup tables, buffer memory segments, mathematical matrices." }
};

const algorithmInfo = {
  "Bubble Sort": { description: "Repeatedly compares adjacent elements and swaps them if they are in the wrong order.", best: "O(n)", average: "O(n²)", worst: "O(n²)" },
  "Selection Sort": { description: "Finds the minimum element and places it at the beginning in each pass.", best: "O(n²)", average: "O(n²)", worst: "O(n²)" },
  "Insertion Sort": { description: "Builds the sorted array one element at a time.", best: "O(n)", average: "O(n²)", worst: "O(n²)" },
  "Merge Sort": { description: "Divides the array recursively and merges sorted halves.", best: "O(n log n)", average: "O(n log n)", worst: "O(n log n)" },
  "Quick Sort": { description: "Uses a pivot to partition the array and sort recursively.", best: "O(n log n)", average: "O(n log n)", worst: "O(n²)" },
};

const bubbleCode = ["for i = 0 to n-1", "  for j = 0 to n-i-1", "    if arr[j] > arr[j+1]", "      swap(arr[j], arr[j+1])"];
const selectionCode = ["for i = 0 to n-1", "  min_idx = i", "  for j = i+1 to n", "    if arr[j] < arr[min_idx] then min_idx = j", "  swap(arr[i], arr[min_idx])"];
const insertionCode = ["for i = 1 to n", "  key = arr[i]", "  while j >= 0 and arr[j] > key", "    arr[j+1] = arr[j]", "  arr[j+1] = key"];
const mergeCode = ["split array into left and right halves", "recursively sort left and right halves", "merge sorted sub-arrays together step-by-step"];
const quickCode = ["select highest index value as pivot node", "partition collection around select pivot point", "recursively quicksort left and right fragments"];

// --- Recursive BST Helper Functions ---
function insertBST(node, value) {
  if (!node) return { value, left: null, right: null };
  if (value < node.value) return { ...node, left: insertBST(node.left, value) };
  if (value > node.value) return { ...node, right: insertBST(node.right, value) };
  return node;
}

const searchBST = (node, value, path = []) => {
  if (!node) return path;
  path.push(node.value);
  if (node.value === value) return path;
  if (value < node.value) return searchBST(node.left, value, path);
  return searchBST(node.right, value, path);
};

const inorderTraversal = (node, result = []) => {
  if (!node) return result;
  inorderTraversal(node.left, result);
  result.push(node.value);
  inorderTraversal(node.right, result);
  return result;
};

const preorderTraversal = (node, result = []) => {
  if (!node) return result;
  result.push(node.value);
  preorderTraversal(node.left, result);
  preorderTraversal(node.right, result);
  return result;
};

const postorderTraversal = (node, result = []) => {
  if (!node) return result;
  postorderTraversal(node.left, result);
  postorderTraversal(node.right, result);
  result.push(node.value);
  return result;
};

const levelOrderTraversal = (root) => {
  if (!root) return [];
  const queue = [root];
  const result = [];
  while (queue.length) {
    const node = queue.shift();
    result.push(node.value);
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  return result;
};

function deleteBST(root, value) {
  if (!root) return null;
  if (value < root.value) return { ...root, left: deleteBST(root.left, value) };
  if (value > root.value) return { ...root, right: deleteBST(root.right, value) };
  if (!root.left) return root.right;
  if (!root.right) return root.left;
  let successor = root.right;
  while (successor.left) successor = successor.left;
  return { ...root, value: successor.value, right: deleteBST(root.right, successor.value) };
}

const countNodes = (node) => { if (!node) return 0; return 1 + countNodes(node.left) + countNodes(node.right); };
const countLeaves = (node) => { if (!node) return 0; if (!node.left && !node.right) return 1; return countLeaves(node.left) + countLeaves(node.right); };
const treeHeight = (node) => { if (!node) return 0; return 1 + Math.max(treeHeight(node.left), treeHeight(node.right)); };

export default function Visualizer() {
  const [nodes, setNodes] = useState([{ value: 10, address: "0x100" }, { value: 20, address: "0x104" }, { value: 30, address: "0x108" }]);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [inputValue, setInputValue] = useState("");
  const [speed, setSpeed] = useState(800);
  const [status, setStatus] = useState("Idle");
  const [selectedDS, setSelectedDS] = useState("linkedlist");

  // Primitive Dense Array Functional States
  const [array, setArray] = useState([10, 20, 30, 40]);
  const [activeArrayIndex, setActiveArrayIndex] = useState(-1);
  const [primitiveArrayInput, setPrimitiveArrayInput] = useState("");
  const [arrayIndex, setArrayIndex] = useState("");
  const [arrayMessage, setArrayMessage] = useState("");
  const [selectedArrayValue, setSelectedArrayValue] = useState(null);
  const [searchPath, setSearchPath] = useState([]);
  const [accessIndex, setAccessIndex] = useState("");

  const [stack, setStack] = useState([10, 20, 30]);
  const [queue, setQueue] = useState([10, 20, 30]);
  const [stackInput, setStackInput] = useState("");
  const [queueInput, setQueueInput] = useState("");
  
  // Upgraded Object-Based Tree States
  const [tree, setTree] = useState(initialTree);
  const [activeTreeValue, setActiveTreeValue] = useState(null);
  const [treeInput, setTreeInput] = useState("");
  const [treeSearchPath, setTreeSearchPath] = useState([]);
  const [searchResult, setSearchResult] = useState("");
  const [traversalResult, setTraversalResult] = useState([]);
  const [traversalIndex, setTraversalIndex] = useState(-1);
  const [traversalType, setTraversalType] = useState("");

  // Graph Visualization Engine States
  const [graph, setGraph] = useState({ A: ["B", "C"], B: ["D"], C: ["D"], D: [] });
  const [activeGraphNode, setActiveGraphNode] = useState(null);
  const [newNode, setNewNode] = useState("");
  const [source, setSource] = useState("");
  const [target, setTarget] = useState("");
  const [edgeWeight, setEdgeWeight] = useState("");
  const [isDirected, setIsDirected] = useState(true);

  // Live Step Animation State Trackers
  const [currentQueue, setCurrentQueue] = useState([]);
  const [currentStack, setCurrentStack] = useState([]);
  const [graphOrder, setGraphOrder] = useState([]);

  // Sorting Visualizer Base States
  const [sortingArray, setSortingArray] = useState([40, 10, 60, 20, 30]);
  const [originalArray, setOriginalArray] = useState([40, 10, 60, 20, 30]);
  const [activeBars, setActiveBars] = useState([]);
  const [arrayInput, setArrayInput] = useState("40,10,60,20,30");
  const [selectedAlgorithm, setSelectedAlgorithm] = useState("Bubble Sort");
  const [comparisons, setComparisons] = useState(0);
  const [swaps, setSwaps] = useState(0);
  const [currentOperation, setCurrentOperation] = useState("Idle");
  const [pivot, setPivot] = useState(null);
  const [steps, setSteps] = useState([]);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeLine, setActiveLine] = useState(0);

  // Sorting Visualizer Tree-Capture Recursion States
  const [recursionSteps, setRecursionSteps] = useState([]);
  const [currentRecursionStep, setCurrentRecursionStep] = useState(null);
  const [mergeTree, setMergeTree] = useState([]);
  const [quickTree, setQuickTree] = useState([]);
  const [activeTreeNode, setActiveTreeNode] = useState(null);
  const [currentLevel, setCurrentLevel] = useState(0);
  const [treeStep, setTreeStep] = useState(0);

  // Heap Visualizer States
  const [heap, setHeap] = useState([90, 70, 60, 40, 50, 30]);
  const [heapInput, setHeapInput] = useState(""); 
  const [activeHeapIndex, setActiveHeapIndex] = useState(-1); 
  const [heapSteps, setHeapSteps] = useState([]);
  const [heapStepIndex, setHeapStepIndex] = useState(0);
  const [heapPlaying, setHeapPlaying] = useState(false);
  const [heapOperation, setHeapOperation] = useState("Idle");

  // Min Heap Visualizer States
  const [minHeap, setMinHeap] = useState([10, 20, 30, 40, 50, 60]);
  const [minHeapInput, setMinHeapInput] = useState("");
  const [activeMinHeapIndex, setActiveMinHeapIndex] = useState(-1);
  const [minHeapSteps, setMinHeapSteps] = useState([]);
  const [minHeapStepIndex, setMinHeapStepIndex] = useState(0);
  const [minHeapPlaying, setMinHeapPlaying] = useState(false);
  const [minHeapOperation, setMinHeapOperation] = useState("Idle");

  // Pathfinding Visualizer Grid State Tracker
  const [grid, setGrid] = useState(Array(10).fill().map(() => Array(10).fill("empty")));
  const [pathSteps, setPathSteps] = useState([]);
  const [pathStepIndex, setPathStepIndex] = useState(0);
  const [pathPlaying, setPathPlaying] = useState(false);
  const [currentCell, setCurrentCell] = useState(null);
  const [currentAlgorithm, setCurrentAlgorithm] = useState("None");
  const [visitedCount, setVisitedCount] = useState(0);
  const [queueView, setQueueView] = useState([]);
  const [stackView, setStackView] = useState([]);
  const [frontier, setFrontier] = useState([]);
  const [parentMap, setParentMap] = useState({});
  const [currentCost, setCurrentCost] = useState(0);
  const [gScore, setGScore] = useState(0);
  const [hScore, setHScore] = useState(0);
  const [fScore, setFScore] = useState(0);
  const [pathStatus, setPathStatus] = useState("Idle");
  const [editMode, setEditMode] = useState("wall");
  const [weightValue, setWeightValue] = useState(5);
  const [showMenu, setShowMenu] = useState(false);
  const [mentorQuestion, setMentorQuestion] = useState("");
  const [mentorAnswer, setMentorAnswer] = useState("");
  const [mentorLoading, setMentorLoading] = useState(false);

// --- NEW: AI Quiz States ---
  const [quizMode, setQuizMode] = useState(false);
  const [quizLoading, setQuizLoading] = useState(false);
  const [quizData, setQuizData] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  // Restore Tree calculations inside the component body so they don't crash
  const nodeCount = countNodes(tree);
  const leafCount = countLeaves(tree);
  const height = treeHeight(tree);

  // Pathfinding Coordinate Initializations
  useEffect(() => {
    const newGrid = Array(10).fill().map(() => Array(10).fill("empty"));
    newGrid[0][0] = "start";
    newGrid[9][9] = "end";
    setGrid(newGrid);
  }, []);

  // Playback Animation Pipeline Engine (Sorting Visualizer)
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentFrame((prev) => {
        if (prev >= steps.length - 1) { setIsPlaying(false); return prev; }
        return prev + 1;
      });
    }, speed);
    return () => clearInterval(interval);
  }, [isPlaying, steps, speed]);

  // Sync snapshot array parameters on step cycle iterations
  useEffect(() => {
    if (selectedDS === "sorting" && steps.length > 0 && steps[currentFrame]) {
      const currentSnapshot = steps[currentFrame];
      setSortingArray(currentSnapshot.array);
      setActiveBars(currentSnapshot.activeBars || []);
      setComparisons(currentSnapshot.comparisons);
      setSwaps(currentSnapshot.swaps);
      setCurrentOperation(currentSnapshot.currentOperation);
      setPivot(currentSnapshot.pivot);
      setActiveLine(currentSnapshot.activeLine);
    }
  }, [currentFrame, steps, selectedDS]);

  // Auto Update Recursion Step Tree During Sorting Animation Frame Shifts
  useEffect(() => {
    if (recursionSteps.length === 0) return;
    const step = recursionSteps[currentFrame];
    if (!step) return;
    setCurrentRecursionStep(step);
  }, [currentFrame, recursionSteps]);

  // Automated Timeline Node Highlighting Engine for Execution Trees
  useEffect(() => {
    const targetTree = selectedAlgorithm === "Merge Sort" ? mergeTree : quickTree;
    if (!Array.isArray(targetTree) || targetTree.length === 0) return;
    let index = 0;
    const interval = setInterval(() => {
      if (targetTree[index] && targetTree[index].id !== undefined) {
        setActiveTreeNode(targetTree[index].id);
        setCurrentLevel(targetTree[index].level ?? 0);
        setTreeStep(index + 1);
      }
      index++;
      if (index >= targetTree.length) clearInterval(interval);
    }, speed);
    return () => clearInterval(interval);
  }, [mergeTree, quickTree, selectedAlgorithm, speed]);

  // Max Heap Auto Player Engine
  useEffect(() => {
    if (!heapPlaying) return;
    const interval = setInterval(() => {
      setHeapStepIndex((prev) => {
        if (prev >= heapSteps.length - 1) { setHeapPlaying(false); return prev; }
        return prev + 1;
      });
    }, speed);
    return () => clearInterval(interval);
  }, [heapPlaying, heapSteps, speed]);

  useEffect(() => {
    if (!heapSteps.length || !heapSteps[heapStepIndex]) return;
    const frame = heapSteps[heapStepIndex];
    setHeap(frame.array);
    setActiveHeapIndex(frame.index);
    setHeapOperation(frame.op);
  }, [heapStepIndex, heapSteps]);

  // Min Heap Auto Player Engine
  useEffect(() => {
    if (!minHeapPlaying) return;
    const interval = setInterval(() => {
      setMinHeapStepIndex((prev) => {
        if (prev >= minHeapSteps.length - 1) { setMinHeapPlaying(false); return prev; }
        return prev + 1;
      });
    }, speed);
    return () => clearInterval(interval);
  }, [minHeapPlaying, minHeapSteps, speed]);

  useEffect(() => {
    if (!minHeapSteps.length || !minHeapSteps[minHeapStepIndex]) return;
    const frame = minHeapSteps[minHeapStepIndex];
    setMinHeap(frame.array);
    setActiveMinHeapIndex(frame.index);
    setMinHeapOperation(frame.op);
  }, [minHeapStepIndex, minHeapSteps]);

  // Automated Player Hook for Pathfinding Visualizations
  useEffect(() => {
    if (!pathPlaying) return;
    const interval = setInterval(() => {
      setPathStepIndex(prev => {
        if (prev >= pathSteps.length - 1) { setPathPlaying(false); return prev; }
        return prev + 1;
      });
    }, speed);
    return () => clearInterval(interval);
  }, [pathPlaying, pathSteps, speed]);

  // Frame Sync Engine for Pathfinding Visualizations
  useEffect(() => {
    if (pathSteps.length === 0) return;
    const step = pathSteps[pathStepIndex];
    if (!step) return;

    setGrid(step.grid);
    setCurrentCell(step.currentCell);
    setFrontier(step.frontier || []);
    setQueueView(step.queueView || []);
    setStackView(step.stackView || []);
    setVisitedCount(step.visitedCount || 0);
    setParentMap(step.parentMap || {});
    
    if (step.currentCost !== undefined) setCurrentCost(step.currentCost);
    if (step.gScore !== undefined) setGScore(step.gScore);
    if (step.hScore !== undefined) setHScore(step.hScore);
    if (step.fScore !== undefined) setFScore(step.fScore);
    if (step.status !== undefined) setPathStatus(step.status);
  }, [pathStepIndex, pathSteps]);

  // ==========================================
  // HELPER FUNCTIONS 
  // ==========================================

  function getPseudocodeLines() {
    switch (selectedAlgorithm) {
      case "Bubble Sort": return bubbleCode;
      case "Selection Sort": return selectionCode;
      case "Insertion Sort": return insertionCode;
      case "Merge Sort": return mergeCode;
      case "Quick Sort": return quickCode;
      default: return [];
    }
  }

  function editCell(row, col) {
    const newGrid = [...grid];
    if (newGrid[row][col] === "start" || newGrid[row][col] === "end") return;

    if (editMode === "wall") {
      newGrid[row][col] = newGrid[row][col] === "wall" ? "empty" : "wall";
    }

    if (editMode === "weight") {
      const isCurrentlyWeight = typeof newGrid[row][col] === "object" && newGrid[row][col].type === "weight";
      newGrid[row][col] = isCurrentlyWeight ? "empty" : { type: "weight", cost: weightValue };
    }

    setGrid(newGrid);
  }

  function runSort() {
    if (selectedAlgorithm === "Merge Sort") {
      setQuickTree([]);
    } else if (selectedAlgorithm === "Quick Sort") {
      setMergeTree([]);
    } else {
      setMergeTree([]);
      setQuickTree([]);
    }

    switch (selectedAlgorithm) {
      case "Bubble Sort": buildBubbleSortSteps(); break;
      case "Selection Sort": buildSelectionSortSteps(); break;
      case "Insertion Sort": buildInsertionSortSteps(); break;
      case "Merge Sort": buildMergeSortSteps(); break;
      case "Quick Sort": buildQuickSortSteps(); break;
      default: break;
    }
    setCurrentFrame(0);
    setIsPlaying(true);
  }

  // Primitive Contiguous Array Algorithmic Operations
  function insertArrayEnd() {
    if (!primitiveArrayInput) return;
    setArray([...array, Number(primitiveArrayInput)]);
    setPrimitiveArrayInput("");
  }
  function deleteArrayEnd() {
    if (array.length === 0) return;
    setArray(array.slice(0, -1));
  }
  function reverseArray() { setArray([...array].reverse()); }
  function insertArrayAtIndex() {
    const value = Number(primitiveArrayInput);
    const index = Number(arrayIndex);
    if (isNaN(value) || isNaN(index)) return;
    const newArray = [...array];
    newArray.splice(index, 0, value);
    setArray(newArray);
    setArrayMessage(`Inserted value ${value} at position ${index}`);
  }
  function deleteArrayAtIndex() {
    const index = Number(arrayIndex);
    if (isNaN(index) || index < 0 || index >= array.length) return;
    const newArray = [...array];
    newArray.splice(index, 1);
    setArray(newArray);
    setArrayMessage(`Deleted value at position ${index}`);
  }
  function updateArrayValue() {
    const index = Number(arrayIndex);
    const value = Number(primitiveArrayInput);
    if (isNaN(index) || isNaN(value)) return;
    const newArray = [...array];
    newArray[index] = value;
    setArray(newArray);
    setArrayMessage(`Updated position ${index} to new value ${value}`);
  }
  function searchArray() {
    const value = Number(primitiveArrayInput);
    if (primitiveArrayInput === "") return;
    let current = 0;
    setSearchPath([]);
    setArrayMessage(`Searching for value ${value}...`);
    setSelectedArrayValue(null);

    const interval = setInterval(() => {
      setSearchPath(prev => [...prev, array[current]]);
      setActiveArrayIndex(current);

      if (array[current] === value) {
        clearInterval(interval);
        setSelectedArrayValue(array[current]);
        setArrayMessage(`Value ${value} found at position ${current}`);
        return;
      }
      current++;
      if (current >= array.length) {
        clearInterval(interval);
        setArrayMessage(`Value ${value} not found in the array`);
        setActiveArrayIndex(-1);
      }
    }, speed);
  }
  function accessArrayIndex() {
    const index = Number(accessIndex);
    if (isNaN(index) || index < 0 || index >= array.length) return;
    let current = 0;
    setArrayMessage(`Accessing position ${index}...`);
    setSelectedArrayValue(null);

    const interval = setInterval(() => {
      setActiveArrayIndex(current);
      if (current === index) {
        clearInterval(interval);
        setSelectedArrayValue(array[index]);
        setArrayMessage(`Value at position ${index} is ${array[index]}`);
        return;
      }
      current++;
    }, speed);
  }
  function traverseArray() {
    let current = 0;
    setStatus("Traversing array elements...");
    const interval = setInterval(() => {
      setActiveArrayIndex(current);
      current++;
      if (current >= array.length) {
        clearInterval(interval);
        setTimeout(() => { setActiveArrayIndex(-1); setStatus("Completed Traversal"); }, speed);
      }
    }, speed);
  }

  // Linked List Logic Handlers
  function insertFront() {
    const value = Number(inputValue);
    if (!value && value !== 0) return;
    const newAddress = "0x" + (100 + Math.random() * 900).toFixed(0);
    setNodes([{ value, address: newAddress }, ...nodes]);
    setInputValue("");
  }
  function insertEnd() {
    const value = Number(inputValue);
    if (!value && value !== 0) return;
    const newAddress = "0x" + (100 + Math.random() * 900).toFixed(0);
    setNodes([...nodes, { value, address: newAddress }]);
    setInputValue("");
  }
  function insertAtPosition() {
    const value = Number(inputValue);
    const position = Number(prompt("Enter position to insert at:"));
    if (position < 0 || position > nodes.length) return;
    const updated = [...nodes];
    updated.splice(position, 0, { value, address: "0x" + (100 + Math.random() * 900).toFixed(0) });
    setNodes(updated);
  }
  function deleteFront() { if (nodes.length === 0) return; setNodes(nodes.slice(1)); }
  function deleteEnd() { if (nodes.length === 0) return; setNodes(nodes.slice(0, -1)); }
  function deleteAtPosition() {
    const position = Number(prompt("Enter position to delete:"));
    if (position < 0 || position >= nodes.length) return;
    const updated = [...nodes];
    updated.splice(position, 1);
    setNodes(updated);
  }
  function searchNode() {
    const target = Number(inputValue);
    let current = 0;
    const interval = setInterval(() => {
      setActiveIndex(current);
      if (nodes[current]?.value === target) {
        clearInterval(interval);
        setStatus("Target Found!");
        return;
      }
      current++;
      if (current >= nodes.length) {
        clearInterval(interval);
        setStatus("Target Not Found");
        setTimeout(() => setActiveIndex(-1), speed);
      }
    }, speed);
  }
  function reverseList() {
    setStatus("Reversing entire list...");
    setTimeout(() => { setNodes([...nodes].reverse()); setStatus("Reversal Completed"); }, 1000);
  }
  function traverseNodes() {
    setStatus("Traversing list items...");
    let current = 0;
    const interval = setInterval(() => {
      setActiveIndex(current);
      current++;
      if (current >= nodes.length) {
        clearInterval(interval);
        setTimeout(() => { setActiveIndex(-1); setStatus("Completed Traversal"); }, speed);
      }
    }, speed);
  }

  // Stack & Queue Action Handlers
  function pushStack() {
    const value = Number(stackInput);
    if (stackInput === "" || isNaN(value)) return;
    setStack([...stack, value]);
    setStackInput("");
  }
  function popStack() { if (stack.length === 0) return; setStack(stack.slice(0, -1)); }
  function peekStack() { if (stack.length === 0) return; alert(`Top Element is: ${stack[stack.length - 1]}`); }

  function enqueue() {
    const value = Number(queueInput);
    if (queueInput === "" || isNaN(value)) return;
    setQueue([...queue, value]);
    setQueueInput("");
  }
  function dequeue() { if (queue.length === 0) return; setQueue(queue.slice(1)); }
  function frontQueue() { if (queue.length === 0) return; alert(`Front Element is: ${queue[0]}`); }

  // Tree Action Handlers
  function insertTreeNode() {
    const value = Number(treeInput);
    if (treeInput === "" || isNaN(value)) return;
    setTree(insertBST(tree, value));
    setTreeInput("");
  }
  function deleteTreeNode() {
    const value = Number(prompt("Enter node value to delete:"));
    if (isNaN(value)) return;
    setTree(deleteBST(tree, value));
  }
  function generateRandomTree() {
    let newTree = null;
    const count = Math.floor(Math.random() * 5) + 5; 
    for (let i = 0; i < count; i++) {
      newTree = insertBST(newTree, Math.floor(Math.random() * 100));
    }
    setTree(newTree);
    setTraversalResult([]);
    setTraversalIndex(-1);
    setTraversalType("");
    setTreeSearchPath([]);
  }

  function animateSearch() {
    const value = Number(prompt("Enter value to search for:"));
    if (isNaN(value)) return;
    const path = searchBST(tree, value);
    const found = path[path.length - 1] === value;
    if (found) setTreeSearchPath(path);
    else setTreeSearchPath([]);
    setSearchResult("");
    let i = 0;
    const interval = setInterval(() => {
      setActiveTreeValue(path[i]);
      i++;
      if (i >= path.length) {
        clearInterval(interval);
        setTimeout(() => {
          setActiveTreeValue(null);
          setSearchResult(found ? `✅ ${value} Found in Tree!` : `❌ ${value} Not Found`);
        }, speed);
      }
    }, speed);
  }

  function executeTraversal(order, typeName) {
    setTraversalType(typeName);
    setTraversalResult([]);
    setTraversalIndex(-1); 
    
    let i = 0;
    const interval = setInterval(() => {
      setActiveTreeValue(order[i]);
      setTraversalResult(prev => [...prev, order[i]]); 
      setTraversalIndex(i); 
      i++;
      if (i >= order.length) {
        clearInterval(interval);
        setTimeout(() => setActiveTreeValue(null), 1000);
      }
    }, speed);
  }

  function animateInorder() { executeTraversal(inorderTraversal(tree), "Inorder"); }
  function animatePreorder() { executeTraversal(preorderTraversal(tree), "Preorder"); }
  function animatePostorder() { executeTraversal(postorderTraversal(tree), "Postorder"); }
  function animateLevelOrder() { executeTraversal(levelOrderTraversal(tree), "Level Order"); }

  // Graph Traversal Computations (Safely checks for existing nodes)
  function bfsWithSteps(start) {
    const visited = new Set();
    const queueBuffer = [start];
    const order = [];
    const steps = [];
    while (queueBuffer.length) {
      steps.push([...queueBuffer]);
      const node = queueBuffer.shift();
      if (visited.has(node)) continue;
      visited.add(node);
      order.push(node);
      if (graph[node]) {
        graph[node].forEach((neighborData) => {
          const neighbor = typeof neighborData === "object" ? neighborData.node : neighborData;
          if (!visited.has(neighbor)) queueBuffer.push(neighbor);
        });
      }
    }
    return { order, steps };
  }

  function bfsTraversal() {
    const startNode = Object.keys(graph)[0];
    if (!startNode) return alert("Graph is empty! Please add nodes first.");
    const { order, steps } = bfsWithSteps(startNode);
    setGraphOrder(order);
    let i = 0;
    const interval = setInterval(() => {
      setActiveGraphNode(order[i]);
      setCurrentQueue(steps[i] || []);
      i++;
      if (i >= order.length) {
        clearInterval(interval);
        setTimeout(() => { setActiveGraphNode(null); setCurrentQueue([]); }, 1000);
      }
    }, speed);
  }

  function dfsWithSteps(node, visited = new Set(), order = [], stackBuffer = [], steps = []) {
    visited.add(node);
    stackBuffer.push(node);
    steps.push([...stackBuffer]);
    order.push(node);
    if (graph[node]) {
      graph[node].forEach((neighborData) => {
        const neighbor = typeof neighborData === "object" ? neighborData.node : neighborData;
        if (!visited.has(neighbor)) dfsWithSteps(neighbor, visited, order, stackBuffer, steps);
      });
    }
    stackBuffer.pop();
    return { order, steps };
  }

  function dfsTraversal() {
    const startNode = Object.keys(graph)[0];
    if (!startNode) return alert("Graph is empty! Please add nodes first.");
    const { order, steps } = dfsWithSteps(startNode);
    setGraphOrder(order);
    let i = 0;
    const interval = setInterval(() => {
      setActiveGraphNode(order[i]);
      setCurrentStack(steps[i] || []);
      i++;
      if (i >= order.length) {
        clearInterval(interval);
        setTimeout(() => { setCurrentStack([]); setActiveGraphNode(null); }, 1000);
      }
    }, speed);
  }

  function addNode() {
    if (!newNode || graph[newNode]) return;
    setGraph({ ...graph, [newNode]: [] });
    setNewNode("");
  }

  function addEdge() {
    if (!graph[source] || !graph[target]) return;
    const targetNode = edgeWeight ? { node: target, weight: Number(edgeWeight) } : target;

    setGraph(prev => {
      const nextGraph = { ...prev };
      nextGraph[source] = [...(nextGraph[source] || []), targetNode];
      if (!isDirected && source !== target) {
        const reverseNode = edgeWeight ? { node: source, weight: Number(edgeWeight) } : source;
        nextGraph[target] = [...(nextGraph[target] || []), reverseNode];
      }
      return nextGraph;
    });
    setEdgeWeight(""); 
  }

  function deleteNodeHandler(node) {
    const promptNode = node || prompt("Enter Node to delete:");
    if (!promptNode || !graph[promptNode]) return;
    setGraph(prev => {
      const copy = { ...prev };
      delete copy[promptNode];
      Object.keys(copy).forEach((key) => {
        copy[key] = copy[key].filter((n) => (typeof n === "object" ? n.node : n) !== promptNode);
      });
      return copy;
    });
  }

  function deleteEdgeHandler() {
    const src = prompt("Enter Source Node:");
    const tgt = prompt("Enter Target Node:");
    if (!graph[src] || !graph[tgt]) return;
    setGraph(prev => {
      const copy = { ...prev };
      copy[src] = copy[src].filter((n) => (typeof n === "object" ? n.node : n) !== tgt);
      if (!isDirected) {
        copy[tgt] = copy[tgt].filter((n) => (typeof n === "object" ? n.node : n) !== src);
      }
      return copy;
    });
  }

  // Sorting Builder Function Implementations
  function buildBubbleSortSteps() {
    const arr = [...sortingArray];
    const generatedSteps = [{ array: [...arr], activeBars: [], comparisons: 0, swaps: 0, currentOperation: "Initial State", pivot: null, activeLine: 0 }];
    let cmpCount = 0; let swpCount = 0;

    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        cmpCount++;
        generatedSteps.push({ array: [...arr], activeBars: [j, j + 1], comparisons: cmpCount, swaps: swpCount, currentOperation: `Comparing ${arr[j]} and ${arr[j+1]}`, pivot: null, activeLine: 2 });
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          swpCount++;
          generatedSteps.push({ array: [...arr], activeBars: [j, j + 1], comparisons: cmpCount, swaps: swpCount, currentOperation: `Swapping ${arr[j]} and ${arr[j+1]}`, pivot: null, activeLine: 3 });
        }
      }
    }
    generatedSteps.push({ array: [...arr], activeBars: [], comparisons: cmpCount, swaps: swpCount, currentOperation: "Completed Sort Pass", pivot: null, activeLine: 0 });
    setSteps(generatedSteps);
  }

  function buildSelectionSortSteps() {
    const arr = [...sortingArray];
    const generatedSteps = [{ array: [...arr], activeBars: [], comparisons: 0, swaps: 0, currentOperation: "Initial State", pivot: null, activeLine: 0 }];
    let cmpCount = 0; let swpCount = 0;

    for (let i = 0; i < arr.length; i++) {
      let min = i;
      generatedSteps.push({ array: [...arr], activeBars: [min], comparisons: cmpCount, swaps: swpCount, currentOperation: `Finding minimum from index ${i}`, pivot: null, activeLine: 1 });
      for (let j = i + 1; j < arr.length; j++) {
        cmpCount++;
        generatedSteps.push({ array: [...arr], activeBars: [min, j], comparisons: cmpCount, swaps: swpCount, currentOperation: `Comparing index ${min} and ${j}`, pivot: null, activeLine: 2 });
        if (arr[j] < arr[min]) {
          min = j;
          generatedSteps.push({ array: [...arr], activeBars: [min], comparisons: cmpCount, swaps: swpCount, currentOperation: `Updated minimum tracking index to ${min}`, pivot: null, activeLine: 3 });
        }
      }
      if (min !== i) {
        [arr[i], arr[min]] = [arr[min], arr[i]];
        swpCount++;
        generatedSteps.push({ array: [...arr], activeBars: [i, min], comparisons: cmpCount, swaps: swpCount, currentOperation: `Swapping ${arr[i]} and ${arr[min]}`, pivot: null, activeLine: 4 });
      }
    }
    generatedSteps.push({ array: [...arr], activeBars: [], comparisons: cmpCount, swaps: swpCount, currentOperation: "Completed Sort Pass", pivot: null, activeLine: 0 });
    setSteps(generatedSteps);
  }

  function buildInsertionSortSteps() {
    const arr = [...sortingArray];
    const generatedSteps = [{ array: [...arr], activeBars: [], comparisons: 0, swaps: 0, currentOperation: "Initial State", pivot: null, activeLine: 0 }];
    let cmpCount = 0; let swpCount = 0;

    for (let i = 1; i < arr.length; i++) {
      const key = arr[i]; let j = i - 1;
      generatedSteps.push({ array: [...arr], activeBars: [i], comparisons: cmpCount, swaps: swpCount, currentOperation: `Inserting ${key}`, pivot: key, activeLine: 1 });
      while (j >= 0 && arr[j] > key) {
        cmpCount++; arr[j + 1] = arr[j]; swpCount++;
        generatedSteps.push({ array: [...arr], activeBars: [j, j + 1], comparisons: cmpCount, swaps: swpCount, currentOperation: `Shifting ${arr[j]}`, pivot: key, activeLine: 3 });
        j--;
      }
      if (j >= 0) cmpCount++;
      arr[j + 1] = key;
      generatedSteps.push({ array: [...arr], activeBars: [j + 1], comparisons: cmpCount, swaps: swpCount, currentOperation: `Placed target key element ${key}`, pivot: key, activeLine: 4 });
    }
    generatedSteps.push({ array: [...arr], activeBars: [], comparisons: cmpCount, swaps: swpCount, currentOperation: "Completed Sort Pass", pivot: null, activeLine: 0 });
    setSteps(generatedSteps);
  }

  function buildMergeSortSteps() {
    const arr = [...sortingArray];
    const generatedSteps = [];
    const mergeTreeHistory = [];
    let cmpCount = 0; let swpCount = 0;
    const fullLayoutTree = buildMergeTree(arr);
    setMergeTree(fullLayoutTree);
    generatedSteps.push({ array: [...arr], activeBars: [], comparisons: 0, swaps: 0, currentOperation: "Initial State", pivot: null, activeLine: 0 });
    mergeTreeHistory.push({ type: "initial", result: [...arr] });

    const merge = (leftIdx, midIdx, rightIdx) => {
      const temp = []; let i = leftIdx; let j = midIdx + 1;
      while (i <= midIdx && j <= rightIdx) {
        cmpCount++;
        if (arr[i] < arr[j]) temp.push(arr[i++]);
        else temp.push(arr[j++]);
      }
      while (i <= midIdx) temp.push(arr[i++]);
      while (j <= rightIdx) temp.push(arr[j++]);
      for (let k = leftIdx; k <= rightIdx; k++) {
        arr[k] = temp[k - leftIdx]; swpCount++;
        generatedSteps.push({ array: [...arr], activeBars: [k], comparisons: cmpCount, swaps: swpCount, currentOperation: "Merging subarrays", pivot: null, activeLine: 2 });
      }
      const mergedSegment = arr.slice(leftIdx, rightIdx + 1);
      mergeTreeHistory[generatedSteps.length - 1] = { type: "merge", result: [...mergedSegment] };
    };

    const mergeSort = (leftIdx, rightIdx) => {
      if (leftIdx >= rightIdx) return;
      const midIdx = Math.floor((leftIdx + rightIdx) / 2);
      const leftSlice = arr.slice(leftIdx, midIdx + 1);
      const rightSlice = arr.slice(midIdx + 1, rightIdx + 1);
      generatedSteps.push({ array: [...arr], activeBars: [leftIdx, rightIdx], comparisons: cmpCount, swaps: swpCount, currentOperation: "Splitting elements", pivot: null, activeLine: 2 });
      mergeTreeHistory.push({ type: "split", left: [...leftSlice], right: [...rightSlice] });
      mergeSort(leftIdx, midIdx);
      mergeSort(midIdx + 1, rightIdx);
      merge(leftIdx, midIdx, rightIdx);
    };

    mergeSort(0, arr.length - 1);
    generatedSteps.push({ array: [...arr], activeBars: [], comparisons: cmpCount, swaps: swpCount, currentOperation: "Completed Sort Pass", pivot: null, activeLine: 0 });
    mergeTreeHistory.push({ type: "merge", result: [...arr] });
    setSteps(generatedSteps);
    setRecursionSteps(mergeTreeHistory);
  }

  function buildQuickSortSteps() {
    const arr = [...sortingArray];
    const generatedSteps = []; const quickTreeHistory = [];
    let cmpCount = 0; let swpCount = 0;
    const fullQuickTree = [];
    buildQuickTree(arr, 0, fullQuickTree);
    setQuickTree(fullQuickTree);
    generatedSteps.push({ array: [...arr], activeBars: [], comparisons: 0, swaps: 0, currentOperation: "Initial State", pivot: null, activeLine: 0 });
    quickTreeHistory.push({ type: "initial" });

    const partition = (lowIdx, highIdx) => {
      const pivotVal = arr[highIdx];
      let i = lowIdx - 1;
      for (let j = lowIdx; j < highIdx; j++) {
        cmpCount++;
        if (arr[j] < pivotVal) {
          i++; [arr[i], arr[j]] = [arr[j], arr[i]]; swpCount++;
          generatedSteps.push({ array: [...arr], activeBars: [i, j], comparisons: cmpCount, swaps: swpCount, currentOperation: `Partitioning around pivot ${pivotVal}`, pivot: pivotVal, activeLine: 1 });
          const leftBound = arr.slice(lowIdx, i + 1); const rightBound = arr.slice(i + 1, j + 1);
          quickTreeHistory.push({ type: "partition", pivot: pivotVal, left: [...leftBound], right: [...rightBound] });
        }
      }
      [arr[i + 1], arr[highIdx]] = [arr[highIdx], arr[i + 1]]; swpCount++;
      generatedSteps.push({ array: [...arr], activeBars: [i + 1, highIdx], comparisons: cmpCount, swaps: swpCount, currentOperation: `Swapped pivot element into bounded baseline position`, pivot: pivotVal, activeLine: 1 });
      const finalLeft = arr.slice(lowIdx, i + 1); const finalRight = arr.slice(i + 2, highIdx + 1);
      quickTreeHistory.push({ type: "partition", pivot: pivotVal, left: [...finalLeft], right: [...finalRight] });
      return i + 1;
    };

    const quickSort = (lowIdx, highIdx) => {
      if (lowIdx < highIdx) {
        const pi = partition(lowIdx, highIdx);
        quickSort(lowIdx, pi - 1);
        quickSort(pi + 1, highIdx);
      }
    };

    quickSort(0, arr.length - 1);
    generatedSteps.push({ array: [...arr], activeBars: [], comparisons: cmpCount, swaps: swpCount, currentOperation: "Completed Sort Pass", pivot: null, activeLine: 0 });
    quickTreeHistory.push({ type: "final", pivot: null, left: [], right: [] });
    setSteps(generatedSteps);
    setRecursionSteps(quickTreeHistory);
  }

  function generateArray() {
    const arr = [];
    for (let i = 0; i < 10; i++) arr.push(Math.floor(Math.random() * 85) + 15);
    setSortingArray(arr); setOriginalArray(arr); setArrayInput(arr.join(","));
    setSteps([]); setCurrentFrame(0); setIsPlaying(false); setRecursionSteps([]);
    setCurrentRecursionStep(null); setMergeTree([]); setQuickTree([]);
    setActiveTreeNode(null); setCurrentLevel(0); setTreeStep(0);
  }

  function loadCustomArray() {
    const parsedArray = arrayInput.split(",").map((num) => Number(num.trim())).filter((num) => !isNaN(num));
    if (parsedArray.length === 0) return;
    setSortingArray(parsedArray); setOriginalArray(parsedArray); setCurrentFrame(0);
    setSteps([]); setIsPlaying(false); setRecursionSteps([]); setCurrentRecursionStep(null);
    setMergeTree([]); setQuickTree([]); setActiveTreeNode(null); setCurrentLevel(0); setTreeStep(0);
  }

  function insertHeap() {
    if (!heapInput) return;
    const value = Number(heapInput); const currentHeap = [...heap];
    const stepsList = [{ array: [...currentHeap], index: -1, op: `Start insertion of ${value}` }];
    currentHeap.push(value); let current = currentHeap.length - 1;
    stepsList.push({ array: [...currentHeap], index: current, op: `Placed ${value} at end of heap` });

    while (current > 0) {
      const parent = Math.floor((current - 1) / 2);
      stepsList.push({ array: [...currentHeap], index: current, op: `Compare node ${currentHeap[current]} with parent ${currentHeap[parent]}` });
      if (currentHeap[parent] >= currentHeap[current]) break;
      [currentHeap[parent], currentHeap[current]] = [currentHeap[current], currentHeap[parent]];
      current = parent;
      stepsList.push({ array: [...currentHeap], index: current, op: `Swapped node with parent` });
    }
    stepsList.push({ array: [...currentHeap], index: -1, op: `Insertion complete` });
    setHeapSteps(stepsList); setHeapStepIndex(0); setHeapPlaying(true); setHeapInput("");
  }

  function deleteRoot() {
    if (heap.length === 0) return;
    const currentHeap = [...heap];
    const stepsList = [{ array: [...currentHeap], index: 0, op: `Start extraction of root ${currentHeap[0]}` }];

    if (currentHeap.length === 1) {
      currentHeap.pop();
      stepsList.push({ array: [...currentHeap], index: -1, op: `Heap empty` });
      setHeapSteps(stepsList); setHeapStepIndex(0); setHeapPlaying(true); return;
    }

    const lastValue = currentHeap.pop(); currentHeap[0] = lastValue;
    stepsList.push({ array: [...currentHeap], index: 0, op: `Replaced root with last element ${lastValue}` });

    let current = 0;
    while (true) {
      let largest = current; const left = 2 * current + 1; const right = 2 * current + 2;
      if (left < currentHeap.length && currentHeap[left] > currentHeap[largest]) largest = left;
      if (right < currentHeap.length && currentHeap[right] > currentHeap[largest]) largest = right;
      if (largest === current) break;
      stepsList.push({ array: [...currentHeap], index: current, op: `Compare parent ${currentHeap[current]} with largest child ${currentHeap[largest]}` });
      [currentHeap[current], currentHeap[largest]] = [currentHeap[largest], currentHeap[current]];
      current = largest;
      stepsList.push({ array: [...currentHeap], index: current, op: `Swapped parent with child` });
    }
    stepsList.push({ array: [...currentHeap], index: -1, op: `Extraction complete` });
    setHeapSteps(stepsList); setHeapStepIndex(0); setHeapPlaying(true);
  }

  function heapifySteps() {
    const currentHeap = [...heap];
    const stepsList = [{ array: [...currentHeap], index: -1, op: "Start Heapify on current array structure" }];
    const n = currentHeap.length;
    const siftDown = (i) => {
      let largest = i; const left = 2 * i + 1; const right = 2 * i + 2;
      if (left < n && currentHeap[left] > currentHeap[largest]) largest = left;
      if (right < n && currentHeap[right] > currentHeap[largest]) largest = right;
      if (largest !== i) {
        stepsList.push({ array: [...currentHeap], index: i, op: `Compare parent node index ${i} with child elements` });
        [currentHeap[i], currentHeap[largest]] = [currentHeap[largest], currentHeap[i]];
        stepsList.push({ array: [...currentHeap], index: largest, op: `Sifted downward: swapped node index ${i} with index ${largest}` });
        siftDown(largest);
      }
    };
    const startIdx = Math.floor(n / 2) - 1;
    for (let i = startIdx; i >= 0; i--) siftDown(i);
    stepsList.push({ array: [...currentHeap], index: -1, op: "Heapify conversion sequence complete" });
    setHeapSteps(stepsList); setHeapStepIndex(0); setHeapPlaying(true);
  }

  function insertMinHeap() {
    if (!minHeapInput) return;
    const value = Number(minHeapInput); const currentHeap = [...minHeap];
    const stepsList = [{ array: [...currentHeap], index: -1, op: `Start insertion of ${value}` }];
    currentHeap.push(value); let current = currentHeap.length - 1;
    stepsList.push({ array: [...currentHeap], index: current, op: `Placed ${value} at end of heap` });

    while (current > 0) {
      const parent = Math.floor((current - 1) / 2);
      stepsList.push({ array: [...currentHeap], index: current, op: `Compare node ${currentHeap[current]} with parent ${currentHeap[parent]}` });
      if (currentHeap[parent] <= currentHeap[current]) break;
      [currentHeap[parent], currentHeap[current]] = [currentHeap[current], currentHeap[parent]];
      current = parent;
      stepsList.push({ array: [...currentHeap], index: current, op: `Swapped node with parent` });
    }
    stepsList.push({ array: [...currentHeap], index: -1, op: `Insertion complete` });
    setMinHeapSteps(stepsList); setMinHeapStepIndex(0); setMinHeapPlaying(true); setMinHeapInput("");
  }

  function deleteMinRoot() {
    if (minHeap.length === 0) return;
    const currentHeap = [...minHeap];
    const stepsList = [{ array: [...currentHeap], index: 0, op: `Start extraction of root ${currentHeap[0]}` }];

    if (currentHeap.length === 1) {
      currentHeap.pop();
      stepsList.push({ array: [...currentHeap], index: -1, op: `Heap empty` });
      setMinHeapSteps(stepsList); setMinHeapStepIndex(0); setMinHeapPlaying(true); return;
    }

    const lastValue = currentHeap.pop(); currentHeap[0] = lastValue;
    stepsList.push({ array: [...currentHeap], index: 0, op: `Replaced root with last element ${lastValue}` });

    let current = 0;
    while (true) {
      let smallest = current; const left = 2 * current + 1; const right = 2 * current + 2;
      if (left < currentHeap.length && currentHeap[left] < currentHeap[smallest]) smallest = left;
      if (right < currentHeap.length && currentHeap[right] < currentHeap[smallest]) smallest = right;
      if (smallest === current) break;
      stepsList.push({ array: [...currentHeap], index: current, op: `Compare parent ${currentHeap[current]} with smallest child ${currentHeap[smallest]}` });
      [currentHeap[current], currentHeap[smallest]] = [currentHeap[smallest], currentHeap[current]];
      current = smallest;
      stepsList.push({ array: [...currentHeap], index: current, op: `Swapped parent with child` });
    }
    stepsList.push({ array: [...currentHeap], index: -1, op: `Extraction complete` });
    setMinHeapSteps(stepsList); setMinHeapStepIndex(0); setMinHeapPlaying(true);
  }

  function minHeapifySteps() {
    const currentHeap = [...minHeap];
    const stepsList = [{ array: [...currentHeap], index: -1, op: "Start Min-Heapify on current array structure" }];
    const n = currentHeap.length;
    const siftDown = (i) => {
      let smallest = i; const left = 2 * i + 1; const right = 2 * i + 2;
      if (left < n && currentHeap[left] < currentHeap[smallest]) smallest = left;
      if (right < n && currentHeap[right] < currentHeap[smallest]) smallest = right;
      if (smallest !== i) {
        stepsList.push({ array: [...currentHeap], index: i, op: `Compare parent node index ${i} with child elements` });
        [currentHeap[i], currentHeap[smallest]] = [currentHeap[smallest], currentHeap[i]];
        stepsList.push({ array: [...currentHeap], index: smallest, op: `Sifted downward: swapped node index ${i} with index ${smallest}` });
        siftDown(smallest);
      }
    };
    const startIdx = Math.floor(n / 2) - 1;
    for (let i = startIdx; i >= 0; i--) siftDown(i);
    stepsList.push({ array: [...currentHeap], index: -1, op: "Min-Heapify conversion sequence complete" });
    setMinHeapSteps(stepsList); setMinHeapStepIndex(0); setMinHeapPlaying(true);
  }

  function playHeap() { if (heapSteps.length === 0) return; setHeapPlaying(true); }
  function pauseHeap() { setHeapPlaying(false); }
  function nextHeapStep() { if (heapStepIndex < heapSteps.length - 1) setHeapStepIndex(heapStepIndex + 1); }
  function previousHeapStep() { if (heapStepIndex > 0) setHeapStepIndex(heapStepIndex - 1); }
  function resetHeap() { setHeapStepIndex(0); setHeapPlaying(false); setActiveHeapIndex(-1); setHeapOperation("Idle"); }

  function playMinHeap() { if (minHeapSteps.length === 0) return; setMinHeapPlaying(true); }
  function pauseMinHeap() { setMinHeapPlaying(false); }
  function nextMinHeapStep() { if (minHeapStepIndex < minHeapSteps.length - 1) setMinHeapStepIndex(minHeapStepIndex + 1); }
  function previousMinHeapStep() { if (minHeapStepIndex > 0) setMinHeapStepIndex(minHeapStepIndex - 1); }
  function resetMinHeap() { setMinHeapStepIndex(0); setMinHeapPlaying(false); setActiveMinHeapIndex(-1); setMinHeapOperation("Idle"); }

  function getCost(cell) { if (typeof cell === "object" && cell.type === "weight") return cell.cost; return 1; }
  function heuristic(r, c) { return Math.abs(r - 9) + Math.abs(c - 9); }

  function animateBFS() {
    setCurrentAlgorithm("BFS"); setPathStatus("Computing...");
    const frames = []; const workingGrid = Array(10).fill().map((_, r) => Array(10).fill().map((_, c) => grid[r][c]));
    const queue = [[0, 0]]; const visited = new Set(); const parent = {}; visited.add("0-0");

    while (queue.length) {
      const [r, c] = queue.shift();
      if (workingGrid[r][c] !== "start" && workingGrid[r][c] !== "end") workingGrid[r][c] = "visited";
      frames.push({ grid: JSON.parse(JSON.stringify(workingGrid)), currentCell: [r, c], frontier: [...queue], queueView: [...queue], visitedCount: visited.size, parentMap: { ...parent }, status: "Searching...", currentCost: visited.size });
      if (r === 9 && c === 9) { frames[frames.length - 1].status = "Path Found!"; break; }
      const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      for (const [dr, dc] of dirs) {
        const nr = r + dr; const nc = c + dc;
        if (nr < 0 || nc < 0 || nr >= 10 || nc >= 10) continue;
        if (workingGrid[nr][nc] === "wall") continue;
        const key = `${nr}-${nc}`;
        if (visited.has(key)) continue;
        visited.add(key); parent[key] = `${r}-${c}`; queue.push([nr, nc]);
      }
    }

    if (parent["9-9"]) {
      const path = []; let curr = "9-9";
      while (curr !== "0-0") { path.push(curr); curr = parent[curr]; }
      path.push("0-0"); path.reverse();
      for (const step of path) {
        const [pr, pc] = step.split("-").map(Number);
        if (workingGrid[pr][pc] !== "start" && workingGrid[pr][pc] !== "end") workingGrid[pr][pc] = "path";
        frames.push({ grid: JSON.parse(JSON.stringify(workingGrid)), currentCell: [pr, pc], frontier: [], queueView: [], visitedCount: visited.size, parentMap: { ...parent }, status: "Path Verified" });
      }
    } else { if (frames.length > 0) frames[frames.length - 1].status = "No Path Exists"; }
    setPathSteps(frames); setPathStepIndex(0); setPathPlaying(false);
  }

  function animateDFS() {
    setCurrentAlgorithm("DFS"); setPathStatus("Computing...");
    const frames = []; const workingGrid = Array(10).fill().map((_, r) => Array(10).fill().map((_, c) => grid[r][c]));
    const stack = [[0, 0]]; const visited = new Set(); const parent = {};

    while (stack.length) {
      const [r, c] = stack.pop(); const key = `${r}-${c}`;
      if (visited.has(key)) continue; visited.add(key);
      if (workingGrid[r][c] !== "start" && workingGrid[r][c] !== "end") workingGrid[r][c] = "visited";
      frames.push({ grid: JSON.parse(JSON.stringify(workingGrid)), currentCell: [r, c], frontier: [...stack], stackView: [...stack], visitedCount: visited.size, parentMap: { ...parent }, status: "Searching...", currentCost: visited.size });
      if (r === 9 && c === 9) { frames[frames.length - 1].status = "Path Found!"; break; }
      const dirs = [[0, 1], [1, 0], [0, -1], [-1, 0]];
      for (const [dr, dc] of dirs) {
        const nr = r + dr; const nc = c + dc;
        if (nr < 0 || nc < 0 || nr >= 10 || nc >= 10) continue;
        if (workingGrid[nr][nc] === "wall") continue;
        const nextKey = `${nr}-${nc}`;
        if (visited.has(nextKey)) continue;
        parent[nextKey] = key; stack.push([nr, nc]);
      }
    }

    if (parent["9-9"]) {
      const path = []; let curr = "9-9";
      while (curr !== "0-0") { path.push(curr); curr = parent[curr]; }
      path.push("0-0"); path.reverse();
      for (const step of path) {
        const [pr, pc] = step.split("-").map(Number);
        if (workingGrid[pr][pc] !== "start" && workingGrid[pr][pc] !== "end") workingGrid[pr][pc] = "path";
        frames.push({ grid: JSON.parse(JSON.stringify(workingGrid)), currentCell: [pr, pc], frontier: [], stackView: [], visitedCount: visited.size, parentMap: { ...parent }, status: "Path Verified" });
      }
    } else { if (frames.length > 0) frames[frames.length - 1].status = "No Path Exists"; }
    setPathSteps(frames); setPathStepIndex(0); setPathPlaying(false);
  }

  function animateDijkstra() {
    setCurrentAlgorithm("Dijkstra"); setPathStatus("Computing...");
    const frames = []; const workingGrid = Array(10).fill().map((_, r) => Array(10).fill().map((_, c) => grid[r][c]));
    const queue = [{ row: 0, col: 0, cost: 0 }]; const visited = new Set(); const parent = {}; const dist = {}; dist["0-0"] = 0;

    while (queue.length) {
      queue.sort((a, b) => a.cost - b.cost);
      const { row: r, col: c, cost } = queue.shift(); const key = `${r}-${c}`;
      if (visited.has(key)) continue; visited.add(key);
      if (workingGrid[r][c] !== "start" && workingGrid[r][c] !== "end") workingGrid[r][c] = "visited";
      frames.push({ grid: JSON.parse(JSON.stringify(workingGrid)), currentCell: [r, c], frontier: queue.map(q => [q.row, q.col]), queueView: queue.map(q => [q.row, q.col]), visitedCount: visited.size, parentMap: { ...parent }, currentCost: dist[key], status: "Searching..." });
      if (r === 9 && c === 9) { frames[frames.length - 1].status = "Path Found!"; break; }
      const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      for (const [dr, dc] of dirs) {
        const nr = r + dr; const nc = c + dc;
        if (nr < 0 || nc < 0 || nr >= 10 || nc >= 10) continue;
        if (workingGrid[nr][nc] === "wall") continue;
        const nextKey = `${nr}-${nc}`;
        if (visited.has(nextKey)) continue;
        const moveCost = getCost(workingGrid[nr][nc]); const newCost = dist[key] + moveCost;
        if (newCost < (dist[nextKey] ?? Infinity)) { dist[nextKey] = newCost; parent[nextKey] = key; queue.push({ row: nr, col: nc, cost: newCost }); }
      }
    }

    if (parent["9-9"]) {
      const path = []; let curr = "9-9";
      while (curr !== "0-0") { path.push(curr); curr = parent[curr]; }
      path.push("0-0"); path.reverse();
      for (const step of path) {
        const [pr, pc] = step.split("-").map(Number);
        if (workingGrid[pr][pc] !== "start" && workingGrid[pr][pc] !== "end") workingGrid[pr][pc] = "path";
        frames.push({ grid: JSON.parse(JSON.stringify(workingGrid)), currentCell: [pr, pc], frontier: [], queueView: [], visitedCount: visited.size, parentMap: { ...parent }, currentCost: dist[`${pr}-${pc}`], status: "Path Verified" });
      }
    } else { if (frames.length > 0) frames[frames.length - 1].status = "No Path Exists"; }
    setPathSteps(frames); setPathStepIndex(0); setPathPlaying(false);
  }

  function animateAStar() {
    setCurrentAlgorithm("A* Search"); setPathStatus("Computing...");
    const frames = []; const workingGrid = Array(10).fill().map((_, r) => Array(10).fill().map((_, c) => grid[r][c]));
    const open = [{ row: 0, col: 0, g: 0, f: heuristic(0, 0) }]; const parent = {}; const visited = new Set(); const dist = {}; dist["0-0"] = 0;

    while (open.length) {
      open.sort((a, b) => a.f - b.f);
      const { row: r, col: c, g } = open.shift(); const key = `${r}-${c}`;
      if (visited.has(key)) continue; visited.add(key);
      if (workingGrid[r][c] !== "start" && workingGrid[r][c] !== "end") workingGrid[r][c] = "visited";
      const hScoreVal = heuristic(r, c); const fScoreVal = g + hScoreVal;
      frames.push({ grid: JSON.parse(JSON.stringify(workingGrid)), currentCell: [r, c], frontier: open.map(o => [o.row, o.col]), queueView: open.map(o => [o.row, o.col]), visitedCount: visited.size, parentMap: { ...parent }, gScore: g, hScore: hScoreVal, fScore: fScoreVal, currentCost: g, status: "Searching..." });
      if (r === 9 && c === 9) { frames[frames.length - 1].status = "Path Found!"; break; }
      const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      for (const [dr, dc] of dirs) {
        const nr = r + dr; const nc = c + dc;
        if (nr < 0 || nc < 0 || nr >= 10 || nc >= 10) continue;
        if (workingGrid[nr][nc] === "wall") continue;
        const nextKey = `${nr}-${nc}`;
        if (visited.has(nextKey)) continue;
        const moveCost = getCost(workingGrid[nr][nc]); const newCost = dist[key] + moveCost;
        if (newCost < (dist[nextKey] ?? Infinity)) { dist[nextKey] = newCost; parent[nextKey] = key; const h = heuristic(nr, nc); open.push({ row: nr, col: nc, g: newCost, f: newCost + h }); }
      }
    }

    if (parent["9-9"]) {
      const path = []; let curr = "9-9";
      while (curr !== "0-0") { path.push(curr); curr = parent[curr]; }
      path.push("0-0"); path.reverse();
      for (const step of path) {
        const [pr, pc] = step.split("-").map(Number);
        if (workingGrid[pr][pc] !== "start" && workingGrid[pr][pc] !== "end") workingGrid[pr][pc] = "path";
        frames.push({ grid: JSON.parse(JSON.stringify(workingGrid)), currentCell: [pr, pc], frontier: [], queueView: [], visitedCount: visited.size, parentMap: { ...parent }, gScore: dist[`${pr}-${pc}`], hScore: heuristic(pr, pc), fScore: dist[`${pr}-${pc}`] + heuristic(pr, pc), currentCost: dist[`${pr}-${pc}`], status: "Path Verified" });
      }
    } else { if (frames.length > 0) frames[frames.length - 1].status = "No Path Exists"; }
    setPathSteps(frames); setPathStepIndex(0); setPathPlaying(false);
  }

  function generateMaze() {
    setPathPlaying(false);
    setPathStepIndex(0);
    setPathSteps([]);
    setCurrentCell(null);
    setCurrentAlgorithm("None");
    setVisitedCount(0);
    setCurrentCost(0);
    setGScore(0);
    setHScore(0);
    setFScore(0);
    setPathStatus("Idle");

    const maze = Array(10)
      .fill()
      .map(() => Array(10).fill("empty"));

    for (let r = 0; r < 10; r++) {
      for (let c = 0; c < 10; c++) {
        if (Math.random() < 0.25) {
          maze[r][c] = "wall";
        }
      }
    }
    
    maze[0][0] = "start";
    maze[9][9] = "end";
    setGrid(maze);
  }

  function playPathfinding() { if (pathSteps.length > 0) setPathPlaying(true); }
  function pausePathfinding() { setPathPlaying(false); }
  function nextPathStep() {
    setPathPlaying(false);
    if (pathStepIndex < pathSteps.length - 1) setPathStepIndex(prev => prev + 1);
  }
  function prevPathStep() {
    setPathPlaying(false);
    if (pathStepIndex > 0) setPathStepIndex(prev => prev - 1);
  }
  function resetPathfinding() {
    setPathPlaying(false);
    setPathStepIndex(0);
    setCurrentCell(null);
    setCurrentAlgorithm("None");
    setVisitedCount(0);
    setCurrentCost(0);
    setGScore(0);
    setHScore(0);
    setFScore(0);
    setPathStatus("Idle");
    setQueueView([]);
    setStackView([]);
    setFrontier([]);
    setParentMap({});
    setPathSteps([]);
    const newGrid = Array(10).fill().map(() => Array(10).fill("empty"));
    newGrid[0][0] = "start";
    newGrid[9][9] = "end";
    setGrid(newGrid);
  }

  function playAnimation() { if (steps.length > 0) setIsPlaying(true); }
  function pauseAnimation() { setIsPlaying(false); }
  function nextStep() { if (currentFrame < steps.length - 1) setCurrentFrame((prev) => prev + 1); }
  function previousStep() { if (currentFrame > 0) setCurrentFrame((prev) => prev - 1); }
  function resetAnimation() {
    setIsPlaying(false);
    setCurrentFrame(0);
    setComparisons(0);
    setSwaps(0);
    setCurrentOperation("Idle");
    setPivot(null);
    setActiveLine(0);
    setSortingArray([...originalArray]);
    setRecursionSteps([]);
    setCurrentRecursionStep(null);
    setMergeTree([]);
    setQuickTree([]);
    setActiveTreeNode(null);
    setCurrentLevel(0);
    setTreeStep(0);
  }

  async function askMentor() {
    if (!mentorQuestion) return;
    try {
      setMentorLoading(true);
      const res = await axios.post("http://localhost:8000/mentor", { question: mentorQuestion });
      setMentorAnswer(res.data.answer);
    } catch {
      setMentorAnswer("Unable to get response.");
    } finally {
      setMentorLoading(false);
    }
  }

// --- NEW: AI Quiz Handlers ---
  async function generateQuiz() {
    setQuizLoading(true);
    setQuizData([]);
    setCurrentQ(0);
    setQuizScore(0);
    setQuizFinished(false);
    setSelectedAnswer(null);

    try {
      // Calls your backend to generate a 3-question quiz on the active data structure
      const res = await axios.post("http://localhost:8000/quiz", { 
        topic: dsInfo[selectedDS].title 
      });
      setQuizData(res.data.questions);
    } catch {
      // Fallback Demo Data (so you can test the UI immediately if the backend fails)
      setTimeout(() => {
        setQuizData([
          {
            q: `What is the primary advantage of a ${dsInfo[selectedDS].title}?`,
            options: ["It has O(1) space complexity", "It allows for dynamic memory allocation", "It is the fastest algorithm ever", "It uses no pointers"],
            answer: 1,
            explanation: `A ${dsInfo[selectedDS].title} is designed specifically for dynamic structure management.`
          },
          {
            q: `In the worst-case scenario, what happens to this structure?`,
            options: ["It degrades to O(N)", "It crashes the memory", "It becomes O(log N)", "Nothing changes"],
            answer: 0,
            explanation: "In degenerate cases without balancing, linear traversal O(N) is required."
          },
          {
            q: `Which real-world application best fits this?`,
            options: ["Storing passwords", "Machine Learning weights", dsInfo[selectedDS].usage.split(",")[0], "Video rendering"],
            answer: 2,
            explanation: `As noted in our usage guide, it is perfect for ${dsInfo[selectedDS].usage.split(",")[0]}.`
          }
        ]);
        setQuizLoading(false);
      }, 1500);
      return;
    } 
    setQuizLoading(false);
  }

  function handleAnswerSelect(index) {
    if (selectedAnswer !== null) return; // Prevent changing answer
    setSelectedAnswer(index);
    if (index === quizData[currentQ].answer) {
      setQuizScore(prev => prev + 1);
    }
  }

  function handleNextQuestion() {
    if (currentQ < quizData.length - 1) {
      setCurrentQ(prev => prev + 1);
      setSelectedAnswer(null);
    } else {
      setQuizFinished(true);
    }
  }

  // ==========================================
  // RENDER SETUP
  // ==========================================

  const activeTreeSelection = selectedAlgorithm === "Merge Sort" ? mergeTree : quickTree;
  const levels = {};
  if (Array.isArray(activeTreeSelection)) {
    activeTreeSelection.forEach((node) => {
      if (node && node.level !== undefined) {
        if (!levels[node.level]) levels[node.level] = [];
        levels[node.level].push(node);
      }
    });
  }

  const titles = {
    linkedlist: "Linked List Visualization", stack: "Stack Visualization", queue: "Queue Visualization", tree: "Binary Tree Visualization", heap: "Max Heap Visualization", minheap: "Min Heap Visualization", graph: "Graph Visualization", sorting: "Sorting Visualizer", pathfinding: "Pathfinding Visualizer", array: "Array Visualization",
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-10">
      
      {/* EDU Visualizer Header */}
      <div className="flex items-center gap-4 mb-8 border-b border-slate-800 pb-6">
        <div className="bg-gradient-to-br from-cyan-500 to-purple-600 p-2.5 rounded-xl shadow-lg shadow-purple-500/20">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
          </svg>
        </div>
        <div>
          <h1 className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500 tracking-tight">
            EDU Visualizer
          </h1>
          <p className="text-gray-400 text-sm font-medium mt-1">Interactive Data Structures & Algorithms</p>
        </div>
      </div>

      {/* Navigation Dropdown Menu Container */}
      <div className="flex flex-wrap gap-4 items-center mb-6">
        <div className="relative inline-block">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="bg-slate-800 border border-slate-700 px-6 py-3 rounded-xl hover:bg-slate-700 transition font-medium text-white flex items-center gap-2"
          >
            {dsInfo[selectedDS].title} <span className="text-xs text-gray-400">▼</span>
          </button>
          
          {showMenu && (
            <div className="absolute mt-2 w-64 bg-slate-900 border border-slate-700 rounded-xl shadow-xl z-50 overflow-hidden divide-y divide-slate-800">
              {Object.keys(dsInfo).map((key) => (
                <button
                  key={key}
                  onClick={() => { setSelectedDS(key); setShowMenu(false); }}
                  className="block w-full text-left px-4 py-3 hover:bg-slate-800 transition-colors text-sm font-medium"
                >
                  {dsInfo[key].title}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Context Information Card Wrapper */}
      <div className="bg-slate-900 p-5 rounded-xl border border-slate-850">
        <h2 className="text-2xl font-bold text-indigo-400">{dsInfo[selectedDS].title}</h2>
        <p className="mt-2 text-gray-300 text-sm max-w-3xl leading-relaxed">{dsInfo[selectedDS].description}</p>
        <div className="mt-4">
          <h3 className="font-semibold text-gray-400 text-sm uppercase tracking-wider">Real World Usage</h3>
          <p className="text-gray-300 text-sm mt-1">{dsInfo[selectedDS].usage}</p>
        </div>

        <div className="mt-5 max-w-md">
          <h3 className="font-semibold text-gray-400 text-sm uppercase tracking-wider mb-2">Asymptotic Complexity</h3>
          <table className="w-full text-left font-mono text-sm border-collapse bg-slate-950 rounded-lg overflow-hidden border border-slate-800">
            <thead>
              <tr className="border-b border-slate-800 text-gray-400 bg-slate-900/50">
                <th className="p-3 font-semibold">Operation</th>
                <th className="p-3 font-semibold">Complexity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-300">
              {Object.entries(dsInfo[selectedDS].complexity).map(([op, value]) => (
                <tr key={op} className="hover:bg-slate-900/30 transition-colors">
                  <td className="p-3 font-sans font-medium text-white">{op}</td>
                  <td className="p-3 text-cyan-400 font-bold">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-10 bg-slate-800 p-6 rounded-2xl">
        <h2 className="text-2xl font-bold mb-4">{titles[selectedDS]}</h2>

        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex-1">
            {selectedDS === "linkedlist" && <LinkedListCanvas nodes={nodes} activeIndex={activeIndex} />}
            {selectedDS === "stack" && <StackCanvas stack={stack} />}
            {selectedDS === "queue" && <QueueCanvas queue={queue} />}
            {selectedDS === "tree" && <TreeCanvas tree={tree} activeValue={activeTreeValue} />}
            {selectedDS === "graph" && <GraphCanvas graph={graph} activeNode={activeGraphNode} isDirected={isDirected} />}
            {selectedDS === "sorting" && <SortingCanvas array={sortingArray} active={activeBars} />}
            {selectedDS === "heap" && <HeapCanvas heap={heap} activeIndex={activeHeapIndex} />} 
            {selectedDS === "minheap" && <MinHeapCanvas heap={minHeap} activeIndex={activeMinHeapIndex} />} 
            {selectedDS === "array" && <ArrayCanvas array={array} activeIndex={activeArrayIndex} />}
            {selectedDS === "pathfinding" && (
              <PathfindingCanvas grid={grid} toggleWall={editCell} currentCell={currentCell} frontier={frontier} parentMap={parentMap} />
            )}
            
            {/* Heap Monitor Panel Integration */}
            {selectedDS === "heap" && (
              <div className="bg-slate-900 p-4 rounded-xl mt-6 border border-slate-700">
                <h2 className="font-bold text-lg text-indigo-400">Max Heap Monitor</h2>
                <p className="mt-2 text-sm">Operation: <span className="text-yellow-400 ml-2 font-mono font-medium">{heapOperation}</span></p>
                <p className="text-sm mt-1">Step: <span className="text-green-400 ml-2 font-mono font-bold">{heapSteps.length > 0 ? `${heapStepIndex + 1} / ${heapSteps.length}` : "0 / 0"}</span></p>
              </div>
            )}

            {selectedDS === "minheap" && (
              <div className="bg-slate-900 p-4 rounded-xl mt-6 border border-slate-700">
                <h2 className="font-bold text-lg text-indigo-400">Min Heap Monitor</h2>
                <p className="mt-2 text-sm">Operation: <span className="text-yellow-400 ml-2 font-mono font-medium">{minHeapOperation}</span></p>
                <p className="text-sm mt-1">Step: <span className="text-green-400 ml-2 font-mono font-bold">{minHeapSteps.length > 0 ? `${minHeapStepIndex + 1} / ${minHeapSteps.length}` : "0 / 0"}</span></p>
              </div>
            )}
          </div>

          {/* Level 2 Dynamic State Monitor Panel Overlays */}
          {selectedDS === "sorting" && (
            <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 w-full lg:w-80 flex flex-col gap-3 font-medium">
              <h3 className="text-lg font-bold text-indigo-400 border-b border-slate-800 pb-2">Algorithm Execution State</h3>
              <p className="text-sm">Algorithm: <span className="text-green-400 font-bold float-right">{selectedAlgorithm}</span></p>
              <p className="text-sm">Pivot Element: <span className="text-yellow-400 font-mono font-bold float-right">{pivot ?? "-"}</span></p>
              <p className="text-sm">Comparisons: <span className="text-blue-400 font-mono font-bold float-right">{comparisons}</span></p>
              <p className="text-sm">Swaps / Shifts: <span className="text-red-400 font-mono font-bold float-right">{swaps}</span></p>
              
              <div className="bg-slate-950 p-4 rounded-lg mt-6 border border-slate-800 text-center">
                <p className="text-xs text-gray-400 uppercase tracking-wider">Current Operation</p>
                <p className="text-pink-400 font-bold text-base mt-2">{currentOperation}</p>
              </div>

              {/* Recursion Trace Panels */}
              {selectedAlgorithm === "Merge Sort" && currentRecursionStep && (
                <div className="bg-slate-950 rounded-xl p-4 mt-4 border border-slate-800">
                  <h3 className="font-bold text-sm text-cyan-400 uppercase tracking-wider border-b border-slate-850 pb-1.5">Merge Sort Tree Log</h3>
                  <div className="mt-2 text-xs font-mono space-y-1.5 text-slate-300">
                    {currentRecursionStep.type === "split" && (
                      <>
                        <p>Left slice: <span className="text-yellow-400">[{currentRecursionStep.left.join(", ")}]</span></p>
                        <p>Right slice: <span className="text-orange-400">[{currentRecursionStep.right.join(", ")}]</span></p>
                      </>
                    )}
                    {currentRecursionStep.type === "merge" && (
                      <p>Merged subset: <span className="text-green-400">[{currentRecursionStep.result.join(", ")}]</span></p>
                    )}
                    {currentRecursionStep.type === "initial" && (
                      <p>Input trace: <span>[{currentRecursionStep.result.join(", ")}]</span></p>
                    )}
                  </div>
                </div>
              )}

              {/* Partition Inspector Output Deck */}
              {selectedAlgorithm === "Quick Sort" && currentRecursionStep && (
                <div className="bg-slate-950 rounded-xl p-4 mt-4 border border-slate-800">
                  <h3 className="font-bold text-sm text-pink-400 uppercase tracking-wider border-b border-slate-850 pb-1.5">Quick Sort Partition</h3>
                  <div className="mt-2 text-xs font-mono space-y-1.5 text-slate-300">
                    {currentRecursionStep.type === "partition" && (
                      <>
                        <p>Active Pivot: <span className="text-yellow-400 font-bold">{currentRecursionStep.pivot}</span></p>
                        <p>Left subset: <span className="text-cyan-400">[{currentRecursionStep.left?.join(", ")}]</span></p>
                        <p>Right subset: <span className="text-orange-400">[{currentRecursionStep.right?.join(", ")}]</span></p>
                      </>
                    )}
                    {currentRecursionStep.type === "initial" && (
                      <p>Evaluating parent collection arrays...</p>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {selectedDS === "heap" && (
            <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 w-full lg:w-80 flex flex-col gap-3 font-medium">
              <h3 className="text-lg font-bold text-indigo-400 border-b border-slate-800 pb-2">Heap State Monitor</h3>
              <p className="text-sm">Type: <span className="text-green-400 font-bold float-right">Max Heap</span></p>
              <p className="text-sm">Active Index: <span className="text-yellow-400 font-bold float-right">{activeHeapIndex !== -1 ? activeHeapIndex : "-"}</span></p>
              <div className="mt-2 p-2 bg-slate-950 rounded border border-slate-800 text-center">
                <p className="text-xs text-gray-400 uppercase tracking-wider">Current Operation</p>
                <p className="text-pink-400 font-bold text-sm mt-1">{heapOperation}</p>
              </div>
            </div>
          )}

          {selectedDS === "minheap" && (
            <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 w-full lg:w-80 flex flex-col gap-3 font-medium">
              <h3 className="text-lg font-bold text-indigo-400 border-b border-slate-800 pb-2">Heap State Monitor</h3>
              <p className="text-sm">Type: <span className="text-green-400 font-bold float-right">Min Heap</span></p>
              <p className="text-sm">Active Index: <span className="text-yellow-400 font-bold float-right">{activeMinHeapIndex !== -1 ? activeMinHeapIndex : "-"}</span></p>
              <div className="mt-2 p-2 bg-slate-950 rounded border border-slate-800 text-center">
                <p className="text-xs text-gray-400 uppercase tracking-wider">Current Operation</p>
                <p className="text-pink-400 font-bold text-sm mt-1">{minHeapOperation}</p>
              </div>
            </div>
          )}

          {/* Pathfinding Monitor Overlay */}
          {selectedDS === "pathfinding" && (
            <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 w-full lg:w-80 flex flex-col gap-3 font-medium monitor">
              <h2 className="text-lg font-bold text-indigo-400 border-b border-slate-800 pb-2">Pathfinding Monitor</h2>
              <p className="text-sm">Algorithm: <span className="text-green-400 font-bold float-right">{currentAlgorithm}</span></p>
              <p className="text-sm">Current Node: <span className="text-yellow-400 font-mono font-bold float-right">{currentCell ? `[${currentCell.join(",")}]` : "-"}</span></p>
              <p className="text-sm">Visited: <span className="text-blue-400 font-mono font-bold float-right">{visitedCount}</span></p>
              <p className="text-sm">Path Cost: <span className="text-cyan-400 font-mono font-bold float-right">{currentCost}</span></p>

              {currentAlgorithm === "A* Search" && (
                <div className="grid grid-cols-3 gap-2 mt-2 bg-slate-950 p-2 rounded-lg border border-slate-800 text-center text-xs font-mono">
                  <div><p className="text-gray-400">G</p><p className="text-pink-400 font-bold mt-1">{gScore}</p></div>
                  <div><p className="text-gray-400">H</p><p className="text-amber-400 font-bold mt-1">{hScore}</p></div>
                  <div><p className="text-gray-400">F</p><p className="text-purple-400 font-bold mt-1">{fScore}</p></div>
                </div>
              )}

              <div className="mt-2 bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
                <p className="text-xs text-gray-400 uppercase tracking-wider">Status</p>
                <p className={`font-bold text-sm mt-1 ${pathStatus.includes("Found") || pathStatus.includes("Verified") ? "text-green-400" : pathStatus.includes("No Path") ? "text-red-400" : "text-yellow-400"}`}>{pathStatus}</p>
              </div>
              <p className="text-sm mt-2">Timeline Steps: <span className="text-purple-400 font-mono font-bold float-right">{pathSteps.length > 0 ? `${pathStepIndex + 1} / ${pathSteps.length}` : "0 / 0"}</span></p>

              {queueView.length > 0 && (
                <div className="mt-2 border-t border-slate-800 pt-3">
                  <h4 className="text-xs text-gray-400 uppercase tracking-wider font-bold mb-2">Internal Buffer Queue</h4>
                  <div className="flex flex-wrap gap-1 max-h-24 overflow-y-auto bg-slate-950 p-2 rounded border border-slate-800 font-mono text-[10px]">
                    {queueView.map(([r, c], idx) => (
                      <span key={idx} className="bg-slate-800 px-1 py-0.5 rounded text-yellow-400">({r},{c})</span>
                    ))}
                  </div>
                </div>
              )}

              {stackView.length > 0 && (
                <div className="mt-2 border-t border-slate-800 pt-3">
                  <h4 className="text-xs text-gray-400 uppercase tracking-wider font-bold mb-2">Internal Buffer Stack</h4>
                  <div className="flex flex-wrap gap-1 max-h-24 overflow-y-auto bg-slate-950 p-2 rounded border border-slate-800 font-mono text-[10px]">
                    {stackView.map(([r, c], idx) => (
                      <span key={idx} className="bg-slate-800 px-1 py-0.5 rounded text-cyan-400">({r},{c})</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* ==================================
            CONTROLS SECTION 
            ================================== */}
        <div className="mt-6">
          {selectedDS === "linkedlist" && (
            <>
              <div className="mb-4">
                <input type="number" value={inputValue} onChange={(e) => setInputValue(e.target.value)} placeholder="Enter value" className="bg-slate-700 p-2 rounded text-white w-48 border border-slate-600 focus:outline-none" />
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <button onClick={insertFront} className="bg-blue-600 hover:bg-blue-500 transition-colors px-4 py-2 rounded shadow font-semibold text-sm">Insert at Front</button>
                <button onClick={insertEnd} className="bg-blue-600 hover:bg-blue-500 transition-colors px-4 py-2 rounded shadow font-semibold text-sm">Insert at End</button>
                <button onClick={insertAtPosition} className="bg-cyan-600 hover:bg-cyan-500 transition-colors px-4 py-2 rounded shadow font-semibold text-sm text-slate-900">Insert at Position</button>
                <button onClick={deleteFront} className="bg-red-600 hover:bg-red-500 transition-colors px-4 py-2 rounded shadow font-semibold text-sm">Delete Front</button>
                <button onClick={deleteEnd} className="bg-red-600 hover:bg-red-500 transition-colors px-4 py-2 rounded shadow font-semibold text-sm">Delete End</button>
                <button onClick={deleteAtPosition} className="bg-pink-600 hover:bg-pink-500 transition-colors px-4 py-2 rounded shadow font-semibold text-sm">Delete at Position</button>
                <button onClick={searchNode} className="bg-yellow-600 hover:bg-yellow-500 transition-colors text-slate-900 px-4 py-2 rounded shadow font-bold text-sm">Search Value</button>
                <button onClick={reverseList} className="bg-purple-600 hover:bg-purple-500 transition-colors px-4 py-2 rounded shadow font-semibold text-sm">Reverse List</button>
                <button onClick={traverseNodes} className="bg-green-600 hover:bg-green-500 transition-colors px-4 py-2 rounded shadow font-semibold text-sm">Read All Nodes</button>
              </div>
            </>
          )}

          {selectedDS === "stack" && (
            <div className="flex flex-wrap gap-4 items-center">
              <input type="number" value={stackInput} onChange={(e) => setStackInput(e.target.value)} placeholder="Value" className="bg-slate-700 px-4 py-2 border border-slate-600 focus:outline-none rounded text-white w-48" />
              <button onClick={pushStack} className="bg-orange-600 hover:bg-orange-500 transition-colors px-6 py-2 rounded shadow font-bold text-sm">Push (Add)</button>
              <button onClick={popStack} className="bg-red-600 hover:bg-red-500 transition-colors px-6 py-2 rounded shadow font-bold text-sm">Pop (Remove)</button>
              <button onClick={peekStack} className="bg-blue-600 hover:bg-blue-500 transition-colors px-6 py-2 rounded shadow font-bold text-sm">Peek (View Top)</button>
            </div>
          )}

          {selectedDS === "queue" && (
            <div className="flex flex-wrap gap-4 items-center">
              <input type="number" value={queueInput} onChange={(e) => setQueueInput(e.target.value)} placeholder="Value" className="bg-slate-700 px-4 py-2 border border-slate-600 focus:outline-none rounded text-white w-48" />
              <button onClick={enqueue} className="bg-green-600 hover:bg-green-500 transition-colors px-6 py-2 rounded shadow font-bold text-sm">Enqueue (Add)</button>
              <button onClick={dequeue} className="bg-red-600 hover:bg-red-500 transition-colors px-6 py-2 rounded shadow font-bold text-sm">Dequeue (Remove)</button>
              <button onClick={frontQueue} className="bg-blue-600 hover:bg-blue-500 transition-colors px-6 py-2 rounded shadow font-bold text-sm">View Front</button>
            </div>
          )}

          {selectedDS === "tree" && (
            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap gap-4 items-center">
                <input type="number" value={treeInput} onChange={(e) => setTreeInput(e.target.value)} placeholder="Enter node value" className="bg-slate-700 px-4 py-2 border border-slate-600 focus:outline-none rounded text-white w-48" />
                <button onClick={insertTreeNode} className="bg-purple-600 hover:bg-purple-500 transition-colors px-5 py-2 rounded shadow font-bold text-sm">Insert Node</button>
                <button onClick={deleteTreeNode} className="bg-red-600 hover:bg-red-500 transition-colors px-5 py-2 rounded shadow font-bold text-sm">Delete Node</button>
                <button onClick={generateRandomTree} className="bg-indigo-600 hover:bg-indigo-500 transition-colors px-5 py-2 rounded shadow font-bold text-sm ml-auto">🎲 Generate Random Tree</button>
              </div>
              
              <div className="flex flex-wrap gap-4 items-center p-4 bg-slate-900 border border-slate-800 rounded-xl">
                <span className="text-gray-400 font-bold text-sm mr-2 uppercase tracking-wide">Traversals:</span>
                <button onClick={animateInorder} className="bg-green-600 hover:bg-green-500 transition-colors px-5 py-2 rounded shadow font-bold text-sm">Inorder</button>
                <button onClick={animatePreorder} className="bg-blue-600 hover:bg-blue-500 transition-colors px-5 py-2 rounded shadow font-bold text-sm">Preorder</button>
                <button onClick={animatePostorder} className="bg-pink-600 hover:bg-pink-500 transition-colors px-5 py-2 rounded shadow font-bold text-sm">Postorder</button>
                <button onClick={animateLevelOrder} className="bg-orange-600 hover:bg-orange-500 transition-colors px-5 py-2 rounded shadow font-bold text-sm">Level Order</button>
                <button onClick={animateSearch} className="bg-yellow-500 hover:bg-yellow-400 transition-colors text-slate-900 px-6 py-2 rounded shadow font-extrabold text-sm ml-auto">Search Value</button>
              </div>

              {treeSearchPath.length > 0 && (
                <div className="bg-slate-900 p-4 rounded-xl w-full border border-slate-800">
                  <h3 className="font-bold text-lg text-yellow-400 mb-2">Search Path</h3>
                  <div className="flex flex-wrap gap-2 text-sm font-mono text-slate-300">
                      {treeSearchPath.map((val, idx) => (
                         <React.Fragment key={idx}>
                            <span className="bg-slate-950 px-3 py-1.5 rounded border border-slate-700 font-bold">{val}</span>
                            {idx < treeSearchPath.length - 1 && <span className="text-gray-600 self-center">→</span>}
                         </React.Fragment>
                      ))}
                  </div>
                </div>
              )}

              {traversalResult.length > 0 && (
                <div className="bg-slate-900 p-4 rounded-xl w-full border border-slate-800">
                  <h3 className="font-bold text-lg text-cyan-400 mb-3">{traversalType} Traversal Sequence</h3>
                  <div className="flex flex-wrap gap-2 text-sm font-mono">
                    {traversalResult.map((val, idx) => (
                      <React.Fragment key={idx}>
                        <span className={`px-3 py-1.5 rounded transition-all duration-300 font-bold border ${idx <= traversalIndex ? 'bg-cyan-900 text-cyan-300 border-cyan-700 shadow-[0_0_10px_rgba(34,211,238,0.3)]' : 'bg-slate-950 text-gray-600 border-slate-800'}`}>
                          {val}
                        </span>
                        {idx < traversalResult.length - 1 && <span className={`self-center ${idx < traversalIndex ? 'text-cyan-700' : 'text-slate-800'}`}>→</span>}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              )}
              
              {searchResult && (
                <div className={`p-4 rounded-xl font-bold text-center w-full shadow-lg ${searchResult.includes("Found") ? "bg-green-900/50 text-green-400 border border-green-800" : "bg-red-900/50 text-red-400 border border-red-800"}`}>
                  {searchResult}
                </div>
              )}

              <div className="bg-slate-900 p-5 rounded-xl border border-slate-800">
                <h3 className="text-lg font-bold text-indigo-400">Tree Statistics</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                  <div className="bg-slate-950 border border-slate-800 p-4 rounded-lg text-center shadow-inner"><p className="text-gray-400 text-xs uppercase tracking-wider mb-1">Total Nodes</p><h4 className="text-3xl font-mono font-bold text-blue-400">{nodeCount}</h4></div>
                  <div className="bg-slate-950 border border-slate-800 p-4 rounded-lg text-center shadow-inner"><p className="text-gray-400 text-xs uppercase tracking-wider mb-1">Leaf Nodes</p><h4 className="text-3xl font-mono font-bold text-green-400">{leafCount}</h4></div>
                  <div className="bg-slate-950 border border-slate-800 p-4 rounded-lg text-center shadow-inner"><p className="text-gray-400 text-xs uppercase tracking-wider mb-1">Max Height</p><h4 className="text-3xl font-mono font-bold text-purple-400">{height}</h4></div>
                </div>
              </div>
            </div>
          )}

          {/* Max Heap Controls Interface Tab */}
          {selectedDS === "heap" && (
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap gap-4 items-center p-4 bg-slate-900 rounded-xl border border-slate-800">
                <input type="number" value={heapInput} onChange={(e) => setHeapInput(e.target.value)} placeholder="Node Value" className="bg-slate-950 px-4 py-2 border border-slate-700 focus:border-cyan-500 focus:outline-none rounded text-white w-48" />
                <button onClick={insertHeap} className="bg-green-600 hover:bg-green-500 transition-colors px-6 py-2 rounded shadow font-bold text-sm">Insert Value</button>
                <button onClick={deleteRoot} className="bg-red-600 hover:bg-red-500 transition-colors px-6 py-2 rounded shadow font-bold text-sm">Remove Max Value</button>
                <button onClick={heapifySteps} className="bg-blue-600 hover:bg-blue-500 transition-colors px-6 py-2 rounded shadow font-bold text-sm ml-auto">Convert to Max Heap</button>
              </div>
              
              {heapSteps.length > 0 && (
                <div className="flex flex-wrap gap-3 bg-slate-900 p-4 rounded-xl border border-slate-800 mt-2">
                  <button onClick={playHeap} disabled={heapPlaying} className="bg-green-600 px-5 py-2 rounded hover:bg-green-500 font-bold text-sm disabled:opacity-50 transition-colors shadow-lg">▶ Play Animation</button>
                  <button onClick={pauseHeap} disabled={!heapPlaying} className="bg-yellow-600 px-5 py-2 rounded hover:bg-yellow-500 text-slate-900 font-bold text-sm disabled:opacity-50 transition-colors shadow-lg">⏸ Pause</button>
                  <button onClick={previousHeapStep} className="bg-blue-600 px-5 py-2 rounded hover:bg-blue-500 font-bold text-sm transition-colors shadow-lg">⏮ Step Back</button>
                  <button onClick={nextHeapStep} className="bg-blue-600 hover:bg-blue-500 px-5 py-2 rounded font-bold text-sm transition-colors shadow-lg">⏭ Step Forward</button>
                  <button onClick={resetHeap} className="bg-red-600 hover:bg-red-500 px-5 py-2 rounded font-bold text-sm transition-colors shadow-lg ml-auto">🔄 Reset Operation</button>
                </div>
              )}
            </div>
          )}

          {/* Min Heap Controls Interface Tab */}
          {selectedDS === "minheap" && (
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap gap-4 items-center p-4 bg-slate-900 rounded-xl border border-slate-800">
                <input type="number" value={minHeapInput} onChange={(e) => setMinHeapInput(e.target.value)} placeholder="Node Value" className="bg-slate-950 px-4 py-2 border border-slate-700 focus:border-cyan-500 focus:outline-none rounded text-white w-48" />
                <button onClick={insertMinHeap} className="bg-green-600 hover:bg-green-500 transition-colors px-6 py-2 rounded shadow font-bold text-sm">Insert Value</button>
                <button onClick={deleteMinRoot} className="bg-red-600 hover:bg-red-500 transition-colors px-6 py-2 rounded shadow font-bold text-sm">Remove Min Value</button>
                <button onClick={minHeapifySteps} className="bg-cyan-600 hover:bg-cyan-500 transition-colors px-6 py-2 rounded shadow font-bold text-sm text-slate-900 ml-auto">Convert to Min Heap</button>
              </div>
              
              {minHeapSteps.length > 0 && (
                <div className="flex flex-wrap gap-3 bg-slate-900 p-4 rounded-xl border border-slate-800 mt-2">
                  <button onClick={playMinHeap} disabled={minHeapPlaying} className="bg-green-600 px-5 py-2 rounded hover:bg-green-500 font-bold text-sm disabled:opacity-50 transition-colors shadow-lg">▶ Play Animation</button>
                  <button onClick={pauseMinHeap} disabled={!minHeapPlaying} className="bg-yellow-600 px-5 py-2 rounded hover:bg-yellow-500 text-slate-900 font-bold text-sm disabled:opacity-50 transition-colors shadow-lg">⏸ Pause</button>
                  <button onClick={previousMinHeapStep} className="bg-blue-600 px-5 py-2 rounded hover:bg-blue-500 font-bold text-sm transition-colors shadow-lg">⏮ Step Back</button>
                  <button onClick={nextMinHeapStep} className="bg-blue-600 hover:bg-blue-500 px-5 py-2 rounded font-bold text-sm transition-colors shadow-lg">⏭ Step Forward</button>
                  <button onClick={resetMinHeap} className="bg-red-600 hover:bg-red-500 px-5 py-2 rounded font-bold text-sm transition-colors shadow-lg ml-auto">🔄 Reset Operation</button>
                </div>
              )}
            </div>
          )}

          {/* Array Controls Layout Interface */}
          {selectedDS === "array" && (
            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap gap-4 items-center bg-slate-900 p-4 rounded-xl border border-slate-800">
                <input type="number" value={primitiveArrayInput} onChange={(e) => setPrimitiveArrayInput(e.target.value)} placeholder="Target Value" className="bg-slate-950 border border-slate-700 px-4 py-2 rounded text-white w-40 focus:outline-none focus:border-cyan-500" />
                <input type="number" value={arrayIndex} onChange={(e) => setArrayIndex(e.target.value)} placeholder="Array Index" className="bg-slate-950 border border-slate-700 px-4 py-2 rounded text-white w-32 focus:outline-none focus:border-cyan-500" />
                
                <div className="flex gap-2 ml-auto">
                  <button onClick={insertArrayEnd} className="bg-green-600 hover:bg-green-500 px-4 py-2 rounded font-bold text-sm shadow">Add to End</button>
                  <button onClick={deleteArrayEnd} className="bg-red-600 hover:bg-red-500 px-4 py-2 rounded font-bold text-sm shadow">Remove from End</button>
                  <button onClick={insertArrayAtIndex} className="bg-cyan-600 hover:bg-cyan-500 text-slate-900 px-4 py-2 rounded font-bold text-sm shadow">Insert at Position</button>
                  <button onClick={deleteArrayAtIndex} className="bg-pink-600 hover:bg-pink-500 px-4 py-2 rounded font-bold text-sm shadow">Delete at Position</button>
                  <button onClick={updateArrayValue} className="bg-purple-600 hover:bg-purple-500 px-4 py-2 rounded font-bold text-sm shadow">Update Value</button>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-4 items-center bg-slate-900 p-4 rounded-xl border border-slate-800">
                <input type="number" value={accessIndex} onChange={(e) => setAccessIndex(e.target.value)} placeholder="Enter Position" className="bg-slate-950 border border-slate-700 px-4 py-2 rounded text-white w-40 focus:outline-none focus:border-cyan-500" />
                <button onClick={accessArrayIndex} className="bg-yellow-600 hover:bg-yellow-500 text-slate-900 px-5 py-2 rounded font-bold text-sm shadow">Get by Position</button>
                
                <div className="flex gap-2 ml-auto">
                  <button onClick={searchArray} className="bg-blue-600 hover:bg-blue-500 px-5 py-2 rounded font-bold text-sm shadow">Search by Value</button>
                  <button onClick={traverseArray} className="bg-indigo-600 hover:bg-indigo-500 px-5 py-2 rounded font-bold text-sm shadow">Read All Elements</button>
                  <button onClick={reverseArray} className="bg-slate-700 hover:bg-slate-600 px-5 py-2 rounded font-bold text-sm shadow border border-slate-600">Reverse Array</button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
                <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 shadow-inner flex flex-col justify-center">
                  <h3 className="text-lg font-bold text-indigo-400 border-b border-slate-800 pb-2 mb-4">Real-time Memory Monitor</h3>
                  <div className="flex justify-between items-center bg-slate-950 p-3 rounded border border-slate-800 mb-2">
                    <span className="text-gray-400 text-xs uppercase tracking-wide">Last Operation</span>
                    <span className="text-cyan-400 text-sm font-mono font-bold">{arrayMessage || "-"}</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-950 p-3 rounded border border-slate-800 mb-2">
                    <span className="text-gray-400 text-xs uppercase tracking-wide">Array Length</span>
                    <span className="text-yellow-400 text-sm font-mono font-bold">{array.length}</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-950 p-3 rounded border border-slate-800">
                    <span className="text-gray-400 text-xs uppercase tracking-wide">Focus Value</span>
                    <span className="text-pink-400 text-sm font-mono font-bold">{selectedArrayValue ?? "-"}</span>
                  </div>
                </div>

                <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 shadow-inner">
                  <h3 className="text-lg font-bold text-cyan-400 border-b border-slate-800 pb-2 mb-4">Complexity Cheat Sheet</h3>
                  <div className="grid grid-cols-2 gap-3 text-xs font-mono text-slate-300">
                    <div className="bg-slate-950 p-2 rounded border border-slate-800 text-center"><p className="text-gray-500 mb-1">Index Access</p><span className="text-green-400 font-bold text-lg">O(1)</span></div>
                    <div className="bg-slate-950 p-2 rounded border border-slate-800 text-center"><p className="text-gray-500 mb-1">Linear Search</p><span className="text-yellow-400 font-bold text-lg">O(n)</span></div>
                    <div className="bg-slate-950 p-2 rounded border border-slate-800 text-center"><p className="text-gray-500 mb-1">Insert at End</p><span className="text-green-400 font-bold text-lg">O(1)*</span></div>
                    <div className="bg-slate-950 p-2 rounded border border-slate-800 text-center"><p className="text-gray-500 mb-1">Delete at End</p><span className="text-green-400 font-bold text-lg">O(1)</span></div>
                    <div className="bg-slate-950 p-2 rounded border border-slate-800 text-center"><p className="text-gray-500 mb-1">Insert via Idx</p><span className="text-red-400 font-bold text-lg">O(n)</span></div>
                    <div className="bg-slate-950 p-2 rounded border border-slate-800 text-center"><p className="text-gray-500 mb-1">Delete via Idx</p><span className="text-red-400 font-bold text-lg">O(n)</span></div>
                  </div>
                </div>
              </div>

              {searchPath.length > 0 && (
                <div className="bg-slate-900 p-5 rounded-xl mt-2 border border-slate-800 shadow-inner">
                  <h3 className="text-lg font-bold text-amber-400 mb-3 border-b border-slate-800 pb-2">Linear Search Evaluated Path</h3>
                  <div className="flex flex-wrap gap-2 text-sm font-mono text-slate-300">
                    {searchPath.map((value, index) => (
                      <React.Fragment key={index}>
                        <span className="bg-slate-950 px-3 py-1.5 rounded border border-slate-700 shadow-md font-bold">{value}</span>
                        {index < searchPath.length - 1 && <span className="text-gray-600 self-center">→</span>}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Pathfinding Visualizer Trigger Control Group */}
          {selectedDS === "pathfinding" && (
            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap justify-between items-center bg-slate-900 p-4 rounded-xl border border-slate-800 shadow-inner">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-bold text-indigo-400 uppercase tracking-wider ml-2">Draw Tools:</span>
                  <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-700">
                    <button onClick={() => setEditMode("wall")} className={`px-4 py-1.5 rounded text-sm font-bold transition-colors ${editMode === "wall" ? "bg-slate-700 text-white shadow" : "text-gray-400 hover:text-white"}`}>🧱 Wall</button>
                    <button onClick={() => setEditMode("weight")} className={`px-4 py-1.5 rounded text-sm font-bold transition-colors ${editMode === "weight" ? "bg-slate-700 text-cyan-400 shadow" : "text-gray-400 hover:text-cyan-400"}`}>🏋️ Weight</button>
                  </div>
                  
                  <div className="flex gap-2 items-center ml-4 border-l border-slate-700 pl-6">
                    <label className="text-sm text-gray-400 font-bold">Terrain Cost:</label>
                    <input type="number" min="1" value={weightValue} onChange={(e) => setWeightValue(Number(e.target.value))} className="bg-slate-950 px-3 py-1.5 rounded w-20 text-sm font-mono border border-slate-700 focus:border-cyan-500 focus:outline-none text-cyan-300 font-bold" />
                  </div>
                </div>
                
                <button onClick={generateMaze} className="bg-indigo-600 px-6 py-2 rounded font-bold text-sm hover:bg-indigo-500 transition-colors shadow-lg">🎲 Generate Maze</button>
              </div>

              <div className="flex flex-wrap gap-4 items-center p-4 bg-slate-900 border border-slate-800 rounded-xl shadow-inner">
                 <span className="text-sm font-bold text-indigo-400 uppercase tracking-wider ml-2 mr-2">Algorithms:</span>
                <button onClick={animateBFS} className="bg-green-600 px-6 py-2 rounded font-bold text-sm hover:bg-green-500 transition-colors shadow-lg">BFS (Unweighted)</button>
                <button onClick={animateDFS} className="bg-blue-600 px-6 py-2 rounded font-bold text-sm hover:bg-blue-500 transition-colors shadow-lg">DFS (Unweighted)</button>
                <button onClick={animateDijkstra} className="bg-purple-600 px-6 py-2 rounded font-bold text-sm hover:bg-purple-500 transition-colors shadow-lg">Dijkstra (Weighted)</button>
                <button onClick={animateAStar} className="bg-pink-600 px-6 py-2 rounded font-bold text-sm hover:bg-pink-500 transition-colors shadow-lg">A* Search (Weighted)</button>
              </div>

              {/* Pathfinding Frame-by-Frame Media Player Controls */}
              {pathSteps.length > 0 && (
                <div className="flex flex-wrap gap-4 bg-slate-900 p-5 rounded-xl border border-slate-800 mt-2 max-w-2xl mx-auto shadow-xl justify-center">
                  <button onClick={playPathfinding} disabled={pathPlaying} className="bg-green-600 hover:bg-green-500 px-5 py-2.5 rounded font-bold text-sm transition-colors shadow-lg disabled:opacity-50">▶ Auto Play</button>
                  <button onClick={pausePathfinding} disabled={!pathPlaying} className="bg-yellow-600 hover:bg-yellow-500 text-slate-900 px-5 py-2.5 rounded font-bold text-sm transition-colors shadow-lg disabled:opacity-50">⏸ Pause</button>
                  <button onClick={prevPathStep} className="bg-blue-600 hover:bg-blue-500 px-5 py-2.5 rounded font-bold text-sm transition-colors shadow-lg">⏮ Back</button>
                  <button onClick={nextPathStep} className="bg-blue-600 hover:bg-blue-500 px-5 py-2.5 rounded font-bold text-sm transition-colors shadow-lg">⏭ Forward</button>
                  <button onClick={resetPathfinding} className="bg-red-600 hover:bg-red-500 px-5 py-2.5 rounded font-bold text-sm transition-colors shadow-lg ml-4">🔄 Clear Grid</button>
                </div>
              )}
            </div>
          )}

          {selectedDS === "graph" && (
            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap justify-between items-center bg-slate-900 p-4 rounded-xl border border-slate-800 shadow-inner">
                 <div className="flex items-center gap-4">
                  <span className="text-sm font-bold text-indigo-400 uppercase tracking-wider ml-2">Graph Layout:</span>
                  <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-700">
                    <button onClick={() => setIsDirected(true)} className={`px-4 py-1.5 rounded text-sm font-bold transition-colors ${isDirected ? "bg-indigo-600 text-white shadow" : "text-gray-400 hover:text-white"}`}>Directed</button>
                    <button onClick={() => setIsDirected(false)} className={`px-4 py-1.5 rounded text-sm font-bold transition-colors ${!isDirected ? "bg-indigo-600 text-white shadow" : "text-gray-400 hover:text-white"}`}>Undirected</button>
                  </div>
                 </div>
                 <button onClick={() => { setGraph({}); setGraphOrder([]); setCurrentQueue([]); setCurrentStack([]); }} className="bg-red-600 hover:bg-red-500 px-5 py-2 rounded font-bold text-sm shadow-lg transition-colors">🗑 Clear Graph</button>
              </div>

              <div className="flex flex-col xl:flex-row gap-6">
                <div className="flex-1 bg-slate-900 p-5 rounded-xl border border-slate-800 shadow-inner flex flex-col gap-4 justify-center">
                  <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider border-b border-slate-800 pb-2">1. Add/Remove Vertices</h3>
                  <div className="flex gap-3">
                    <input type="text" value={newNode} onChange={(e) => setNewNode(e.target.value.toUpperCase())} placeholder="Ex: A" className="bg-slate-950 border border-slate-700 px-4 py-2 rounded text-white w-24 focus:outline-none focus:border-cyan-500 font-bold" maxLength="2"/>
                    <button onClick={addNode} className="bg-blue-600 hover:bg-blue-500 px-5 py-2 rounded font-bold text-sm shadow transition-colors w-full">Add Node</button>
                    <button onClick={() => deleteNodeHandler(null)} className="bg-pink-600 hover:bg-pink-500 px-5 py-2 rounded font-bold text-sm shadow transition-colors w-full">Delete Node</button>
                  </div>
                </div>

                <div className="flex-[2] bg-slate-900 p-5 rounded-xl border border-slate-800 shadow-inner flex flex-col gap-4">
                  <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider border-b border-slate-800 pb-2">2. Connect Nodes (Edges)</h3>
                  <div className="flex flex-wrap gap-3 items-center">
                    <input type="text" value={source} onChange={(e) => setSource(e.target.value.toUpperCase())} placeholder="Src" className="bg-slate-950 border border-slate-700 px-3 py-2 rounded text-white w-16 text-center font-bold focus:outline-none focus:border-cyan-500" maxLength="2"/>
                    <span className="text-gray-500 font-bold">→</span>
                    <input type="text" value={target} onChange={(e) => setTarget(e.target.value.toUpperCase())} placeholder="Tgt" className="bg-slate-950 border border-slate-700 px-3 py-2 rounded text-white w-16 text-center font-bold focus:outline-none focus:border-cyan-500" maxLength="2"/>
                    <input type="number" placeholder="Wt" value={edgeWeight} onChange={(e) => setEdgeWeight(e.target.value)} className="bg-slate-950 border border-slate-700 px-3 py-2 rounded w-20 text-yellow-400 font-bold font-mono focus:outline-none focus:border-yellow-500 ml-2"/>
                    <button onClick={addEdge} className="bg-cyan-600 hover:bg-cyan-500 text-slate-900 px-5 py-2 rounded font-extrabold text-sm ml-auto shadow transition-colors">Add Edge</button>
                    <button onClick={deleteEdgeHandler} className="bg-slate-700 hover:bg-slate-600 px-5 py-2 rounded font-bold text-sm border border-slate-600 shadow transition-colors">Remove Edge</button>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 items-center bg-slate-900 p-5 rounded-xl border border-slate-800 shadow-inner">
                <span className="text-sm font-bold text-indigo-400 uppercase tracking-wider ml-2 mr-4">Run Traversal:</span>
                <button onClick={bfsTraversal} className="bg-green-600 hover:bg-green-500 px-8 py-2.5 rounded font-bold text-sm shadow-lg transition-colors">Run BFS Traversal</button>
                <button onClick={dfsTraversal} className="bg-purple-600 hover:bg-purple-500 px-8 py-2.5 rounded font-bold text-sm shadow-lg transition-colors">Run DFS Traversal</button>
                <button onClick={() => { setGraphOrder([]); setCurrentQueue([]); setCurrentStack([]); }} className="bg-slate-700 hover:bg-slate-600 px-6 py-2.5 rounded font-bold text-sm border border-slate-600 shadow-lg ml-auto transition-colors">Reset Viz</button>
              </div>

              {graphOrder.length > 0 && (
                <div className="mt-2 bg-slate-900 p-5 rounded-xl w-full border border-slate-800 shadow-inner">
                  <h3 className="font-bold text-lg text-cyan-400 mb-3">Executed Traversal Sequence</h3>
                  <div className="flex flex-wrap gap-2 font-mono text-lg">
                    {graphOrder.map((val, idx) => (
                      <React.Fragment key={idx}>
                         <span className="bg-slate-950 px-4 py-2 rounded border border-slate-700 text-white font-bold shadow">{val}</span>
                         {idx < graphOrder.length - 1 && <span className="text-cyan-700 self-center font-bold">→</span>}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {currentQueue.length > 0 && (
                  <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 shadow-inner">
                    <h3 className="font-bold text-lg text-yellow-400 mb-3">Live BFS Queue Buffer</h3>
                    <div className="flex gap-2 overflow-x-auto pb-2 bg-slate-950 p-3 rounded-lg border border-slate-700">
                      {currentQueue.map((val, idx) => (
                         <span key={idx} className="bg-slate-800 px-4 py-2 rounded font-mono font-bold text-yellow-400 border border-slate-600 min-w-[40px] text-center">{val}</span>
                      ))}
                    </div>
                  </div>
                )}

                {currentStack.length > 0 && (
                  <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 shadow-inner">
                    <h3 className="font-bold text-lg text-purple-400 mb-3">Live DFS Stack Buffer</h3>
                    <div className="flex gap-2 overflow-x-auto pb-2 bg-slate-950 p-3 rounded-lg border border-slate-700">
                      {currentStack.map((val, idx) => (
                         <span key={idx} className="bg-slate-800 px-4 py-2 rounded font-mono font-bold text-purple-400 border border-slate-600 min-w-[40px] text-center">{val}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Sorting Tab Controls */}
          {selectedDS === "sorting" && (
            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap justify-between items-center bg-slate-900 p-5 rounded-xl border border-slate-800 shadow-inner">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-bold text-indigo-400 uppercase tracking-wider ml-2">Data Input:</span>
                  <input type="text" value={arrayInput} onChange={(e) => setArrayInput(e.target.value)} placeholder="e.g. 50,20,80,10" className="bg-slate-950 px-4 py-2.5 border border-slate-700 focus:border-cyan-500 focus:outline-none rounded text-white font-mono w-64" />
                  <button onClick={loadCustomArray} className="bg-cyan-600 hover:bg-cyan-500 text-slate-900 px-5 py-2.5 rounded font-extrabold text-sm shadow transition-colors">Load Input</button>
                </div>
                <button onClick={generateArray} className="bg-indigo-600 hover:bg-indigo-500 px-6 py-2.5 rounded font-bold text-sm shadow-lg transition-colors">🎲 Generate Random Array</button>
              </div>

              <div className="flex flex-wrap gap-4 items-center bg-slate-900 p-5 rounded-xl border border-slate-800 shadow-inner">
                <span className="text-sm font-bold text-indigo-400 uppercase tracking-wider ml-2 mr-2">Algorithm:</span>
                <select
                  value={selectedAlgorithm}
                  onChange={(e) => { setSelectedAlgorithm(e.target.value); setSteps([]); setCurrentFrame(0); setRecursionSteps([]); setCurrentRecursionStep(null); setMergeTree([]); setQuickTree([]); setActiveTreeNode(null); }}
                  className="bg-slate-950 px-4 py-2.5 rounded text-white font-bold border border-slate-700 focus:border-cyan-500 focus:outline-none appearance-none pr-10 cursor-pointer"
                  style={{ backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%239ca3af' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 1rem center", backgroundSize: "1em" }}
                >
                  <option>Bubble Sort</option>
                  <option>Selection Sort</option>
                  <option>Insertion Sort</option>
                  <option>Merge Sort</option>
                  <option>Quick Sort</option>
                </select>

                <button onClick={runSort} className="bg-green-600 hover:bg-green-500 px-8 py-2.5 rounded font-bold text-sm shadow-lg transition-colors ml-auto">⚡ Compile & Prepare Steps</button>
              </div>

              {/* Playback Control Layout Toolbar */}
              {steps.length > 0 && (
                <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 flex flex-col gap-4 shadow-xl">
                  <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                    <span className="text-sm font-bold text-gray-400 uppercase tracking-wider">Animation Controls</span>
                    <div className="flex gap-4 font-mono text-sm">
                      <span className={`${isPlaying ? 'text-green-400' : 'text-yellow-400'} font-bold`}>{isPlaying ? "▶ PLAYING" : "⏸ PAUSED"}</span>
                      <span className="text-cyan-400 font-bold">FRAME: {currentFrame + 1} / {steps.length}</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-4 justify-center">
                    <button onClick={playAnimation} disabled={isPlaying} className="bg-green-600 hover:bg-green-500 disabled:opacity-50 px-6 py-2.5 rounded font-bold text-sm shadow transition-colors">▶ Auto Play</button>
                    <button onClick={pauseAnimation} disabled={!isPlaying} className="bg-yellow-600 hover:bg-yellow-500 text-slate-900 disabled:opacity-50 px-6 py-2.5 rounded font-bold text-sm shadow transition-colors">⏸ Pause</button>
                    <button onClick={previousStep} className="bg-blue-600 hover:bg-blue-500 px-6 py-2.5 rounded font-bold text-sm shadow transition-colors ml-4">⏮ Step Back</button>
                    <button onClick={nextStep} className="bg-blue-600 hover:bg-blue-500 px-6 py-2.5 rounded font-bold text-sm shadow transition-colors">⏭ Step Forward</button>
                    <button onClick={resetAnimation} className="bg-red-600 hover:bg-red-500 px-6 py-2.5 rounded font-bold text-sm shadow transition-colors ml-auto">🔄 Reset Array</button>
                  </div>
                </div>
              )}

              {/* Level-by-Level Execution Tree Visual Canvas Router Container */}
              {((selectedAlgorithm === "Merge Sort" && mergeTree.length > 0) || (selectedAlgorithm === "Quick Sort" && quickTree.length > 0)) && (
                <div className="mt-8 border-t border-slate-800 pt-8">
                  <div className="flex items-center gap-3 mb-8">
                     <span className="w-2 h-8 bg-cyan-500 rounded-full"></span>
                     <h3 className="text-2xl font-bold text-white tracking-tight">{selectedAlgorithm} Global Execution Tree</h3>
                  </div>
                  
                  <div className="flex flex-col gap-6 bg-slate-900/50 p-6 rounded-2xl border border-slate-800/50 overflow-x-auto min-h-[300px]">
                    {Object.entries(levels).map(([level, nodes]) => (
                      <div key={level} className="mb-6 relative">
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-slate-800 px-2 py-1 rounded text-[10px] font-mono text-cyan-500 font-bold border border-slate-700">
                          LVL {level}
                        </div>
                        <div className="flex justify-center gap-12 flex-wrap pl-10">
                          {nodes.map((node) => (
                            <div key={node.id} className="flex flex-col items-center relative group">
                              <MergeNode values={node.values} active={activeTreeNode === node.id} />
                              {Number(level) < Math.max(...activeTreeSelection.filter(n => n.level !== undefined).map(n => n.level), 0) && (
                                <div className="w-px h-8 bg-slate-600 mt-2 transition-colors group-hover:bg-cyan-500" />
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Dynamic Real-time Tree Metric Dashboard Monitor Panel */}
                  <div className="bg-slate-900 p-6 rounded-xl mt-8 border border-slate-800 shadow-inner">
                    <h3 className="font-bold text-lg text-indigo-400 border-b border-slate-800 pb-2 mb-4">Recursion Call Stack Monitor</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm font-mono">
                      <div className="bg-slate-950 p-4 rounded border border-slate-700 text-center"><p className="text-gray-500 mb-1 text-xs">Current Call Depth</p><span className="text-yellow-400 font-bold text-xl">{currentLevel}</span></div>
                      <div className="bg-slate-950 p-4 rounded border border-slate-700 text-center"><p className="text-gray-500 mb-1 text-xs">Max Call Stack Limit</p><span className="text-cyan-400 font-bold text-xl">{Math.max(...activeTreeSelection.filter(n => n.level !== undefined).map(n => n.level), 0) + 1}</span></div>
                      <div className="bg-slate-950 p-4 rounded border border-slate-700 text-center"><p className="text-gray-500 mb-1 text-xs">Total Node Executions</p><span className="text-green-400 font-bold text-xl">{treeStep} / {activeTreeSelection.length}</span></div>
                    </div>
                  </div>
                </div>
              )}

              {/* Interactive Pseudocode Highlighting Deck Grid */}
              <div className="grid lg:grid-cols-2 gap-8 mt-8 border-t border-slate-800 pt-8">
                <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 shadow-inner">
                  <div className="flex items-center gap-3 mb-4">
                     <span className="w-2 h-6 bg-indigo-500 rounded-full"></span>
                     <h3 className="text-xl font-bold text-white tracking-tight">{selectedAlgorithm} Mechanics</h3>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed mb-6 bg-slate-950 p-4 rounded border border-slate-800">
                    {algorithmInfo[selectedAlgorithm].description}
                  </p>
                  
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Time Complexity Matrix</h4>
                  <div className="flex flex-col gap-2 text-sm font-mono border border-slate-800 rounded-lg overflow-hidden bg-slate-950">
                    <div className="flex justify-between p-3 border-b border-slate-800 hover:bg-slate-900 transition-colors"><span className="text-gray-400">Best Case (Ω)</span><span className="text-green-400 font-bold bg-green-900/30 px-2 rounded">{algorithmInfo[selectedAlgorithm].best}</span></div>
                    <div className="flex justify-between p-3 border-b border-slate-800 hover:bg-slate-900 transition-colors"><span className="text-gray-400">Average Case (Θ)</span><span className="text-yellow-400 font-bold bg-yellow-900/30 px-2 rounded">{algorithmInfo[selectedAlgorithm].average}</span></div>
                    <div className="flex justify-between p-3 hover:bg-slate-900 transition-colors"><span className="text-gray-400">Worst Case (O)</span><span className="text-red-400 font-bold bg-red-900/30 px-2 rounded">{algorithmInfo[selectedAlgorithm].worst}</span></div>
                  </div>
                </div>

                <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 shadow-inner flex flex-col justify-between">
                  <div className="font-mono text-sm leading-relaxed flex flex-col h-full">
                    <div className="flex items-center gap-3 mb-4 border-b border-slate-800 pb-4">
                       <span className="w-2 h-6 bg-cyan-500 rounded-full"></span>
                       <h3 className="text-xl font-bold text-white tracking-tight">Live Blueprint Execution</h3>
                    </div>
                    
                    <div className="bg-slate-950 border border-slate-800 rounded-lg p-2 flex-1 flex flex-col gap-1 overflow-hidden">
                      {getPseudocodeLines().map((line, index) => (
                        <div
                          key={index}
                          className={`p-2.5 rounded transition-all duration-200 whitespace-pre-wrap ${
                            activeLine === index
                              ? "bg-yellow-400 text-slate-950 font-extrabold shadow-[0_0_12px_rgba(250,204,21,0.5)] transform scale-[1.02] origin-left border-l-4 border-slate-950"
                              : "text-slate-400 hover:bg-slate-900 border-l-4 border-transparent"
                          }`}
                        >
                          {line}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Real World Usage Scopes Card */}
              <div className="mt-2 bg-gradient-to-r from-slate-900 to-slate-800 p-6 rounded-xl border border-slate-800 shadow-lg">
                <div className="flex items-center gap-3 mb-3">
                   <span className="text-xl">🌍</span>
                   <h3 className="font-bold text-cyan-400 tracking-wide">Real World Implementation</h3>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed border-l-2 border-cyan-500 pl-4 py-1 bg-slate-950/40 rounded-r">
                  {selectedAlgorithm === "Bubble Sort" && "Mainly used for teaching and understanding fundamental array traversal and boundary swapping. Rarely used in production engines due to extreme inefficiency on large datasets."}
                  {selectedAlgorithm === "Selection Sort" && "Useful in deeply embedded hardware systems where memory write operations (swaps) are significantly more expensive computationally than sequential reads."}
                  {selectedAlgorithm === "Insertion Sort" && "Highly efficient and frequently utilized behind the scenes for very small datasets (usually n < 10) or arrays that are mathematically known to be nearly sorted already."}
                  {selectedAlgorithm === "Merge Sort" && "The standard backbone algorithm adopted globally for stable external sorting mechanisms (handling data too large for RAM) and working reliably with massive linked list structures."}
                  {selectedAlgorithm === "Quick Sort" && "One of the fastest, most cache-friendly practical algorithms ever designed. Its variations (like Dual-Pivot QuickSort) are utilized heavily in default standard engine libraries (e.g. Java, Python arrays)."}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Global Traversal Configuration Settings Section */}
        <div className="mt-12 bg-slate-900 p-6 rounded-xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between shadow-lg">
          <div>
            <div className="flex items-center gap-3 mb-1">
               <span className="w-2 h-6 bg-yellow-400 rounded-full"></span>
               <h3 className="text-xl font-bold text-white tracking-tight">Global Engine Settings</h3>
            </div>
            <p className="text-gray-400 text-sm mt-2 max-w-xl">Adjust the master clock tick rate for all visualizer frame steps and array traversing animations.</p>
          </div>
          
          <div className="flex items-center gap-6 mt-6 md:mt-0 bg-slate-950 p-4 rounded-xl border border-slate-700 shadow-inner">
             <div className="flex flex-col">
                <span className="text-xs text-gray-500 font-bold uppercase tracking-widest mb-1">Current State</span>
                <span className={`text-sm font-mono font-bold px-3 py-1 rounded bg-slate-800 ${status.includes("Traversing") || status.includes("Searching") ? "text-yellow-400 border border-yellow-500/30" : "text-green-400 border border-green-500/30"}`}>{status}</span>
             </div>
             
             <div className="w-px h-10 bg-slate-700"></div>

             <div className="flex flex-col">
                <label className="text-xs text-gray-500 font-bold uppercase tracking-widest mb-1">Execution Speed</label>
                <div className="relative">
                  <select
                    className="bg-slate-800 border border-slate-600 text-white font-bold text-sm px-4 py-1.5 rounded-lg focus:outline-none focus:border-cyan-500 appearance-none pr-8 cursor-pointer shadow"
                    value={speed}
                    onChange={(e) => setSpeed(Number(e.target.value))}
                    style={{ backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2338bdf8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 0.5rem center", backgroundSize: "1em" }}
                  >
                    <option value={1200}>🐢 Slow (1.2s)</option>
                    <option value={800}>🚶 Medium (0.8s)</option>
                    <option value={400}>⚡ Fast (0.4s)</option>
                    <option value={150}>🚀 Max (0.15s)</option>
                  </select>
                </div>
             </div>
          </div>
        </div>

        {/* --- UPGRADED: AI Mentor & Quiz UI Section --- */}
        <div className="mt-12 bg-gradient-to-b from-slate-900 to-slate-950 p-8 rounded-2xl border border-slate-800 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-600/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>
          
          <div className="flex flex-wrap justify-between items-center mb-6 relative z-10 gap-4">
            <div className="flex items-center gap-4">
              <div className="bg-cyan-500 p-2 rounded-lg shadow-[0_0_15px_rgba(6,182,212,0.4)]">
                  <svg className="w-6 h-6 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <div>
                  <h2 className="text-2xl font-bold text-white tracking-tight">AI Theory Mentor</h2>
                  <p className="text-cyan-400 text-sm font-medium mt-0.5">Test your knowledge or ask a question.</p>
              </div>
            </div>

            {/* Toggle Buttons */}
            <div className="flex bg-slate-950 p-1.5 rounded-lg border border-slate-700">
              <button 
                onClick={() => setQuizMode(false)}
                className={`px-6 py-2 rounded-md text-sm font-bold transition-all ${!quizMode ? "bg-cyan-600 text-white shadow-lg" : "text-gray-400 hover:text-white"}`}
              >
                💬 Ask Question
              </button>
              <button 
                onClick={() => { setQuizMode(true); if(quizData.length === 0) generateQuiz(); }}
                className={`px-6 py-2 rounded-md text-sm font-bold transition-all ${quizMode ? "bg-purple-600 text-white shadow-lg" : "text-gray-400 hover:text-white"}`}
              >
                🧠 Take Quiz
              </button>
            </div>
          </div>

          {/* MODE 1: Chat Mode */}
          {!quizMode ? (
            <div className="relative z-10 animate-fade-in">
              <div className="flex flex-col md:flex-row gap-4 mb-4">
                <input
                  type="text"
                  value={mentorQuestion}
                  onChange={(e) => setMentorQuestion(e.target.value)}
                  placeholder="Ask about BFS complexities, why Quick Sort is O(n²)..."
                  className="w-full p-4 rounded-xl bg-slate-950 border-2 border-slate-700 text-white focus:outline-none focus:border-cyan-500 font-medium transition-colors shadow-inner"
                />
                <button
                  onClick={askMentor}
                  className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 px-8 py-4 rounded-xl font-bold text-sm tracking-wide shadow-lg shadow-cyan-500/20 transition-all transform hover:scale-105 active:scale-95 disabled:opacity-50 whitespace-nowrap"
                  disabled={mentorLoading}
                >
                  {mentorLoading ? "Thinking..." : "Ask Mentor"}
                </button>
              </div>
              <div className={`p-6 rounded-xl min-h-[140px] font-sans text-sm whitespace-pre-line leading-relaxed border transition-all duration-500 ${mentorAnswer ? "bg-slate-800/80 border-cyan-700/50 text-slate-200" : "bg-slate-950/50 border-slate-800 text-gray-500 flex items-center justify-center italic"}`}>
                {mentorLoading ? "QUERYING KNOWLEDGE BASE..." : mentorAnswer || "The AI Mentor output will appear here."}
              </div>
            </div>
          ) : (
            
            /* MODE 2: Quiz Mode */
            <div className="relative z-10 animate-fade-in bg-slate-950/50 p-6 rounded-xl border border-slate-800 min-h-[250px]">
              {quizLoading ? (
                <div className="flex flex-col items-center justify-center h-48 text-purple-400 font-bold tracking-widest animate-pulse">
                  GENERATING {dsInfo[selectedDS].title.toUpperCase()} QUIZ...
                </div>
              ) : quizData.length > 0 && !quizFinished ? (
                <div>
                  <div className="flex justify-between items-end mb-4 border-b border-slate-800 pb-4">
                    <h3 className="text-xl font-bold text-white max-w-2xl">{currentQ + 1}. {quizData[currentQ].q}</h3>
                    <span className="text-purple-400 font-mono font-bold whitespace-nowrap">Score: {quizScore}/{quizData.length}</span>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4 mb-6">
                    {quizData[currentQ].options.map((opt, idx) => {
                      let btnStyle = "bg-slate-800 hover:bg-slate-700 border-slate-700 text-gray-200"; // Default
                      if (selectedAnswer !== null) {
                        if (idx === quizData[currentQ].answer) btnStyle = "bg-green-600 border-green-500 text-white font-bold shadow-[0_0_15px_rgba(74,222,128,0.4)]"; // Correct
                        else if (idx === selectedAnswer) btnStyle = "bg-red-600 border-red-500 text-white font-bold opacity-80"; // Wrong selection
                        else btnStyle = "bg-slate-900 border-slate-800 text-gray-600 opacity-50"; // Unselected
                      }
                      
                      return (
                        <button 
                          key={idx} 
                          onClick={() => handleAnswerSelect(idx)}
                          disabled={selectedAnswer !== null}
                          className={`p-4 rounded-xl border-2 text-left transition-all duration-300 ${btnStyle}`}
                        >
                          {String.fromCharCode(65 + idx)}. {opt}
                        </button>
                      );
                    })}
                  </div>

                  {selectedAnswer !== null && (
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-slate-900 p-4 rounded-xl border border-slate-800 animate-fade-in">
                      <p className="text-sm text-gray-300"><span className="font-bold text-cyan-400">Explanation:</span> {quizData[currentQ].explanation}</p>
                      <button onClick={handleNextQuestion} className="bg-purple-600 hover:bg-purple-500 px-8 py-3 rounded-lg font-bold shadow-lg whitespace-nowrap">
                        {currentQ < quizData.length - 1 ? "Next Question ➔" : "Finish Quiz"}
                      </button>
                    </div>
                  )}
                </div>
              ) : quizFinished ? (
                <div className="flex flex-col items-center justify-center h-48 text-center animate-fade-in">
                  <h3 className="text-3xl font-extrabold text-white mb-2">Quiz Complete!</h3>
                  <p className="text-lg text-gray-400 mb-6">You scored <span className="text-yellow-400 font-bold text-2xl">{quizScore}</span> out of {quizData.length}</p>
                  <button onClick={generateQuiz} className="bg-cyan-600 hover:bg-cyan-500 px-8 py-3 rounded-xl font-bold shadow-lg">Try Another Quiz</button>
                </div>
              ) : (
                <div className="flex items-center justify-center h-48">
                  <button onClick={generateQuiz} className="bg-purple-600 hover:bg-purple-500 px-8 py-4 rounded-xl font-bold text-lg shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-transform hover:scale-105">
                    Start {dsInfo[selectedDS].title} Quiz
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}