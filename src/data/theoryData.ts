export interface LessonHour {
  classNo: number;
  topic: string;
}

export interface ComplexityRow {
  algorithm: string;
  best: string;
  average: string;
  worst: string;
  space: string;
}

export interface SolvedQuestion {
  id: string;
  question: string;
  bl: string;
  tlo: string;
  solution: string;
}

export interface ChapterData {
  id: string;
  unit: 'Unit I' | 'Unit II' | 'Unit III';
  unitTitle: string;
  number: number;
  title: string;
  hours: number;
  cos: string[];
  tlos: string[];
  summary: string;
  schedule: LessonHour[];
  figureIds: string[];
  pseudocodeTitle: string;
  pseudocode: string;
  complexityTable: ComplexityRow[];
  solvedQuestions: SolvedQuestion[];
}

export interface SelfLearningTopic {
  id: string;
  title: string;
  chapterRef: string;
  hoursEst: string;
  overview: string;
  keyFormulaOrSteps: string;
  workedExample: string;
  complexityNote: string;
}

export const COURSE_METADATA = {
  code: '26ECSC203',
  title: 'Design and Analysis of Algorithms',
  semester: 'Semester III',
  year: '2026–2027',
  credits: 2,
  ltpso: '3-0-0-1-0',
  contactHours: 60,
  teachingHours: 45,
  twslHours: 15,
  isaMarks: 50,
  esaMarks: 50,
  authors: 'KMMR, Dr. Sujatha C, Vijayalakshmi Sajjanar, Pradeep Shet, Sahana Dodamani',
  checkedBy: 'Dr. Vijayalakshmi M',
  pdfPath: '/assets/aistudio/Course_Plan_-_Design_and_Analysis_of_Algorithms__26ECSC203__7f89a785.pdf',
  textbooks: [
    'Anany V. Levitin, Introduction to the Design and Analysis of Algorithms, Addison-Wesley Longman Publishing Co, 2017 (3rd Ed.).',
    'Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, Clifford Stein, Introduction to Algorithms, 4th Ed., MIT Press, 2022.',
  ],
  references: [
    'Hemant Jain, Problem Solving Using Data and Algorithms Using C, Taran Technologies Private Limited, 2016.',
    'Ellis Horowitz and Sartaj Sahni, Fundamentals of Computer Algorithms.',
  ],
};

export const COURSE_OUTCOMES = [
  {
    co: 'CO1',
    statement:
      'Analyze the time and space efficiency of recursive and non-recursive algorithms using mathematical analysis frameworks and asymptotic notations.',
    weightage: '25%',
    poMapping: 'PO1 (High)',
  },
  {
    co: 'CO2',
    statement:
      'Apply algorithm design techniques to solve fundamental computational, searching, sorting, and graph-related problems.',
    weightage: '25%',
    poMapping: 'PO1 (High), PO2 (Med), PO3 (Med)',
  },
  {
    co: 'CO3',
    statement:
      'Analyze solutions for computational problems using advanced data structures, dynamic programming strategies, and space-time tradeoffs.',
    weightage: '25%',
    poMapping: 'PO1 (High), PO2 (Med), PO3 (Med), PO11 (High)',
  },
  {
    co: 'CO4',
    statement:
      'Analyze lower bounds and theoretical limitations of algorithms to identify suitable techniques for computationally hard problems.',
    weightage: '25%',
    poMapping: 'PO2 (Med)',
  },
];

export const CHAPTERS_DATA: ChapterData[] = [
  {
    id: 'ch1',
    unit: 'Unit I',
    unitTitle: 'Foundations & Classic Design Paradigms',
    number: 1,
    title: 'Foundations & Analysis Framework',
    hours: 8,
    cos: ['CO1'],
    tlos: [
      'Understand the Design Philosophy and Intuitions (L2)',
      'Explain Space and Time Complexities (L2)',
      'Explain the Order of an Algorithm (L2)',
      'Analyze efficiency of non-recursive and recursive problems (L3)',
    ],
    summary:
      'Establishes the formal notion of an algorithm, the 6-stage Levitin design-and-analysis workflow, basic efficiency classes, asymptotic notations (O, Ω, Θ), and mathematical analysis via summations, backward substitution, recurrence trees, and the Master Theorem.',
    schedule: [
      { classNo: 1, topic: 'Design Philosophy and Intuitions' },
      { classNo: 2, topic: 'Space and Time Complexities' },
      { classNo: 3, topic: 'Order of an algorithm' },
      { classNo: 4, topic: 'Review of fundamental data structures, problem types' },
      { classNo: 5, topic: 'Asymptotic Notations (O, Ω, Θ), basic efficiency classes' },
      { classNo: 6, topic: 'Analysis Framework: space/time complexity, order of growth' },
      { classNo: 7, topic: 'Efficiency analysis of non-recursive problems' },
      { classNo: 8, topic: 'Efficiency analysis of recursive problems' },
    ],
    figureIds: ['levitin-1-2', 'levitin-2-1'],
    pseudocodeTitle: 'General Plan for Non-Recursive & Recursive Analysis (Levitin §2.3–2.4)',
    pseudocode: `ALGORITHM SumOfCubes(n)
// Input: A positive integer n
// Output: S(n) = 1³ + 2³ + ... + n³
if n = 1
    return 1
else
    return SumOfCubes(n - 1) + n * n * n

// Recurrence: M(n) = M(n - 1) + 2  for n > 1,  M(1) = 0
// Solution by backward substitution: M(n) = 2(n - 1) ∈ Θ(n)`,
    complexityTable: [
      { algorithm: 'Constant (1)', best: 'Θ(1)', average: 'Θ(1)', worst: 'Θ(1)', space: 'Θ(1)' },
      { algorithm: 'Binary Search', best: 'Θ(1)', average: 'Θ(log n)', worst: 'Θ(log n)', space: 'Θ(1) iter.' },
      { algorithm: 'Sequential Search', best: 'Θ(1)', average: 'Θ(n)', worst: 'Θ(n)', space: 'Θ(1)' },
      { algorithm: 'Towers of Hanoi', best: 'Θ(2ⁿ)', average: 'Θ(2ⁿ)', worst: 'Θ(2ⁿ)', space: 'Θ(n) stack' },
      { algorithm: 'Matrix Addition (n×n)', best: 'Θ(n²)', average: 'Θ(n²)', worst: 'Θ(n²)', space: 'Θ(n²)' },
    ],
    solvedQuestions: [
      {
        id: 'ch1-q2',
        question:
          'Consider S(n) = 1³ + 2³ + ... + n³ using recursive ALGORITHM S(n): if n=1 return 1 else return S(n-1) + n*n*n. Set up and solve the recurrence for the basic operation and compare with the non-recursive formula.',
        bl: 'L3',
        tlo: 'TLO4',
        solution:
          'Basic operation: multiplication (n * n * n takes 2 multiplications per recursive call).\nRecurrence: M(n) = M(n − 1) + 2 for n > 1, with base condition M(1) = 0.\nBackward substitution:\nM(n) = M(n−1) + 2 = M(n−2) + 4 = ... = M(1) + 2(n−1) = 2n − 2 ∈ Θ(n).\nComparison: A non-recursive closed-form algorithm using [n(n+1)/2]² computes the answer in Θ(1) time and Θ(1) space, whereas the recursive algorithm requires Θ(n) time and Θ(n) call-stack space.',
      },
      {
        id: 'ch1-q4',
        question:
          'An iterative algorithm has basic operation count ∑_{i=1}^n ∑_{j=1}^n (i · j). What is its order of growth?',
        bl: 'L3',
        tlo: 'TLO4',
        solution:
          '∑_{i=1}^n ∑_{j=1}^n i·j = (∑_{i=1}^n i) · (∑_{j=1}^n j) = [n(n+1)/2] · [n(n+1)/2] = n²(n+1)² / 4.\nExpanding gives (n⁴ + 2n³ + n²) / 4 ∈ Θ(n⁴).',
      },
      {
        id: 'ch1-q9',
        question:
          'Determine time complexity: int i=1, j, k=0; while(i <= n){ j = 2; while(j <= n){ k = k + n/2; j = j * 2; } i++; }',
        bl: 'L3',
        tlo: 'TLO4',
        solution:
          'Outer loop runs i = 1..n → exactly n iterations.\nInner loop doubles j starting from 2 until j > n (2, 4, 8, ..., 2^p ≤ n) → ⌊log₂ n⌋ iterations per outer pass.\nTotal basic operations = n · ⌊log₂ n⌋ ∈ Θ(n log n).',
      },
    ],
  },
  {
    id: 'ch2',
    unit: 'Unit I',
    unitTitle: 'Foundations & Classic Design Paradigms',
    number: 2,
    title: 'Classic Algorithmic Design Paradigms',
    hours: 10,
    cos: ['CO1', 'CO2'],
    tlos: [
      'Explain brute-force algorithmic design paradigm concepts (L2)',
      'Analyze sorting and searching algorithm efficiency (L3)',
      'Evaluate divide-and-conquer and decrease-and-conquer techniques (L4)',
    ],
    summary:
      'Covers Brute Force & Exhaustive Search (Selection Sort, Bubble Sort, String Matching), Divide-and-Conquer (Merge Sort, Quicksort, Karatsuba Large Integer Multiplication, Strassen’s Matrix Multiplication), and Decrease-and-Conquer graph algorithms (DFS, BFS, Topological Sorting).',
    schedule: [
      { classNo: 1, topic: 'Introduction to brute-force algorithmic design paradigm' },
      { classNo: 2, topic: 'Sequential search, selection & bubble sorting concepts' },
      { classNo: 3, topic: 'Brute-force string matching algorithm and complexity' },
      { classNo: 4, topic: 'Divide-and-conquer strategy and Merge Sort' },
      { classNo: 5, topic: 'Quick Sort performance and complexity analysis' },
      { classNo: 6, topic: 'Large integer and Strassen matrix multiplication' },
      { classNo: 7, topic: 'Graph terminology and representation (Matrix vs. List)' },
      { classNo: 8, topic: 'Depth-First and Breadth-First graph traversal algorithms' },
      { classNo: 9, topic: 'Topological sorting using decrease-and-conquer' },
      { classNo: 10, topic: 'Generating combinatorial objects and chapter review' },
    ],
    figureIds: ['levitin-5-2', 'levitin-5-3', 'levitin-3-10'],
    pseudocodeTitle: 'HoarePartition(A[l..r]) — Levitin §5.2',
    pseudocode: `ALGORITHM HoarePartition(A[l..r])
p ← A[l]; i ← l; j ← r + 1
repeat
    repeat i ← i + 1 until A[i] ≥ p
    repeat j ← j - 1 until A[j] ≤ p
    swap(A[i], A[j])
until i ≥ j
swap(A[i], A[j])   // undo last swap when i ≥ j
swap(A[l], A[j])   // place pivot at final split index
return j`,
    complexityTable: [
      { algorithm: 'Selection Sort', best: 'Θ(n²)', average: 'Θ(n²)', worst: 'Θ(n²)', space: 'Θ(1)' },
      { algorithm: 'Bubble Sort (with flag)', best: 'Θ(n)', average: 'Θ(n²)', worst: 'Θ(n²)', space: 'Θ(1)' },
      { algorithm: 'Brute-Force String Match', best: 'Θ(n)', average: 'Θ(n+m)', worst: 'Θ(nm)', space: 'Θ(1)' },
      { algorithm: 'Merge Sort', best: 'Θ(n log n)', average: 'Θ(n log n)', worst: 'Θ(n log n)', space: 'Θ(n)' },
      { algorithm: 'Quicksort', best: 'Θ(n log n)', average: 'Θ(n log n)', worst: 'Θ(n²)', space: 'Θ(log n) avg' },
      { algorithm: 'DFS / BFS (Adj. List)', best: 'Θ(|V|+|E|)', average: 'Θ(|V|+|E|)', worst: 'Θ(|V|+|E|)', space: 'Θ(|V|)' },
    ],
    solvedQuestions: [
      {
        id: 'ch2-q3',
        question:
          'Given the array [42, 18, 35, 10, 27, 15], perform Selection Sort and Bubble Sort. Show every pass and compare comparisons & swaps.',
        bl: 'L3',
        tlo: 'TLO2',
        solution:
          'Selection Sort (always n(n−1)/2 = 15 comparisons, at most n−1 = 5 swaps):\n• Pass 1 (min=10): [10, 18, 35, 42, 27, 15] (1 swap)\n• Pass 2 (min=15): [10, 15, 35, 42, 27, 18] (1 swap)\n• Pass 3 (min=18): [10, 15, 18, 42, 27, 35] (1 swap)\n• Pass 4 (min=27): [10, 15, 18, 27, 42, 35] (1 swap)\n• Pass 5 (min=35): [10, 15, 18, 27, 35, 42] (1 swap)\nTotal: 15 comparisons, 5 swaps.\n\nBubble Sort (15 comparisons across 5 passes):\n• Pass 1: [18, 35, 10, 27, 15, 42] (4 swaps)\n• Pass 2: [18, 10, 27, 15, 35, 42] (3 swaps)\n• Pass 3: [10, 18, 15, 27, 35, 42] (2 swaps)\n• Pass 4: [10, 15, 18, 27, 35, 42] (1 swap)\n• Pass 5: [10, 15, 18, 27, 35, 42] (0 swaps → early exit if flagged)\nTotal: 10 swaps (higher write cost than Selection Sort).',
      },
      {
        id: 'ch2-q4',
        question:
          'Apply Brute Force String Matching to search "DATA" in "BIGDATAANALYSISDATA". Determine total character comparisons.',
        bl: 'L3',
        tlo: 'TLO2',
        solution:
          'Text length n = 19, Pattern length m = 4. Alignments i = 0..15:\n• i=0 (B≠D): 1 cmp\n• i=1 (I≠D): 1 cmp\n• i=2 (G≠D): 1 cmp\n• i=3 ("DATA"=="DATA"): 4 cmps → MATCH at index 3\n• i=4..14: first char mismatch except i=4(A),...,i=14(A): 1 cmp each (11 cmps)\n• i=15 ("DATA"=="DATA"): 4 cmps → MATCH at index 15\nTotal comparisons = 1+1+1+4 + 11 + 4 = 22 comparisons.',
      },
      {
        id: 'ch2-q8',
        question:
          'A navigation system represents cities and sparse roads. Recommend Adjacency Matrix vs. Adjacency List with complexity justification.',
        bl: 'L4',
        tlo: 'TLO3',
        solution:
          'Adjacency List is optimal for sparse road networks (|E| ≪ |V|²):\n• Space complexity: Θ(|V| + |E|) vs. Θ(|V|²) for a matrix.\n• Neighbor enumeration: Θ(deg(v)) vs. Θ(|V|) scanning an entire matrix row.\nSince road intersections typically have bounded degree (deg(v) ≤ 6), neighbor retrieval is effectively O(1).',
      },
    ],
  },
  {
    id: 'ch3',
    unit: 'Unit II',
    unitTitle: 'Advanced Structures & Graph Algorithms',
    number: 3,
    title: 'Advanced Structured Data Management',
    hours: 8,
    cos: ['CO3'],
    tlos: [
      'Analyze tree structures and BST search operations (L3)',
      'Analyze balanced search tree operations: AVL & Red-Black Trees (L3/L4)',
      'Explain hierarchical structures: Tries, Heaps & Heap Sort (L3)',
      'Analyze range query structures: Sparse Tables, Segment Trees, Fenwick Trees, Skip Lists (L4)',
    ],
    summary:
      'Explores balanced search trees (AVL Trees with LL/RR/LR/RL rotations, Red-Black Trees, 2-3 Trees), Tries for prefix matching, Binary Heaps and Heap Sort, and modern range-query structures (Sparse Tables, Segment Trees, Fenwick/BIT Trees, Skip Lists).',
    schedule: [
      { classNo: 1, topic: 'Tree Basics and Binary Search Trees' },
      { classNo: 2, topic: 'Binary Search Tree Operations and Analysis' },
      { classNo: 3, topic: 'AVL Trees: Construction and Rotations' },
      { classNo: 4, topic: 'Red-Black Trees: Properties and Operations' },
      { classNo: 5, topic: 'Tries, Heaps and Heap Sort' },
      { classNo: 6, topic: 'Sparse Tables and Segment Trees' },
      { classNo: 7, topic: 'Fenwick Trees and Skip Lists' },
      { classNo: 8, topic: 'Comparative Analysis and Applications' },
    ],
    figureIds: ['levitin-6-1', 'levitin-6-10'],
    pseudocodeTitle: 'HeapBottomUp(H[1..n]) & HeapSort — Levitin §6.4',
    pseudocode: `ALGORITHM HeapBottomUp(H[1..n])
for i ← ⌊n/2⌋ downto 1 do
    k ← i; v ← H[k]; heap ← false
    while not heap and 2 * k ≤ n do
        j ← 2 * k
        if j < n then
            if H[j] < H[j + 1] then j ← j + 1
        if v ≥ H[j] then heap ← true
        else H[k] ← H[j]; k ← j
    H[k] ← v`,
    complexityTable: [
      { algorithm: 'BST (Unbalanced)', best: 'Θ(log n)', average: 'Θ(log n)', worst: 'Θ(n)', space: 'Θ(n)' },
      { algorithm: 'AVL / Red-Black Tree', best: 'Θ(log n)', average: 'Θ(log n)', worst: 'Θ(log n)', space: 'Θ(n)' },
      { algorithm: 'Trie (prefix length L)', best: 'Θ(L)', average: 'Θ(L)', worst: 'Θ(L)', space: 'Θ(N · |Σ|)' },
      { algorithm: 'Heap Sort', best: 'Θ(n log n)', average: 'Θ(n log n)', worst: 'Θ(n log n)', space: 'Θ(1) in-place' },
      { algorithm: 'Segment Tree (Query/Upd)', best: 'Θ(log n)', average: 'Θ(log n)', worst: 'Θ(log n)', space: 'Θ(n)' },
      { algorithm: 'Fenwick Tree (BIT)', best: 'Θ(log n)', average: 'Θ(log n)', worst: 'Θ(log n)', space: 'Θ(n)' },
    ],
    solvedQuestions: [
      {
        id: 'ch3-q3',
        question:
          'Construct an AVL Tree by inserting keys 30, 20, 10, 40, 50, 25. Indicate rotations performed and their purpose.',
        bl: 'L3',
        tlo: 'TLO2',
        solution:
          '1. Insert 30 → root.\n2. Insert 20 → left of 30 (BF(30)=+1).\n3. Insert 10 → left of 20 → BF(30)=+2, BF(20)=+1 (LL imbalance) ⇒ Single R-Rotation at 30. New root = 20 (left: 10, right: 30).\n4. Insert 40 → right of 30.\n5. Insert 50 → right of 40 → BF(30)=−2, BF(40)=−1 (RR imbalance) ⇒ Single L-Rotation at 30. Subtree becomes 40 (left: 30, right: 50).\n6. Insert 25 → left of 30 → BF(20)=−1, BF(40)=+1, BF(30)=+1. Tree remains completely balanced.',
      },
      {
        id: 'ch3-q6',
        question:
          'Construct a Max Heap for elements [25, 18, 40, 10, 12, 35, 30] and perform Heap Sort.',
        bl: 'L3',
        tlo: 'TLO3',
        solution:
          'Bottom-up heapification (n = 7, start k = 3 down to 1):\n• k=3 (val 40): children 35, 30 → already ≥ both.\n• k=2 (val 18): children 10, 12 → already ≥ both.\n• k=1 (val 25): max child is 40 → swap(25, 40), then 25 < max(35, 30) → swap(25, 35).\nMax Heap: [40, 18, 35, 10, 12, 25, 30].\nHeap Sort extracts root 40, swaps with last element, and sifts down repeatedly:\nSorted output: [10, 12, 18, 25, 30, 35, 40] in Θ(n log n) time and Θ(1) extra space.',
      },
      {
        id: 'ch3-q9',
        question:
          'A stock market app receives real-time price updates and range sum queries. Choose between Segment Tree and Fenwick Tree.',
        bl: 'L4',
        tlo: 'TLO4',
        solution:
          'Fenwick Tree (Binary Indexed Tree) is preferred for point updates + range sum queries because both update and prefix-sum query run in Θ(log n) time using only an n-element array (half the memory of a 4n Segment Tree) and tighter bitwise indexing (i += i & -i). Choose Segment Tree only if range-min/max or lazy range updates are required.',
      },
    ],
  },
  {
    id: 'ch4',
    unit: 'Unit II',
    unitTitle: 'Advanced Structures & Graph Algorithms',
    number: 4,
    title: 'Computing Principles & Graph Algorithms',
    hours: 10,
    cos: ['CO3'],
    tlos: [
      'Apply hashing, prefix/suffix arrays, and disjoint-set operations (L3)',
      'Apply Kruskal’s and Prim’s algorithms for Minimum Spanning Trees (L3)',
      'Apply Dijkstra’s and Bellman-Ford for shortest paths under positive/negative weights (L3)',
      'Apply Floyd’s and Warshall’s algorithms for all-pairs paths and transitive closure (L3)',
    ],
    summary:
      'Focuses on foundational computing tools (Edge Relaxation, Union-Find with Path Compression & Union by Rank, Open-Addressing Hashing), Greedy Graph algorithms (Prim’s, Kruskal’s, Dijkstra’s), and Dynamic Programming graph optimizations (Bellman-Ford, Floyd’s, Warshall’s).',
    schedule: [
      { classNo: 1, topic: 'Computing Tools: Edge Relaxation' },
      { classNo: 2, topic: 'Disjoint Sets (Union-Find with path compression & union by rank)' },
      { classNo: 3, topic: 'Hashing (Open Addressing & Collision Resolution)' },
      { classNo: 4, topic: 'Hashing continued & Prefix/Suffix Arrays' },
      { classNo: 5, topic: "Greedy Technique: Kruskal's MST" },
      { classNo: 6, topic: "Greedy Technique: Prim's MST" },
      { classNo: 7, topic: "Dijkstra's Single-Source Shortest Path" },
      { classNo: 8, topic: 'Graph Optimizations: Bellman-Ford' },
      { classNo: 9, topic: "Floyd's All-Pairs Shortest Paths" },
      { classNo: 10, topic: "Warshall's Transitive Closure" },
    ],
    figureIds: ['levitin-8-11', 'levitin-9-10'],
    pseudocodeTitle: 'Dijkstra(G, s) — Levitin §9.3',
    pseudocode: `ALGORITHM Dijkstra(G, s)
for every vertex v in V do
    d[v] ← ∞; prev[v] ← null
    Insert(Q, v, d[v])
d[s] ← 0; Decrease(Q, s, 0); V_T ← ∅
for i ← 0 to |V| - 1 do
    u* ← DeleteMin(Q)
    V_T ← V_T ∪ {u*}
    for every vertex u in V - V_T adjacent to u* do
        if d[u*] + w(u*, u) < d[u] then
            d[u] ← d[u*] + w(u*, u)
            prev[u] ← u*
            Decrease(Q, u, d[u])`,
    complexityTable: [
      { algorithm: "Prim's MST (Min-Heap)", best: 'Θ(|E| log |V|)', average: 'Θ(|E| log |V|)', worst: 'Θ(|E| log |V|)', space: 'Θ(|V|)' },
      { algorithm: "Kruskal's MST (Union-Find)", best: 'Θ(|E| log |E|)', average: 'Θ(|E| log |E|)', worst: 'Θ(|E| log |E|)', space: 'Θ(|V|+|E|)' },
      { algorithm: "Dijkstra's (Min-Heap)", best: 'Θ(|E| log |V|)', average: 'Θ(|E| log |V|)', worst: 'Θ(|E| log |V|)', space: 'Θ(|V|)' },
      { algorithm: 'Bellman-Ford', best: 'Θ(|V||E|)', average: 'Θ(|V||E|)', worst: 'Θ(|V||E|)', space: 'Θ(|V|)' },
      { algorithm: "Floyd's / Warshall's", best: 'Θ(|V|³)', average: 'Θ(|V|³)', worst: 'Θ(|V|³)', space: 'Θ(|V|²)' },
    ],
    solvedQuestions: [
      {
        id: 'ch4-q2',
        question:
          'Set {0,1,2,3,4,5,6} performs Union(0,1), Union(1,2), Union(2,3), Union(4,5), Union(5,6), Union(3,6) without path compression (attaching second root to first). What is the final parent of 3?',
        bl: 'L3',
        tlo: 'TLO1',
        solution:
          'Assuming simple Union(a,b) attaches root(b) under root(a) or vice versa by union-by-rank:\n• Union(0,1) → {0,1} (root 0); Union(1,2) → root 0; Union(2,3) → root 0 (parent[3]=0 or 2 depending on path).\n• Wait: in quick-union without compression where parent[find(b)] = find(a):\n  parent[1]=0, parent[2]=0, parent[3]=0; parent[5]=4, parent[6]=4.\n  Union(3,6): find(3)=0, find(6)=4 → parent[4]=0, so element 3 retains parent 0 (Option A).',
      },
      {
        id: 'ch4-q5',
        question:
          'Insert keys 12, 18, 13, 2, 3, 23, 5, 15 into an empty hash table of size 10 using h(k) = k mod 10 and linear probing.',
        bl: 'L2',
        tlo: 'TLO2',
        solution:
          '• 12 → idx 2\n• 18 → idx 8\n• 13 → idx 3\n• 2  → idx 2 (occupied) → idx 3 (occ) → idx 4\n• 3  → idx 3,4 (occ) → idx 5\n• 23 → idx 3,4,5 (occ) → idx 6\n• 5  → idx 5,6 (occ) → idx 7\n• 15 → idx 5,6,7,8 (occ) → idx 9\nResulting Table [0..9]: [ –, –, 12, 13, 2, 3, 23, 5, 18, 15 ].',
      },
      {
        id: 'ch4-q10',
        question:
          "Compare Dijkstra's and Bellman-Ford algorithms with respect to negative edge weights, relaxation, negative-cycle detection, and complexity.",
        bl: 'L4',
        tlo: 'TLO3',
        solution:
          "• Approach: Dijkstra is Greedy (finalizes min-distance fringe vertex once); Bellman-Ford is DP (relaxes all |E| edges |V|−1 times).\n• Negative Weights: Dijkstra fails when negative weights exist because a finalized vertex's distance may later decrease. Bellman-Ford handles negative edge weights accurately.\n• Cycle Detection: Performing one extra |V|-th pass in Bellman-Ford detects negative-weight cycles if any distance still improves.\n• Complexity: Dijkstra O(|E| log |V|) vs. Bellman-Ford O(|V|·|E|).",
      },
    ],
  },
  {
    id: 'ch5',
    unit: 'Unit III',
    unitTitle: 'Dynamic Programming & Intractability',
    number: 5,
    title: 'Dynamic Programming & Space-Time Tradeoffs',
    hours: 5,
    cos: ['CO3'],
    tlos: [
      'Explain dynamic programming principles: optimal substructure & overlapping subproblems (L2)',
      'Analyze optimization problems using DP: 0/1 Knapsack, Binomial Coefficient, LCS, MCM (L3/L4)',
      'Evaluate string matching space-time tradeoffs: Horspool, KMP & Boyer-Moore (L4)',
    ],
    summary:
      'Covers bottom-up and top-down (memoization) Dynamic Programming across Binomial Coefficients, 0/1 Knapsack, Longest Common Subsequence (LCS), and Matrix Chain Multiplication, alongside Space-Time Tradeoffs in string matching (Horspool, KMP, Boyer-Moore).',
    schedule: [
      { classNo: 1, topic: 'Dynamic programming principles & Binomial Coefficient' },
      { classNo: 2, topic: 'Zero-one Knapsack problem using Dynamic Programming' },
      { classNo: 3, topic: 'Longest Common Subsequence & Matrix Chain Multiplication' },
      { classNo: 4, topic: 'Space-time tradeoffs & Horspool string matching' },
      { classNo: 5, topic: 'KMP algorithm & comparative performance analysis' },
    ],
    figureIds: ['levitin-7-1'],
    pseudocodeTitle: 'HorspoolMatching(P[0..m-1], T[0..n-1]) — Levitin §7.2',
    pseudocode: `ALGORITHM HorspoolMatching(P[0..m-1], T[0..n-1])
ShiftTable(P[0..m-1])  // precomputes Table[c] for alphabet Σ
i ← m - 1
while i ≤ n - 1 do
    k ← 0
    while k ≤ m - 1 and P[m - 1 - k] = T[i - k] do
        k ← k + 1
    if k = m
        return i - m + 1
    else
        i ← i + Table[T[i]]
return -1`,
    complexityTable: [
      { algorithm: 'Binomial Coefficient C(n,k)', best: 'Θ(nk)', average: 'Θ(nk)', worst: 'Θ(nk)', space: 'Θ(nk) / Θ(k)' },
      { algorithm: '0/1 Knapsack DP', best: 'Θ(nW)', average: 'Θ(nW)', worst: 'Θ(nW)', space: 'Θ(nW) / Θ(W)' },
      { algorithm: 'Longest Common Subseq.', best: 'Θ(mn)', average: 'Θ(mn)', worst: 'Θ(mn)', space: 'Θ(mn)' },
      { algorithm: 'Matrix Chain Mult.', best: 'Θ(n³)', average: 'Θ(n³)', worst: 'Θ(n³)', space: 'Θ(n²)' },
      { algorithm: "Horspool's String Match", best: 'Θ(n/m)', average: 'Θ(n)', worst: 'Θ(nm)', space: 'Θ(|Σ|)' },
      { algorithm: 'KMP String Matching', best: 'Θ(n)', average: 'Θ(n+m)', worst: 'Θ(n+m)', space: 'Θ(m)' },
    ],
    solvedQuestions: [
      {
        id: 'ch5-q2',
        question:
          'Solve 0/1 Knapsack for weights (2, 3, 4, 5), profits (3, 4, 5, 8), and capacity W = 5 using DP. Identify selected items.',
        bl: 'L3',
        tlo: 'TLO2',
        solution:
          'DP recurrence F[i][w] = max(F[i−1][w], v_i + F[i−1][w − w_i]) if w_i ≤ w else F[i−1][w]:\n• Row 0 (no items): [0, 0, 0, 0, 0, 0]\n• Row 1 (w=2, v=3): [0, 0, 3, 3, 3, 3]\n• Row 2 (w=3, v=4): [0, 0, 3, 4, 4, 7]\n• Row 3 (w=4, v=5): [0, 0, 3, 4, 5, 7]\n• Row 4 (w=5, v=8): [0, 0, 3, 4, 5, 8]\nMaximum Profit = 8 (Item 4 alone, weight = 5) — outperforming Items 1 & 2 (profit 3+4=7).',
      },
      {
        id: 'ch5-q3',
        question:
          'Compute the Longest Common Subsequence (LCS) for X = "ABCBDAB" and Y = "BDCABA". Construct the DP table and find LCS length.',
        bl: 'L3',
        tlo: 'TLO2',
        solution:
          'Length of X = 7, Length of Y = 6. Using L[i][j]:\nIf X[i]==Y[j] → 1 + L[i−1][j−1], else max(L[i−1][j], L[i][j−1]).\nFinal entry L[7][6] = 4.\nValid LCS sequences of length 4: "BCBA", "BDAB", or "BCAB".',
      },
      {
        id: 'ch5-q6',
        question:
          'A plagiarism detection system searches thousands of documents for repeated patterns. Recommend Horspool vs. KMP.',
        bl: 'L4',
        tlo: 'TLO3',
        solution:
          'Horspool’s algorithm is preferred for natural-language text documents because the English alphabet is reasonably large (|Σ| ≥ 26), enabling large average-case skips (Θ(n/m) sublinear inspections in practice) with minimal preprocessing. KMP guarantees Θ(n+m) worst-case time (better for small alphabets like DNA {A,C,G,T} or adversarial inputs).',
      },
    ],
  },
  {
    id: 'ch6',
    unit: 'Unit III',
    unitTitle: 'Dynamic Programming & Intractability',
    number: 6,
    title: 'Limitations of Algorithm Power, Backtracking & Intractability',
    hours: 4,
    cos: ['CO2', 'CO3', 'CO4'],
    tlos: [
      'Analyze lower-bound arguments and decision trees (L4)',
      'Differentiate P, NP, NP-Hard, and NP-Complete complexity classes (L4)',
      'Apply backtracking and branch-and-bound to combinatorial optimization (L3)',
      'Evaluate approximation algorithms for NP-hard problems (L4)',
    ],
    summary:
      'Investigates theoretical limits of computation via information-theoretic decision trees (Ω(n log n) sorting bound), complexity classes (P, NP, NP-Complete, NP-Hard), and practical strategies for intractable problems: Backtracking (N-Queens, Subset Sum), Branch-and-Bound (0/1 Knapsack, TSP), and Approximation Algorithms.',
    schedule: [
      { classNo: 1, topic: 'Lower Bound Theory, Adversary Arguments & Decision Trees' },
      { classNo: 2, topic: 'Complexity Classes: P, NP, NP-Hard, NP-Complete' },
      { classNo: 3, topic: 'Backtracking (with Pruning): N-Queens & Subset Sum' },
      { classNo: 4, topic: 'Branch-and-Bound (0/1 Knapsack, TSP) & Approximation Algorithms' },
    ],
    figureIds: ['levitin-11-1', 'levitin-12-2'],
    pseudocodeTitle: 'Backtrack(X[1..i]) — Levitin §12.1',
    pseudocode: `ALGORITHM Backtrack(X[1..i])
// Input: X[1..i] specifies first i promising components of a solution
if X[1..i] is a solution
    write X[1..i]
else
    for each element x ∈ S_{i+1} consistent with X[1..i] and constraints do
        X[i + 1] ← x
        Backtrack(X[1..i + 1])`,
    complexityTable: [
      { algorithm: 'Comparison Sorting Lower Bound', best: 'Ω(n)', average: 'Ω(n log n)', worst: 'Ω(n log n)', space: '—' },
      { algorithm: 'Comparison Search Lower Bound', best: 'Ω(1)', average: 'Ω(log n)', worst: 'Ω(log n)', space: '—' },
      { algorithm: 'N-Queens (Backtracking)', best: 'O(n!)', average: 'O(n!)', worst: 'O(n!)', space: 'Θ(n)' },
      { algorithm: 'TSP (Branch & Bound)', best: 'Poly pruned', average: 'Exponential', worst: 'O(n!)', space: 'Exponential' },
      { algorithm: '2-Approx Metric TSP', best: 'Θ(n²)', average: 'Θ(n²)', worst: 'Θ(n²)', space: 'Θ(n²)' },
    ],
    solvedQuestions: [
      {
        id: 'ch6-q3',
        question:
          'Construct a decision tree for sorting three elements and determine its minimum height.',
        bl: 'L3',
        tlo: 'TLO1',
        solution:
          'Three distinct elements (a, b, c) have 3! = 6 possible sorted permutations, so any valid binary decision tree must have at least 6 leaves.\nBy Levitin Theorem 11.1, minimum height h ≥ ⌈log₂(6)⌉ = 3.\nTherefore, at least 3 comparisons are required in the worst case (see Levitin Fig. 11.1).',
      },
      {
        id: 'ch6-q5',
        question:
          'Distinguish clearly between P, NP, NP-Complete, and NP-Hard complexity classes.',
        bl: 'L2',
        tlo: 'TLO3',
        solution:
          '• P: Decision problems solvable in deterministic polynomial time O(n^k) (e.g., Sorting, MST, Shortest Path).\n• NP: Decision problems whose "yes" certificates can be verified in deterministic polynomial time (P ⊆ NP).\n• NP-Hard: Problems at least as hard as every problem in NP (every problem in NP polynomial-reduces to it); need not belong to NP.\n• NP-Complete: Problems that are both in NP and NP-Hard (e.g., SAT, 3-SAT, Clique, Hamiltonian Cycle).',
      },
      {
        id: 'ch6-q10',
        question:
          'Solve the 4-Queens problem using Backtracking and state the valid configurations.',
        bl: 'L3',
        tlo: 'TLO2',
        solution:
          'Constraint: No two queens share a row, column, or diagonal (|col[i] − col[j]| ≠ |i − j|).\nStarting with x₁=1 prunes out after x₂=3 (row 3 has no safe square) and x₂=4 (row 4 fails).\nBacktracking to x₁=2 finds the first valid solution: ⟨2, 4, 1, 3⟩.\nBy symmetry, the second solution is ⟨3, 1, 4, 2⟩.',
      },
    ],
  },
];

export const SELF_LEARNING_TOPICS: SelfLearningTopic[] = [
  {
    id: 'sl-master',
    title: '01. Master Theorem for Divide-and-Conquer Recurrences',
    chapterRef: 'Chapter 1 · CO1 · L4',
    hoursEst: '2.5 hrs',
    overview:
      'Provides an immediate asymptotic solution for recurrences of the form T(n) = aT(n/b) + f(n), where a ≥ 1, b > 1, and f(n) ∈ Θ(n^d).',
    keyFormulaOrSteps:
      'Compare a vs. b^d:\n• Case 1 (a < b^d): T(n) ∈ Θ(n^d) — root work dominates.\n• Case 2 (a = b^d): T(n) ∈ Θ(n^d log n) — all tree levels contribute equally.\n• Case 3 (a > b^d): T(n) ∈ Θ(n^(log_b a)) — leaf subproblems dominate.',
    workedExample:
      'Merge Sort: T(n) = 2T(n/2) + n → a=2, b=2, d=1. Since 2 = 2^1 (Case 2), T(n) ∈ Θ(n log n).\nKaratsuba Multiplication: T(n) = 3T(n/2) + n → a=3 > 2^1 (Case 3), T(n) ∈ Θ(n^(log₂ 3)) ≈ Θ(n^1.585).',
    complexityNote: 'Eliminates repeated backward substitution for balanced divide-and-conquer recurrences.',
  },
  {
    id: 'sl-strassen',
    title: "02. Strassen's Matrix Multiplication",
    chapterRef: 'Chapter 2 · CO1/CO2 · L4',
    hoursEst: '2.0 hrs',
    overview:
      'Reduces 2×2 block matrix multiplication from 8 recursive sub-matrix multiplications to 7 multiplications and 18 additions/subtractions.',
    keyFormulaOrSteps:
      'M₁ = (A₁₁ + A₂₂)(B₁₁ + B₂₂)\nM₂ = (A₂₁ + A₂₂)B₁₁;  M₃ = A₁₁(B₁₂ − B₂₂);  M₄ = A₂₂(B₂₁ − B₁₁)\nM₅ = (A₁₁ + A₁₂)B₂₂;  M₆ = (A₂₁ − A₁₁)(B₁₁ + B₁₂);  M₇ = (A₁₂ − A₂₂)(B₂₁ + B₂₂)',
    workedExample:
      'Recurrence: M(n) = 7M(n/2) + 18(n/2)².\nBy Master Theorem (a=7 > 2²=4, Case 3): M(n) ∈ Θ(n^(log₂ 7)) ≈ Θ(n^2.807), strictly beating conventional Θ(n³).',
    complexityNote: 'Practical crossover over standard triple-loop multiplication occurs around n ≥ 64–128 due to constant overhead.',
  },
  {
    id: 'sl-combinatorial',
    title: '03. Generating Combinatorial Objects',
    chapterRef: 'Chapter 2 · CO2 · L3',
    hoursEst: '2.0 hrs',
    overview:
      'Systematic Decrease-by-One algorithms for enumerating all n! permutations (Johnson-Trotter) and all 2^n subsets (Binary Reflected Gray Code).',
    keyFormulaOrSteps:
      'Johnson-Trotter:\n1. Assign each element 1..n a mobile direction (initially ←).\n2. Swap the largest mobile integer k with its adjacent target.\n3. Reverse directions of all elements > k.',
    workedExample:
      'For n = 3: ←1 ←2 ←3 → ←1 ←3 ←2 → ←3 ←1 ←2 → →3 ←2 ←1 → ←2 →3 ←1 → ←2 ←1 →3 (all 6 permutations via minimal adjacent transpositions).',
    complexityNote: 'Generating all permutations takes Ω(n!); Gray Code generates 2^n subsets changing exactly 1 bit per step.',
  },
  {
    id: 'sl-toposort',
    title: '04. Topological Sorting (DFS & Kahn’s Source Removal)',
    chapterRef: 'Chapter 2 · CO2 · L3',
    hoursEst: '2.0 hrs',
    overview:
      'Orders vertices of a Directed Acyclic Graph (DAG) linearly so every directed edge u → v places u before v.',
    keyFormulaOrSteps:
      'Method 1 (DFS-based): Perform DFS; record vertices in the order they finish (pop off the recursion stack), then reverse that sequence.\nMethod 2 (Source Removal): Repeatedly pick a vertex with in-degree 0, output it, and delete its outgoing edges.',
    workedExample:
      'Course Prerequisites: C1 → C3, C2 → C3, C3 → C4. DFS finish stack (reverse): [C2, C1, C3, C4]. If a back edge exists (cycle), no topological ordering exists.',
    complexityNote: 'Both methods run in Θ(|V| + |E|) time using an adjacency list.',
  },
  {
    id: 'sl-skiplist',
    title: '05. Skip Lists (Probabilistic Balanced Search)',
    chapterRef: 'Chapter 3 · CO3 · L4',
    hoursEst: '2.0 hrs',
    overview:
      'A multi-level linked list hierarchy invented by William Pugh as a randomized alternative to AVL and Red-Black trees without complex rotations.',
    keyFormulaOrSteps:
      'Level 0 holds all sorted keys. Each inserted node is promoted to Level i+1 with coin-flip probability p = 1/2. Search begins at the highest express lane and drops down whenever the next key exceeds the target.',
    workedExample:
      'Searching for 42 across 10⁶ keys traverses ~log₂(10⁶) ≈ 20 express-lane hops instead of 10⁶ sequential links.',
    complexityNote: 'Expected O(log n) search, insert, and delete; expected O(n) total pointer space.',
  },
  {
    id: 'sl-boyermoore',
    title: '06. Boyer–Moore Pattern Matching',
    chapterRef: 'Chapter 5 · CO3 · L4',
    hoursEst: '2.0 hrs',
    overview:
      'Improves upon Horspool by combining two shift tables—the Bad-Symbol shift t₁(c) and the Good-Suffix shift t₂(k)—and taking max(d₁, d₂).',
    keyFormulaOrSteps:
      '• Bad-Symbol Shift: d₁ = max(t₁(c) − k, 1) where k is the count of already matched suffix characters.\n• Good-Suffix Shift: d₂ = t₂(k) aligns the matched k-character suffix with its prior occurrence or matching prefix.',
    workedExample:
      'Searching "BAOBAB" in "BESS_KNEW_ABOUT_BAOBABS" jumps 4–6 characters per mismatch, skipping large blocks of text.',
    complexityNote: 'Sublinear Θ(n/m) typical performance on natural text; worst-case O(nm) (or O(n+m) with Galil rule).',
  },
  {
    id: 'sl-tsp-bnb',
    title: '07. Traveling Salesperson Problem via Branch-and-Bound',
    chapterRef: 'Chapter 6 · CO3/CO4 · L4',
    hoursEst: '2.5 hrs',
    overview:
      'Finds the minimum-cost Hamiltonian tour by maintaining a best-so-far upper bound and pruning state-space nodes whose lower bound lb exceeds it.',
    keyFormulaOrSteps:
      'Levitin Lower Bound Formula:\nlb = ⌈(1/2) · ∑_{v ∈ V} (sum of 2 smallest edges incident to v)⌉\nFix forced edges on a branch, compute updated lb, and prune any node with lb ≥ best_tour_cost.',
    workedExample:
      'For a 5-city symmetric graph starting at vertex a with lexicographic constraint b before c, initial lb = 14 prunes half the state tree immediately once tour a–b–d–e–c–a of cost 16 is found.',
    complexityNote: 'Exact optimal solver for small-to-medium TSP instances; significantly faster than brute-force (n−1)!/2.',
  },
];

export const SELF_LEARNING_RUBRIC = [
  {
    param: 'Conceptual Understanding & Algorithmic Interpretation',
    excellent: 'Comprehensive understanding; clearly explains concepts, execution steps, underlying principles, and suitable examples.',
    good: 'Good understanding and explains execution with minor gaps.',
    satisfactory: 'Basic understanding of major concepts; execution trace incomplete.',
    needsImprovement: 'Very limited understanding; execution unclear.',
    bl: 'L3',
    co: 'CO2',
    pi: '11.1.2',
  },
  {
    param: 'Analysis, Complexity & Comparison / Application',
    excellent: 'Accurately determines time & space complexity, compares alternatives, and relates algorithm to a real problem.',
    good: 'Correctly analyzes execution & complexity with meaningful comparison and minor errors.',
    satisfactory: 'Basic complexity analysis lacking depth or containing minor errors.',
    needsImprovement: 'Unable to analyze complexity or compare approaches.',
    bl: 'L4',
    co: 'CO1',
    pi: '11.1.2',
  },
];
