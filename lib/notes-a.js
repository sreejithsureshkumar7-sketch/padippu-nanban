'use strict';
module.exports = [
{
  slug: 'c-programming',
  name: 'C Programming',
  icon: 'code',
  color: '#2563eb',
  description: 'Core C language for first-year exams: variables, control flow, functions, pointers and arrays with runnable examples.',
  topics: [
    {
      slug: 'variables-data-types',
      title: 'Variables & Data Types',
      intro: 'A variable is a named memory location used to store a value that can change during program execution. A data type tells the compiler how much memory to reserve and what kind of value the variable can hold. C is statically typed, so every variable must be declared with a type before use.',
      tamil: 'Variable என்பது value-ஐ store செய்யப் பயன்படும் பெயர் வைத்த பெட்டி; data type என்பது அந்தப் பெட்டியில் என்ன மாதிரியான value, எவ்வளவு size என்பதைச் சொல்லும்.',
      keyPoints: [
        'Basic types: char (1 byte, one character), int (usually 4 bytes, whole numbers), float (4 bytes, single-precision decimal), double (8 bytes, double-precision decimal), and void (no value, used for functions returning nothing).',
        'Declaration syntax is type name; and initialization is type name = value; for example int age = 20; A variable declared but not initialized contains a garbage value.',
        'Modifiers change size or sign: short int, long int, long long int, signed and unsigned. unsigned int stores only non-negative values, so its positive range is about double that of signed int.',
        'Identifiers must start with a letter or underscore, can contain letters, digits and underscore, and cannot be a C keyword like int, return or while. C is case-sensitive, so total and Total are different variables.',
        'Constants are fixed values: use const int MAX = 100; or #define MAX 100. const is checked by the compiler with a type, while #define is a preprocessor text replacement.',
        'Type conversion: implicit conversion happens automatically (int to float), explicit casting is written by the programmer, for example (float)5/2 gives 2.5 while 5/2 gives integer 2.'
      ],
      example: '#include <stdio.h>\nint main() {\n    int age = 20;\n    float cgpa = 8.75;\n    char grade = \'A\';\n    const int MAX_MARKS = 100;\n    printf("Age=%d CGPA=%.2f Grade=%c Max=%d\\n", age, cgpa, grade, MAX_MARKS);\n    printf("Size of int = %zu bytes\\n", sizeof(int));\n    return 0;\n}\n// Output: Age=20 CGPA=8.75 Grade=A Max=100',
      examPoints: [
        'Write the size and range of char, int, float and double and explain signed vs unsigned.',
        'Difference between declaration and definition, and between const and #define.',
        'Predict output questions on integer division, casting and sizeof operator.'
      ],
      mcqs: [
        { q: 'Which data type is used to store a single character in C?', options: ['int', 'char', 'float', 'string'], answer: 1, explain: 'char stores one character in 1 byte; C has no built-in string type.' },
        { q: 'What is the value of 5 / 2 in C when both operands are int?', options: ['2.5', '2', '3', 'Error'], answer: 1, explain: 'Integer division discards the fractional part, so 5/2 is 2.' },
        { q: 'Which is a valid variable name in C?', options: ['2marks', 'total-marks', '_total2', 'int'], answer: 2, explain: 'Identifiers can start with underscore and contain digits later; they cannot start with a digit or be a keyword.' }
      ]
    },
    {
      slug: 'operators-expressions',
      title: 'Operators & Expressions',
      intro: 'An operator is a symbol that performs an operation on one or more operands, and an expression is a combination of operands and operators that produces a value. C provides arithmetic, relational, logical, assignment, increment/decrement, bitwise and conditional operators. Operator precedence decides the order of evaluation when brackets are not used.',
      tamil: 'Operator என்பது + - * போன்ற symbol; expression என்பது அதைப் பயன்படுத்தி value கணக்கிடும் வரி, precedence என்பது முதலில் எது கணக்காகும் என்ற வரிசை.',
      keyPoints: [
        'Arithmetic operators: + - * / and % (modulus, remainder). % works only with integers; 10 % 3 is 1. Division by zero with integers causes a runtime error.',
        'Relational operators == != < > <= >= compare values and return 1 for true and 0 for false. Do not confuse = (assignment) with == (comparison).',
        'Logical operators: && (AND, true only if both true), || (OR, true if any one true), ! (NOT, reverses). They use short-circuit evaluation: in a && b, if a is false, b is not evaluated.',
        'Increment ++ and decrement -- : prefix ++x increments first then uses the value; postfix x++ uses the value first then increments. This is a favourite output-prediction question.',
        'Assignment operators += -= *= /= %= are shorthand: x += 5 means x = x + 5. Bitwise operators & | ^ ~ << >> work on individual bits.',
        'Conditional (ternary) operator condition ? value1 : value2 returns value1 if condition is true else value2, for example max = (a > b) ? a : b; Precedence: brackets highest, then * / %, then + -, then relational, then logical.'
      ],
      example: '#include <stdio.h>\nint main() {\n    int a = 10, b = 3;\n    printf("%d %d %d\\n", a + b, a / b, a % b); // 13 3 1\n    int x = 5;\n    printf("%d %d\\n", x++, ++x); // careful: avoid such code in real programs\n    int max = (a > b) ? a : b;\n    printf("max=%d\\n", max); // 10\n    return 0;\n}',
      examPoints: [
        'Explain operator precedence and associativity with an example expression evaluation.',
        'Difference between prefix and postfix increment with output prediction.',
        'Short-circuit evaluation of && and || and ternary operator usage.'
      ],
      mcqs: [
        { q: 'What is 10 % 3 in C?', options: ['3', '1', '0', '3.33'], answer: 1, explain: 'Modulus gives the remainder: 10 divided by 3 leaves remainder 1.' },
        { q: 'If int x = 5; then int y = x++; what are x and y?', options: ['x=6, y=6', 'x=5, y=5', 'x=6, y=5', 'x=5, y=6'], answer: 2, explain: 'Postfix uses the old value first (y=5), then increments x to 6.' },
        { q: 'Which operator is used for logical AND in C?', options: ['&', '&&', '||', '!='], answer: 1, explain: '&& is logical AND; single & is bitwise AND.' }
      ]
    },
    {
      slug: 'control-statements',
      title: 'Control Statements (if/loop)',
      intro: 'Control statements decide the order in which statements execute instead of simple top-to-bottom flow. Selection statements (if-else, switch) choose one path based on a condition. Loop statements (for, while, do-while) repeat a block while a condition remains true.',
      tamil: 'If என்றால் condition true என்றால் ஒரு வழி, false என்றால் இன்னொரு வழி; loop என்றால் அதே வேலையை condition இருக்கும் வரை திரும்பச் செய்வது.',
      keyPoints: [
        'if-else: if (condition) { ... } else { ... } executes only one block. else-if ladder checks multiple conditions in order and executes the first true block.',
        'switch(expression) compares an integer or character value against case labels; break exits the switch, otherwise execution falls through to the next case. default runs when no case matches.',
        'for loop: for (init; condition; update) is best when the number of repetitions is known, for example printing 1 to 10. All three parts are optional but semicolons are required.',
        'while loop checks the condition before each iteration, so it may run zero times. do-while checks after the body, so it runs at least once - useful for menu-driven programs.',
        'break immediately exits the nearest loop or switch; continue skips the rest of the current iteration and moves to the next iteration.',
        'Nested loops place one loop inside another; inner loop completes fully for each outer iteration, commonly used for patterns and 2D arrays. Total iterations multiply, for example 3 x 4 = 12.'
      ],
      example: '#include <stdio.h>\nint main() {\n    int n = 5, fact = 1;\n    for (int i = 1; i <= n; i++) {\n        fact = fact * i;\n    }\n    printf("Factorial of %d = %d\\n", n, fact); // 120\n    int marks = 72;\n    if (marks >= 90) printf("Grade A\\n");\n    else if (marks >= 60) printf("Grade B\\n");\n    else printf("Grade C\\n");\n    return 0;\n}',
      examPoints: [
        'Difference between while and do-while loop with a flowchart or example.',
        'Write a program using switch for a simple calculator or day-of-week.',
        'Output prediction with break, continue and nested loops; pattern printing programs.'
      ],
      mcqs: [
        { q: 'Which loop executes its body at least once even if the condition is false?', options: ['for', 'while', 'do-while', 'None'], answer: 2, explain: 'do-while checks the condition after executing the body once.' },
        { q: 'What does break do inside a loop?', options: ['Skips one iteration', 'Exits the loop immediately', 'Restarts the program', 'Pauses execution'], answer: 1, explain: 'break terminates the nearest enclosing loop or switch.' },
        { q: 'In switch, what happens if break is omitted after a matching case?', options: ['Compile error', 'Program ends', 'Fall-through to next case', 'Default always runs first'], answer: 2, explain: 'Without break, execution continues into the following cases (fall-through).' }
      ]
    },
    {
      slug: 'functions-recursion',
      title: 'Functions & Recursion',
      intro: 'A function is a named block of code that performs a specific task and can be called many times, which avoids repetition and makes programs modular. Every function has a return type, name, parameters and body. Recursion is a technique where a function calls itself with a smaller input until a base condition stops it.',
      tamil: 'Function என்றால் ஒரு வேலையைத் தனியாக எழுதி, தேவைப்படும்போது அழைத்துப் பயன்படுத்துவது; recursion என்றால் function தன்னையே திரும்ப அழைக்கும்.',
      keyPoints: [
        'Function prototype declares return type, name and parameter types before main, for example int add(int, int); Definition contains the body; call passes arguments and receives the returned value.',
        'Call by value copies the argument, so changes inside the function do not affect the caller. Call by reference passes the address using pointers, so the function can modify the original variable, as in swap.',
        'Local variables exist only inside their function block; global variables are declared outside all functions and are accessible everywhere. static local variables retain their value between calls.',
        'Recursion needs two parts: a base case that stops the calls (for example if n == 0 return 1 for factorial) and a recursive case that reduces the problem (n * fact(n-1)). Missing base case causes infinite recursion and stack overflow.',
        'Each recursive call uses a new stack frame storing parameters and local variables, so deep recursion uses more memory than a loop. Some problems like factorial, Fibonacci, Tower of Hanoi and tree traversal are naturally recursive.',
        'void functions return no value. A function can return only one value directly; to return more, use pointers or structures.'
      ],
      example: '#include <stdio.h>\nint fact(int n) {\n    if (n == 0 || n == 1) return 1; // base case\n    return n * fact(n - 1);          // recursive case\n}\nvoid swap(int *a, int *b) { // call by reference\n    int t = *a; *a = *b; *b = t;\n}\nint main() {\n    printf("fact(5)=%d\\n", fact(5)); // 120\n    int x = 10, y = 20;\n    swap(&x, &y);\n    printf("x=%d y=%d\\n", x, y); // x=20 y=10\n    return 0;\n}',
      examPoints: [
        'Difference between call by value and call by reference with swap program.',
        'Write recursive programs for factorial, Fibonacci and sum of digits; trace the calls.',
        'Advantages of functions: modularity, reusability, easy debugging and testing.'
      ],
      mcqs: [
        { q: 'What stops infinite recursion in a recursive function?', options: ['return type', 'Base case', 'Prototype', 'Global variable'], answer: 1, explain: 'The base case returns without further recursive calls.' },
        { q: 'In call by value, changes to the parameter inside the function:', options: ['Change the caller variable', 'Do not affect the caller variable', 'Cause compile error', 'Change all variables'], answer: 1, explain: 'Only a copy is passed, so the original remains unchanged.' },
        { q: 'What is fact(4) using fact(n)=n*fact(n-1), fact(0)=1?', options: ['12', '24', '16', '4'], answer: 1, explain: '4 x 3 x 2 x 1 x 1 = 24.' }
      ]
    },
    {
      slug: 'pointers-arrays',
      title: 'Pointers & Arrays',
      intro: 'An array stores multiple values of the same type in contiguous memory under one name, accessed by an index starting from 0. A pointer is a variable that stores the memory address of another variable. Arrays and pointers are closely related because the array name represents the address of its first element.',
      tamil: 'Pointer என்றால் address-ஐ store செய்யும் variable; array என்றால் ஒரே type value-களை வரிசையாக store செய்யும் collection, index 0-இல் இருந்து தொடங்கும்.',
      keyPoints: [
        'Array declaration: int a[5] = {10,20,30,40,50}; elements are a[0] to a[4]. Accessing beyond the size is undefined behaviour and a common bug. 2D array int m[2][3] represents rows and columns.',
        'Pointer declaration: int *p; stores address of an int. & is address-of operator, * is dereference operator: p = &x; then *p gives the value of x and can modify it.',
        'Pointer arithmetic: p + 1 moves to the next element of that type, not just 1 byte; for int pointer it typically moves 4 bytes. This is how arrays are traversed with pointers.',
        'Array name as pointer: a is equivalent to &a[0], and a[i] is equivalent to *(a + i). But an array name is not a modifiable pointer variable; a++ is invalid.',
        'Passing array to a function passes the address of the first element, so the function can modify original elements; the size must be passed separately.',
        'NULL pointer points to nothing and must be checked before dereferencing. Dangling pointer points to freed memory; wild pointer is uninitialized. Always initialize pointers.'
      ],
      example: '#include <stdio.h>\nint main() {\n    int a[5] = {10, 20, 30, 40, 50};\n    int *p = a; // points to a[0]\n    for (int i = 0; i < 5; i++) {\n        printf("%d ", *(p + i)); // 10 20 30 40 50\n    }\n    printf("\\n");\n    int x = 25;\n    int *q = &x;\n    *q = 99;\n    printf("x=%d\\n", x); // 99\n    return 0;\n}',
      examPoints: [
        'Explain & and * operators with a diagram; pointer arithmetic output questions.',
        'Relation between arrays and pointers: prove a[i] = *(a+i).',
        'Write programs for sum, largest element and reversing an array using pointers.'
      ],
      mcqs: [
        { q: 'If int a[5], what is the index of the last element?', options: ['5', '4', '0', '6'], answer: 1, explain: 'Indexes run 0 to size-1, so last index is 4.' },
        { q: 'Which operator gives the address of a variable?', options: ['*', '&', '%', '#'], answer: 1, explain: '& is the address-of operator; * dereferences a pointer.' },
        { q: 'a[i] is equivalent to which expression?', options: ['*(a + i)', 'a + i', '&a[i] value only', '*(a) + i always for address'], answer: 0, explain: 'Array indexing is defined as *(a+i).' }
      ]
    }
  ]
},
{
  slug: 'data-structures',
  name: 'Data Structures',
  icon: 'layers',
  color: '#7c3aed',
  description: 'How data is organised for fast access: lists, stacks, queues, trees, sorting, searching and hashing with complexities.',
  topics: [
    {
      slug: 'arrays-linked-lists',
      title: 'Arrays & Linked Lists',
      intro: 'A data structure is a way of organising data so operations like insertion, deletion and searching are efficient. An array stores elements in contiguous memory and gives instant access by index. A linked list stores nodes scattered in memory, each node containing data and a pointer to the next node.',
      tamil: 'Array என்றால் அடுத்தடுத்து memory-இல் இருக்கும், index வைத்து விரைவாக எடுக்கலாம்; linked list என்றால் ஒவ்வொரு node-உம் அடுத்த node address-ஐ வைத்திருக்கும் chain போன்றது.',
      keyPoints: [
        'Array access by index is O(1), but insertion or deletion in the middle is O(n) because elements must shift. Array size is fixed at creation in C.',
        'Singly linked list node: struct Node { int data; struct Node *next; }; The head pointer points to the first node and the last node next is NULL.',
        'Linked list insertion at beginning is O(1); insertion at end or at a position is O(n) without a tail pointer because traversal is needed. Deletion similarly needs finding the previous node.',
        'Doubly linked list has prev and next pointers, allowing traversal both ways but using extra memory per node. Circular linked list last node points back to head.',
        'Linked list size grows dynamically using malloc, so no fixed limit and no wasted pre-allocation, but random access is O(n) and extra memory is used for pointers.',
        'Choose array when frequent index access and fixed size; choose linked list when frequent insertions/deletions and unknown size.'
      ],
      example: 'struct Node {\n    int data;\n    struct Node *next;\n};\n// Insert at beginning: O(1)\nstruct Node* insertHead(struct Node *head, int val) {\n    struct Node *n = malloc(sizeof(struct Node));\n    n->data = val;\n    n->next = head;\n    return n; // new head\n}\n// Traversal: O(n)\nfor (struct Node *t = head; t != NULL; t = t->next)\n    printf("%d -> ", t->data);',
      examPoints: [
        'Compare array vs linked list on access, insertion, deletion and memory.',
        'Write insertion and deletion at beginning, end and given position in singly linked list.',
        'Types of linked list: singly, doubly and circular with diagrams.'
      ],
      mcqs: [
        { q: 'Time complexity of accessing the i-th element in an array is:', options: ['O(n)', 'O(1)', 'O(log n)', 'O(n^2)'], answer: 1, explain: 'Contiguous memory allows direct address calculation by index.' },
        { q: 'In a singly linked list, the last node next pointer contains:', options: ['Head address', 'NULL', 'Its own address', 'Garbage always'], answer: 1, explain: 'NULL marks the end of the list.' },
        { q: 'Insertion at the beginning of a singly linked list is:', options: ['O(n)', 'O(log n)', 'O(1)', 'O(n^2)'], answer: 2, explain: 'Only the head pointer changes; no traversal is needed.' }
      ]
    },
    {
      slug: 'stack-queue',
      title: 'Stack & Queue',
      intro: 'A stack is a linear structure following LIFO - Last In First Out - where insertion and deletion happen at the same end called top. A queue follows FIFO - First In First Out - where insertion happens at rear and deletion at front. Both can be implemented using arrays or linked lists.',
      tamil: 'Stack என்றால் தட்டுகளை அடுக்கி வைத்தது போன்றது, கடைசியாக வைத்ததை முதலில் எடுக்கலாம் (LIFO); queue என்றால் வரிசையில் நிற்பது போன்றது, முதலில் வந்தவர்கள் முதலில் செல்வார்கள் (FIFO).',
      keyPoints: [
        'Stack operations: push (insert at top), pop (remove from top), peek/top (view top without removing), isEmpty and isFull. All are O(1). Overflow occurs when pushing into a full stack; underflow when popping an empty stack.',
        'Stack applications: function call management, undo operation, expression evaluation and conversion (infix to postfix), parentheses matching, and backtracking.',
        'Queue operations: enqueue (insert at rear), dequeue (remove from front), front and rear pointers. All are O(1) with proper pointers. Simple array queue wastes space after dequeues.',
        'Circular queue connects rear back to the start using modulo: rear = (rear + 1) % size, reusing freed spaces. Full condition is (rear + 1) % size == front.',
        'Priority queue removes the highest (or lowest) priority element first, not strictly FIFO; it is commonly implemented with a heap.',
        'Deque (double-ended queue) allows insertion and deletion at both ends, combining stack and queue behaviour.'
      ],
      example: '#define MAX 5\nint stack[MAX], top = -1;\nvoid push(int x) {\n    if (top == MAX - 1) { printf("Overflow\\n"); return; }\n    stack[++top] = x;\n}\nint pop() {\n    if (top == -1) { printf("Underflow\\n"); return -1; }\n    return stack[top--];\n}\n// push(10), push(20), pop() returns 20 (LIFO)',
      examPoints: [
        'Implement stack and circular queue using array with overflow/underflow conditions.',
        'Applications of stack: infix to postfix conversion and postfix evaluation steps.',
        'Difference between stack and queue, and linear queue vs circular queue.'
      ],
      mcqs: [
        { q: 'Stack follows which principle?', options: ['FIFO', 'LIFO', 'Random access', 'Priority only'], answer: 1, explain: 'Last In First Out: the last pushed element is popped first.' },
        { q: 'In a queue, deletion happens at:', options: ['Rear', 'Top', 'Front', 'Middle'], answer: 2, explain: 'Queue deletes from front and inserts at rear (FIFO).' },
        { q: 'Pushing into a full stack causes:', options: ['Underflow', 'Overflow', 'Deadlock', 'Fragmentation'], answer: 1, explain: 'Overflow means no space left for a new element.' }
      ]
    },
    {
      slug: 'trees-bst',
      title: 'Trees & Binary Search Tree',
      intro: 'A tree is a hierarchical structure with a root node and child nodes, with no cycles. A binary tree allows at most two children per node, called left and right. A Binary Search Tree (BST) adds an ordering rule: left subtree values are smaller than the node and right subtree values are larger.',
      tamil: 'Tree என்றால் குடும்ப மரம் போல root-இல் இருந்து கிளைகள்; BST-இல் இடது பக்கம் சிறிய value, வலது பக்கம் பெரிய value, அதனால் search விரைவாக முடியும்.',
      keyPoints: [
        'Terms: root (top node), leaf (no children), parent, child, siblings, height (longest path from node to leaf), depth (distance from root), and degree (number of children).',
        'Traversals: inorder (Left-Root-Right), preorder (Root-Left-Right), postorder (Left-Right-Root), and level order (breadth-first using a queue). Inorder of a BST gives values in sorted ascending order.',
        'BST search, insertion and deletion are O(log n) average for a balanced tree, but O(n) worst case when the tree becomes skewed like a linked list (inserting sorted data).',
        'BST deletion cases: leaf node - remove directly; node with one child - replace with that child; node with two children - replace with inorder successor (smallest in right subtree) or predecessor, then delete that node.',
        'Balanced trees like AVL and Red-Black trees keep height O(log n) by rotations after insertion/deletion, guaranteeing fast operations.',
        'Heap is a complete binary tree where parent is greater (max-heap) or smaller (min-heap) than children; used for priority queues and heap sort.'
      ],
      example: 'struct Node { int data; struct Node *left, *right; };\nstruct Node* search(struct Node *root, int key) {\n    if (root == NULL || root->data == key) return root;\n    if (key < root->data) return search(root->left, key);\n    return search(root->right, key);\n}\nvoid inorder(struct Node *root) {\n    if (root == NULL) return;\n    inorder(root->left);\n    printf("%d ", root->data);\n    inorder(root->right);\n}\n// Insert 50,30,70,20,40 -> inorder: 20 30 40 50 70',
      examPoints: [
        'Construct BST for given values and write inorder, preorder, postorder traversals.',
        'Explain BST deletion with two children using inorder successor.',
        'Why BST worst case is O(n) and how AVL tree solves it with rotations.'
      ],
      mcqs: [
        { q: 'Inorder traversal of a BST produces:', options: ['Random order', 'Sorted ascending order', 'Reverse sorted order', 'Level order'], answer: 1, explain: 'Left smaller, root, right larger gives ascending sequence.' },
        { q: 'Average search time in a balanced BST with n nodes is:', options: ['O(n)', 'O(1)', 'O(log n)', 'O(n log n)'], answer: 2, explain: 'Each comparison halves the remaining subtree in a balanced tree.' },
        { q: 'A node with no children is called:', options: ['Root', 'Leaf', 'Parent', 'Sibling'], answer: 1, explain: 'Leaf nodes are at the ends with zero children.' }
      ]
    },
    {
      slug: 'sorting-algorithms',
      title: 'Sorting Algorithms',
      intro: 'Sorting arranges elements in ascending or descending order to make searching and processing easier. Algorithms differ in time complexity, extra memory and stability. A stable sort keeps the original relative order of equal elements.',
      tamil: 'Sorting என்றால் எண்களைச் சிறியதில் இருந்து பெரியதாக வரிசைப்படுத்துவது; எந்த method வேகமானது, எவ்வளவு memory என்பதைத் தேர்வுக்குத் தெரிந்திருக்க வேண்டும்.',
      keyPoints: [
        'Bubble sort repeatedly swaps adjacent out-of-order elements; best O(n) with early-exit flag on sorted data, average and worst O(n^2), stable, in-place.',
        'Selection sort selects the minimum from the unsorted part and places it at the front; O(n^2) in all cases, not stable in typical implementation, in-place, few swaps.',
        'Insertion sort builds the sorted part one element at a time, shifting larger elements; best O(n) on nearly sorted data, worst O(n^2), stable, in-place, good for small data.',
        'Merge sort divides the array into halves, sorts recursively and merges; O(n log n) in all cases, stable, but needs O(n) extra space.',
        'Quick sort picks a pivot and partitions smaller elements left and larger right; average O(n log n), worst O(n^2) with bad pivot on sorted data, in-place, not stable, usually fastest in practice.',
        'Heap sort uses a max-heap; O(n log n) in all cases, in-place, not stable. Counting/radix sorts can be O(n+k) for limited-range integers but are not comparison sorts.'
      ],
      example: 'void bubbleSort(int a[], int n) {\n    for (int i = 0; i < n - 1; i++) {\n        int swapped = 0;\n        for (int j = 0; j < n - 1 - i; j++) {\n            if (a[j] > a[j + 1]) {\n                int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;\n                swapped = 1;\n            }\n        }\n        if (!swapped) break; // already sorted\n    }\n}\n// {5,2,4,1} -> {1,2,4,5}',
      examPoints: [
        'Trace bubble, insertion, merge or quick sort step by step for given array.',
        'Comparison table: best, average, worst complexity, space and stability of sorts.',
        'Why quick sort worst case is O(n^2) and how pivot choice avoids it.'
      ],
      mcqs: [
        { q: 'Which sort has O(n log n) time in best, average and worst cases?', options: ['Bubble sort', 'Merge sort', 'Selection sort', 'Insertion sort'], answer: 1, explain: 'Merge sort always divides and merges in O(n log n).' },
        { q: 'Quick sort worst-case complexity is:', options: ['O(n)', 'O(n log n)', 'O(n^2)', 'O(log n)'], answer: 2, explain: 'Bad pivot choices on sorted data create unbalanced partitions.' },
        { q: 'Which sort is best for nearly sorted small data?', options: ['Insertion sort', 'Selection sort', 'Heap sort', 'Bubble sort without flag'], answer: 0, explain: 'Insertion sort runs in near O(n) when data is almost sorted.' }
      ]
    },
    {
      slug: 'searching-hashing',
      title: 'Searching & Hashing',
      intro: 'Searching finds whether a value exists in a collection and where it is located. Linear search checks elements one by one and works on unsorted data. Binary search works only on sorted data and repeatedly halves the search range, while hashing computes an index directly from the key.',
      tamil: 'Linear search என்றால் ஒன்று ஒன்றாகச் சரிபார்ப்பது; binary search என்றால் sorted data-இல் பாதி பாதியாகக் குறைத்துத் தேடுவது; hashing என்றால் key வைத்து நேரடி address கணக்கிடுவது.',
      keyPoints: [
        'Linear search: O(n) worst and average, O(1) best if first element matches; simple and works on unsorted arrays and linked lists.',
        'Binary search: requires sorted array with random access; compare with middle element, discard half each step; O(log n) time, O(1) iterative space. It does not work efficiently on linked lists.',
        'Hashing: hash function h(key) maps a key to a table index, for example key % tableSize. Average search, insert and delete are O(1) with a good hash function and low load factor.',
        'Collision occurs when two keys map to the same index. Chaining stores colliding keys in a linked list at that index; open addressing probes for the next free slot (linear probing, quadratic probing, double hashing).',
        'Load factor = number of elements / table size. As load factor grows, collisions increase and performance degrades toward O(n); rehashing into a bigger table fixes this.',
        'Good hash function distributes keys uniformly and is fast to compute. Hash tables do not keep keys sorted, so range queries are not efficient.'
      ],
      example: 'int binarySearch(int a[], int n, int key) {\n    int low = 0, high = n - 1;\n    while (low <= high) {\n        int mid = low + (high - low) / 2;\n        if (a[mid] == key) return mid;\n        else if (key < a[mid]) high = mid - 1;\n        else low = mid + 1;\n    }\n    return -1; // not found\n}\n// a={10,20,30,40,50}, key=30 -> index 2',
      examPoints: [
        'Trace binary search steps and prove O(log n); state the sorted precondition.',
        'Explain hashing, collision, chaining vs open addressing with an example table.',
        'Compare linear search, binary search and hashing on complexity and requirements.'
      ],
      mcqs: [
        { q: 'Binary search requires the array to be:', options: ['Unsorted', 'Sorted', 'Of size 10', 'Stored in linked list'], answer: 1, explain: 'Halving logic works only when elements are in sorted order.' },
        { q: 'Average search time in a good hash table is:', options: ['O(n)', 'O(log n)', 'O(1)', 'O(n^2)'], answer: 2, explain: 'Hash function computes the index directly with few collisions.' },
        { q: 'When two keys map to the same hash index, it is called:', options: ['Overflow', 'Collision', 'Deadlock', 'Fragmentation'], answer: 1, explain: 'Collisions are handled by chaining or open addressing.' }
      ]
    }
  ]
},
{
  slug: 'dbms',
  name: 'DBMS',
  icon: 'database',
  color: '#0891b2',
  description: 'Database design and SQL for exams: ER model, keys, normalization, transactions, indexing and joins.',
  topics: [
    {
      slug: 'er-model-keys',
      title: 'ER Model & Keys',
      intro: 'The Entity-Relationship (ER) model is a diagrammatic way to design a database before creating tables. An entity is a real-world object like Student, attributes are its properties like name and roll number, and relationships connect entities. Keys uniquely identify rows and link tables together.',
      tamil: 'ER diagram என்றால் table உருவாக்குவதற்கு முன்பு database design-ஐப் படம் போல வரைவது; key என்றால் ஒவ்வொரு row-வையும் தனியாக அடையாளம் காட்டுவது.',
      keyPoints: [
        'Entity set is a collection of similar entities (Student); attribute types include simple, composite (address into city/state), multivalued (phone numbers), derived (age from date of birth) and key attribute (underlined in diagram).',
        'Relationship cardinality: one-to-one (person-passport), one-to-many (department-employees), many-to-many (students-courses). Participation can be total (every entity must participate) or partial.',
        'Super key is any set of attributes that uniquely identifies a row. Candidate key is a minimal super key with no redundant attribute. Primary key is the chosen candidate key; it cannot be NULL and must be unique.',
        'Alternate keys are candidate keys not chosen as primary. Foreign key is an attribute in one table referencing the primary key of another, enforcing referential integrity.',
        'Weak entity cannot be uniquely identified by its own attributes and depends on a strong entity, for example Dependent depends on Employee; it uses a partial key plus the owner key.',
        'ER to table conversion: strong entity becomes a table, multivalued attribute becomes a separate table, many-to-many relationship becomes a separate table with both primary keys as foreign keys.'
      ],
      example: '-- Student(roll_no PK, name, dept_id FK)\n-- Department(dept_id PK, dept_name)\nCREATE TABLE Department (\n    dept_id INT PRIMARY KEY,\n    dept_name VARCHAR(50) NOT NULL\n);\nCREATE TABLE Student (\n    roll_no INT PRIMARY KEY,\n    name VARCHAR(50) NOT NULL,\n    dept_id INT,\n    FOREIGN KEY (dept_id) REFERENCES Department(dept_id)\n);',
      examPoints: [
        'Draw ER diagram for college/library/hospital system with cardinality and participation.',
        'Difference between super key, candidate key, primary key and foreign key with examples.',
        'Convert a given ER diagram into relational tables, handling weak entity and M:N relationship.'
      ],
      mcqs: [
        { q: 'A primary key must be:', options: ['Unique and not NULL', 'Only unique, NULL allowed', 'Duplicate allowed', 'Always numeric'], answer: 0, explain: 'Primary key uniquely identifies each row and cannot contain NULL.' },
        { q: 'A foreign key is used to:', options: ['Sort the table', 'Link to primary key of another table', 'Delete duplicate rows', 'Encrypt data'], answer: 1, explain: 'Foreign key enforces referential integrity between tables.' },
        { q: 'Students enrolling in many courses and a course having many students is:', options: ['One-to-one', 'One-to-many', 'Many-to-many', 'No relationship'], answer: 2, explain: 'Both sides can have many, so it needs a separate junction table.' }
      ]
    },
    {
      slug: 'relational-model-sql',
      title: 'Relational Model & SQL Basics',
      intro: 'In the relational model, data is stored in tables called relations, where each row is a tuple and each column is an attribute with a domain of allowed values. SQL is the standard language to create, insert, query, update and delete data in relational databases. SQL commands are grouped into DDL, DML, DCL and TCL.',
      tamil: 'Relational model என்றால் data எல்லாம் table-இல் row, column ஆக இருக்கும்; SQL என்றால் அந்த table-இல் data போட, எடுக்க, மாற்றப் பயன்படும் language.',
      keyPoints: [
        'DDL (Data Definition Language): CREATE, ALTER, DROP, TRUNCATE define structure. DML (Data Manipulation Language): INSERT, SELECT, UPDATE, DELETE work on data. DCL: GRANT, REVOKE for permissions. TCL: COMMIT, ROLLBACK for transactions.',
        'SELECT syntax order: SELECT columns FROM table WHERE condition GROUP BY column HAVING condition ORDER BY column; WHERE filters rows before grouping, HAVING filters groups after aggregation.',
        'Aggregate functions: COUNT, SUM, AVG, MAX, MIN work on sets of rows, commonly with GROUP BY, for example average marks per department.',
        'Constraints enforce rules: PRIMARY KEY, FOREIGN KEY, UNIQUE, NOT NULL, CHECK and DEFAULT. They protect data integrity at the database level.',
        'UPDATE without WHERE changes all rows and DELETE without WHERE removes all rows, so always verify the condition first. TRUNCATE removes all rows faster and cannot be rolled back in many systems.',
        'NULL means unknown or missing value, not zero or empty string. Comparisons with NULL use IS NULL / IS NOT NULL, not = NULL.'
      ],
      example: "CREATE TABLE Student (\n    roll_no INT PRIMARY KEY,\n    name VARCHAR(50),\n    dept VARCHAR(20),\n    marks INT CHECK (marks BETWEEN 0 AND 100)\n);\nINSERT INTO Student VALUES (1, 'Anitha', 'CS', 92);\nSELECT dept, AVG(marks) AS avg_marks\nFROM Student\nWHERE marks >= 40\nGROUP BY dept\nHAVING AVG(marks) > 60\nORDER BY avg_marks DESC;",
      examPoints: [
        'Write SQL queries using WHERE, GROUP BY, HAVING, ORDER BY and aggregate functions.',
        'Classify SQL commands into DDL, DML, DCL, TCL with examples.',
        'Difference between WHERE and HAVING, and DELETE vs TRUNCATE vs DROP.'
      ],
      mcqs: [
        { q: 'Which clause filters groups after GROUP BY?', options: ['WHERE', 'HAVING', 'ORDER BY', 'LIMIT'], answer: 1, explain: 'HAVING filters aggregated groups; WHERE filters individual rows.' },
        { q: 'Which is a DDL command?', options: ['INSERT', 'SELECT', 'CREATE', 'UPDATE'], answer: 2, explain: 'CREATE defines database structure, so it is DDL.' },
        { q: 'To check for missing values in SQL, use:', options: ['= NULL', 'IS NULL', '== NULL', 'EQUALS NULL'], answer: 1, explain: 'NULL comparisons require IS NULL because NULL means unknown.' }
      ]
    },
    {
      slug: 'normalization',
      title: 'Normalization (1NF-BCNF)',
      intro: 'Normalization is the process of organising tables to reduce redundancy and avoid update, insert and delete anomalies. It is based on functional dependencies, where one attribute determines another, written X -> Y. Normal forms from 1NF to BCNF impose progressively stricter rules.',
      tamil: 'Normalization என்றால் ஒரே data-வைத் திரும்பத் திரும்ப store செய்யாமல் table-ஐப் பிரித்துச் சுத்தமாக வைப்பது; anomaly என்றால் data மாற்றும்போது வரும் பிரச்சினை.',
      keyPoints: [
        '1NF: every cell holds a single atomic value, no repeating groups or arrays in a column, and each row is unique. Example: separate rows or a separate table for multiple phone numbers.',
        '2NF: must be in 1NF and every non-key attribute must fully depend on the whole primary key, not part of a composite key (no partial dependency).',
        '3NF: must be in 2NF and no transitive dependency - non-key attributes must not depend on other non-key attributes. Example: student -> dept_id -> dept_name, so dept_name belongs in Department table.',
        'BCNF (Boyce-Codd Normal Form): stricter than 3NF; for every functional dependency X -> Y, X must be a super key. Most exam designs aim for 3NF or BCNF.',
        'Anomalies avoided: update anomaly (change in one place but not others), insertion anomaly (cannot add data without unrelated data), deletion anomaly (deleting a row loses other needed data).',
        'Denormalization deliberately adds redundancy for read speed in reporting systems, trading storage and update cost for faster queries; it is a conscious design choice, not a mistake.'
      ],
      example: '-- Bad: Orders(order_id, customer_id, customer_name, product)\n-- customer_name repeats for every order (redundancy)\n-- Normalized:\n-- Customer(customer_id PK, customer_name)\n-- Orders(order_id PK, customer_id FK, product)\n-- FD: customer_id -> customer_name\n-- Moving customer_name to Customer removes transitive dependency (3NF).',
      examPoints: [
        'Given a table and functional dependencies, find candidate keys and normalize to 3NF/BCNF step by step.',
        'Explain partial dependency vs transitive dependency with examples.',
        'What anomalies occur in an unnormalized table? Give insert, update, delete examples.'
      ],
      mcqs: [
        { q: '1NF requires that each cell contains:', options: ['Multiple values', 'A single atomic value', 'Only numbers', 'A foreign key'], answer: 1, explain: 'Atomic values and no repeating groups define 1NF.' },
        { q: '3NF removes which dependency?', options: ['Partial dependency', 'Transitive dependency', 'Full dependency', 'Key dependency'], answer: 1, explain: '2NF removes partial; 3NF additionally removes transitive dependencies.' },
        { q: 'In BCNF, for every FD X -> Y, X must be:', options: ['Any attribute', 'A super key', 'A foreign key', 'NULL'], answer: 1, explain: 'BCNF requires every determinant to be a super key.' }
      ]
    },
    {
      slug: 'transactions-acid',
      title: 'Transactions & ACID',
      intro: 'A transaction is a logical unit of work consisting of one or more database operations that must succeed or fail together, like transferring money between two accounts. ACID properties guarantee correctness even during failures and concurrent access. Concurrency control and recovery mechanisms enforce these guarantees.',
      tamil: 'Transaction என்றால் bank transfer போல இரண்டு வேலைகளும் சேர்ந்து வெற்றி பெற வேண்டும், இல்லையென்றால் இரண்டுமே ரத்தாக வேண்டும்; ACID என்றால் அதை உறுதி செய்யும் விதிகள்.',
      keyPoints: [
        'Atomicity: all operations succeed or none do; partial completion is rolled back. Consistency: transaction takes the database from one valid state to another, obeying all constraints.',
        'Isolation: concurrent transactions should not interfere; the result equals some serial execution. Durability: once committed, changes survive crashes, usually via write-ahead logging.',
        'Transaction states: active, partially committed, committed, failed, aborted. COMMIT makes changes permanent; ROLLBACK undoes changes of the current transaction.',
        'Concurrency problems: dirty read (reading uncommitted data), non-repeatable read (same row changes between reads), phantom read (new rows appear), and lost update.',
        'Locking: shared lock (S) for reading, exclusive lock (X) for writing. Two-phase locking (growing then shrinking phase) ensures serializability but can cause deadlock.',
        'Deadlock in DBMS: two transactions wait for locks held by each other; resolved by detection and aborting a victim, or prevention using timestamps (wait-die, wound-wait).'
      ],
      example: '-- Money transfer: both updates or none\nBEGIN TRANSACTION;\nUPDATE Account SET balance = balance - 500 WHERE acc_no = 101;\nUPDATE Account SET balance = balance + 500 WHERE acc_no = 102;\nCOMMIT;\n-- If any step fails before COMMIT, issue ROLLBACK\n-- so the debit is undone (atomicity).',
      examPoints: [
        'Explain ACID properties with a bank transfer example.',
        'Dirty read, non-repeatable read and phantom read with schedules.',
        'Two-phase locking protocol and how it guarantees serializability; deadlock handling in DBMS.'
      ],
      mcqs: [
        { q: 'Atomicity means a transaction:', options: ['Runs very fast', 'Either fully completes or fully rolls back', 'Uses locks', 'Never fails'], answer: 1, explain: 'All-or-nothing execution is atomicity.' },
        { q: 'Reading data written by an uncommitted transaction is:', options: ['Phantom read', 'Dirty read', 'Lost update', 'Repeatable read'], answer: 1, explain: 'Dirty read sees data that may later be rolled back.' },
        { q: 'Durability is mainly ensured by:', options: ['Indexes', 'Write-ahead logging', 'Normalization', 'Views'], answer: 1, explain: 'Logs allow committed changes to be recovered after a crash.' }
      ]
    },
    {
      slug: 'indexing-joins',
      title: 'Indexing & Joins',
      intro: 'An index is a data structure, usually a B+ tree, that speeds up searching rows without scanning the whole table, similar to an index in a book. A join combines rows from two or more tables based on a related column. Indexes speed reads but slow writes slightly and use extra storage.',
      tamil: 'Index என்றால் புத்தக index போன்றது, முழு table-ஐயும் தேடாமல் விரைவாக row-வைக் கண்டுபிடிக்கலாம்; join என்றால் இரண்டு table-களைப் பொதுவான column வைத்து இணைப்பது.',
      keyPoints: [
        'Without index, search is a full table scan O(n). B+ tree index search is O(log n) because the tree is balanced and shallow; leaf nodes are linked for range scans.',
        'Clustered index decides the physical order of rows, so only one per table (often primary key). Non-clustered index is a separate structure pointing to rows; many are allowed.',
        'Create indexes on columns frequently used in WHERE, JOIN and ORDER BY with high selectivity. Avoid indexing small tables or columns updated very frequently.',
        'INNER JOIN returns only matching rows from both tables. LEFT JOIN returns all left rows plus matches, with NULL for unmatched right columns; RIGHT JOIN is the mirror; FULL OUTER JOIN returns all rows from both.',
        'Self join joins a table to itself, for example employees with their managers using manager_id referencing emp_id in the same table. Cross join gives Cartesian product and is rarely intended.',
        'Join condition usually matches foreign key to primary key. Always qualify column names with table aliases when both tables share column names to avoid ambiguity.'
      ],
      example: "CREATE INDEX idx_student_dept ON Student(dept);\n\nSELECT s.name, d.dept_name\nFROM Student s\nINNER JOIN Department d ON s.dept_id = d.dept_id;\n\nSELECT s.name, d.dept_name\nFROM Student s\nLEFT JOIN Department d ON s.dept_id = d.dept_id;\n-- LEFT JOIN also shows students with no department (dept_name NULL).",
      examPoints: [
        'Difference between clustered and non-clustered index; why B+ tree is used for indexing.',
        'Write queries for inner, left, right and self join and predict output rows.',
        'Advantages and disadvantages of indexing: read speed vs write cost and storage.'
      ],
      mcqs: [
        { q: 'Most database indexes are implemented using:', options: ['Stack', 'B+ tree', 'Queue', 'Linked list only'], answer: 1, explain: 'B+ trees stay balanced, shallow and support range scans.' },
        { q: 'LEFT JOIN returns:', options: ['Only matching rows', 'All left rows plus matching right rows', 'All right rows only', 'Cartesian product'], answer: 1, explain: 'Unmatched left rows appear with NULL right columns.' },
        { q: 'A table can have how many clustered indexes?', options: ['Many', 'Exactly one', 'Zero always', 'Ten'], answer: 1, explain: 'Rows have one physical order, so at most one clustered index.' }
      ]
    }
  ]
},
{
  slug: 'operating-system',
  name: 'Operating System',
  icon: 'cpu',
  color: '#dc2626',
  description: 'OS concepts asked in every exam: processes, scheduling, deadlock, memory paging and file systems.',
  topics: [
    {
      slug: 'process-thread',
      title: 'Process & Thread',
      intro: 'A process is a program in execution, with its own memory space, registers and resources managed by the operating system. A thread is the smallest unit of execution inside a process; multiple threads of one process share its memory and resources. The OS tracks each process using a Process Control Block (PCB).',
      tamil: 'Process என்றால் இயங்கிக்கொண்டிருக்கும் program; thread என்றால் அந்த process-க்குள் இருக்கும் சிறிய வேலைப் பிரிவு, memory-ஐப் பகிர்ந்துகொள்ளும்.',
      keyPoints: [
        'Process states: new, ready, running, waiting/blocked, terminated. Scheduler moves processes between ready and running; I/O completion moves waiting back to ready.',
        'PCB stores process ID, state, program counter, CPU registers, memory limits, open files and scheduling information. Context switch saves one PCB state and loads another; it is pure overhead.',
        'Threads share code, data and heap of the process but have their own stack, registers and program counter. Thread creation and switching are faster than process creation and switching.',
        'Multithreading benefits: responsiveness (UI thread plus worker thread), resource sharing, economy, and scalability on multicore CPUs. Risk: race conditions when threads modify shared data without synchronization.',
        'User-level threads are managed by a library without kernel knowledge - fast but one blocking call blocks all. Kernel-level threads are managed by the OS and can run truly in parallel on multiple cores.',
        'Inter-process communication (IPC) methods: pipes, message queues, shared memory (fastest) and sockets. Processes need IPC because their memory spaces are isolated for protection.'
      ],
      example: '// Process vs Thread memory view\n// Process A memory: code | data | heap | stack\n//   Thread 1: own stack + registers, shares code/data/heap\n//   Thread 2: own stack + registers, shares code/data/heap\n// Process B has a completely separate memory space.\n// Example: Browser = one process (or many),\n// tabs/rendering/network run as threads inside it.',
      examPoints: [
        'Draw process state diagram and explain transitions with reasons.',
        'Difference between process and thread in memory, creation cost and communication.',
        'What is context switch and why is it overhead? Contents of PCB.'
      ],
      mcqs: [
        { q: 'Threads of the same process share:', options: ['Stack', 'Code and heap memory', 'Program counter', 'Registers'], answer: 1, explain: 'Threads share process memory but keep separate stacks and registers.' },
        { q: 'PCB stands for:', options: ['Program Control Block', 'Process Control Block', 'Processor Cache Block', 'Process Code Binary'], answer: 1, explain: 'PCB stores all OS information about a process.' },
        { q: 'A process waiting for I/O completion is in which state?', options: ['Ready', 'Running', 'Waiting/Blocked', 'New'], answer: 2, explain: 'It cannot run until the I/O event completes.' }
      ]
    },
    {
      slug: 'cpu-scheduling',
      title: 'CPU Scheduling',
      intro: 'CPU scheduling decides which ready process gets the CPU next, aiming for high CPU utilization, high throughput, low waiting time and low response time. Schedulers can be preemptive, where the OS can interrupt a running process, or non-preemptive, where a process runs until it finishes or blocks. Key measures are waiting time, turnaround time and response time.',
      tamil: 'CPU scheduling என்றால் ready-இல் இருக்கும் process-களில் எதற்கு முதலில் CPU கொடுப்பது என்று முடிவு செய்வது; waiting time குறைய வேண்டும்.',
      keyPoints: [
        'FCFS (First Come First Served): non-preemptive, simple queue order; suffers convoy effect where one long process delays many short ones. Average waiting time can be high.',
        'SJF (Shortest Job First): picks smallest burst time; gives minimum average waiting time among non-preemptive algorithms but can starve long processes and needs burst prediction.',
        'SRTF is preemptive SJF: a newly arrived shorter job preempts the running one. Priority scheduling picks highest priority first; aging gradually raises priority to prevent starvation.',
        'Round Robin: each process gets a fixed time quantum in turn; preemptive and fair, good response time for interactive systems. Too small quantum means excessive context switches; too large behaves like FCFS.',
        'Formulas: Turnaround Time = Completion Time - Arrival Time. Waiting Time = Turnaround Time - Burst Time. Response Time = First CPU Time - Arrival Time.',
        'Multilevel queue scheduling separates processes into queues (foreground interactive, background batch) with different algorithms and priorities per queue.'
      ],
      example: '// Processes arrive at time 0: P1 burst 6, P2 burst 2, P3 burst 4\n// FCFS order P1,P2,P3: waiting = 0, 6, 8 -> avg = 14/3 = 4.67\n// SJF order P2,P3,P1: waiting = 0, 2, 6 -> avg = 8/3 = 2.67\n// SJF gives lower average waiting time here.\n// Round Robin quantum 2 would rotate P1,P2,P3,P1,P3,P1.',
      examPoints: [
        'Calculate average waiting and turnaround time for FCFS, SJF, SRTF, Priority and Round Robin with Gantt chart.',
        'Convoy effect in FCFS and starvation in SJF/Priority with aging solution.',
        'Effect of time quantum size in Round Robin on response time and context switches.'
      ],
      mcqs: [
        { q: 'Which algorithm gives minimum average waiting time (non-preemptive)?', options: ['FCFS', 'SJF', 'Round Robin', 'Priority'], answer: 1, explain: 'Shortest Job First is optimal for average waiting time.' },
        { q: 'Round Robin scheduling is:', options: ['Non-preemptive', 'Preemptive with time quantum', 'Based on priority only', 'Same as FCFS always'], answer: 1, explain: 'Each process runs for one quantum, then goes to ready queue end.' },
        { q: 'Turnaround time equals:', options: ['Burst time only', 'Completion time - Arrival time', 'Waiting time - Burst time', 'Response time + Burst time'], answer: 1, explain: 'It is total time from arrival to completion.' }
      ]
    },
    {
      slug: 'deadlock',
      title: 'Deadlock',
      intro: 'Deadlock is a situation where a set of processes are blocked forever, each waiting for a resource held by another process in the set. It commonly occurs with locks, files and devices. Four conditions must hold simultaneously for deadlock to occur, so breaking any one condition prevents it.',
      tamil: 'Deadlock என்றால் இரண்டு process-களும் ஒன்று வைத்திருக்கும் resource-க்காக இன்னொன்று காத்திருந்து, இரண்டுமே நகர முடியாமல் நிற்பது.',
      keyPoints: [
        'Four necessary conditions (Coffman): mutual exclusion (resource held by one process at a time), hold and wait (holds resources while requesting more), no preemption (resources released only voluntarily), circular wait (cycle of waiting processes).',
        'Resource Allocation Graph: processes and resources as nodes, request and assignment edges; a cycle indicates deadlock when each resource has a single instance.',
        'Prevention breaks one condition: request all resources at once (no hold and wait), impose a global ordering of resources (no circular wait), or allow preemption where safe.',
        'Avoidance uses extra information to keep the system in a safe state; Banker algorithm checks whether granting a request leaves a safe sequence for all processes to finish. It needs maximum claims in advance.',
        'Detection and recovery: periodically check for cycles; recover by aborting processes (victim selection) or preempting resources and rolling back.',
        'Ignore approach (ostrich algorithm) is used by many general-purpose OS when deadlock is rare, because prevention costs performance and complexity.'
      ],
      example: '// Deadlock example with two locks\n// Process P1: lock(A); then tries lock(B)\n// Process P2: lock(B); then tries lock(A)\n// P1 holds A waits for B; P2 holds B waits for A -> deadlock.\n// Fix: always acquire locks in same global order (A before B)\n// in every process. This breaks circular wait.',
      examPoints: [
        'State and explain the four Coffman conditions with an example.',
        'Banker algorithm: given allocation, max and available, find safe sequence and test a request.',
        'Compare deadlock prevention, avoidance, detection/recovery and ignore approaches.'
      ],
      mcqs: [
        { q: 'Which is NOT a necessary condition for deadlock?', options: ['Mutual exclusion', 'Circular wait', 'Preemption allowed', 'Hold and wait'], answer: 2, explain: 'Deadlock requires no preemption; allowing preemption breaks it.' },
        { q: 'Banker algorithm is used for:', options: ['Deadlock detection', 'Deadlock avoidance', 'CPU scheduling', 'Page replacement'], answer: 1, explain: 'It grants requests only if the system stays in a safe state.' },
        { q: 'A safe state means:', options: ['No process is running', 'There is a sequence where all processes can finish', 'Deadlock has occurred', 'Resources are unlimited'], answer: 1, explain: 'A safe sequence guarantees completion without deadlock.' }
      ]
    },
    {
      slug: 'memory-paging',
      title: 'Memory Management & Paging',
      intro: 'Memory management allocates RAM to processes, protects them from each other and allows programs larger than physical memory through virtual memory. Paging divides logical memory into fixed-size pages and physical memory into frames of the same size. A page table maps each page to its frame, and the MMU translates addresses at runtime.',
      tamil: 'Paging என்றால் memory-ஐச் சிறிய சிறிய சமமான page-களாகப் பிரித்து, தேவையான page-ஐ மட்டும் RAM-இல் வைப்பது; page table தான் address-ஐ மாற்றிக் கொடுக்கும்.',
      keyPoints: [
        'Logical address generated by CPU is split into page number and offset. Page table gives frame number; physical address = frame number combined with same offset. TLB is a fast cache of page table entries.',
        'Page fault occurs when a needed page is not in RAM; OS loads it from disk, updates the page table and restarts the instruction. Frequent page faults cause thrashing, where system spends more time paging than executing.',
        'Internal fragmentation is wasted space inside the last page of a process. Paging eliminates external fragmentation because any free frame can hold any page.',
        'Page replacement algorithms choose a victim page when RAM is full: FIFO (oldest loaded), LRU (least recently used, good but costly to track exactly), Optimal (replace page used farthest in future, theoretical best, not implementable).',
        'Belady anomaly: increasing frames can increase page faults with FIFO, but not with LRU or Optimal (stack algorithms).',
        'Segmentation divides memory by logical units like code, data and stack with variable sizes; it supports sharing and protection naturally but suffers external fragmentation.'
      ],
      example: '// Page size = 4 KB, logical address = page 2, offset 100\n// Page table: page 2 -> frame 5\n// Physical address = frame 5 base + offset 100\n// If page 2 entry is invalid (not in RAM): page fault,\n// OS loads page 2 from disk into a free frame,\n// updates page table, then instruction continues.',
      examPoints: [
        'Calculate physical address from logical address given page size and page table.',
        'Page replacement trace for FIFO, LRU and Optimal; count page faults for a reference string.',
        'Thrashing: causes, effects and solutions like working set model or reducing multiprogramming.'
      ],
      mcqs: [
        { q: 'Paging eliminates which fragmentation?', options: ['Internal', 'External', 'Both completely', 'None'], answer: 1, explain: 'Any free frame fits any page, so no external fragmentation; internal remains in last page.' },
        { q: 'A page fault means:', options: ['Page is corrupted', 'Needed page is not in RAM', 'RAM is empty', 'Program has a bug'], answer: 1, explain: 'OS must load the page from disk into memory.' },
        { q: 'Which page replacement is theoretically optimal?', options: ['FIFO', 'LRU', 'Optimal (future use)', 'Random'], answer: 2, explain: 'Replacing the page used farthest in future gives minimum faults.' }
      ]
    },
    {
      slug: 'file-systems',
      title: 'File Systems',
      intro: 'A file system organises data on storage devices into files and directories, providing naming, storage, retrieval, sharing and protection. The OS maintains metadata for each file such as size, permissions, timestamps and block locations. Different allocation methods decide how file blocks are placed on disk.',
      tamil: 'File system என்றால் disk-இல் file-களை folder folder ஆக ஒழுங்குபடுத்தி, பெயர் வைத்துப் பாதுகாப்பாக store செய்து எடுக்க உதவுவது.',
      keyPoints: [
        'File attributes: name, type, size, location, protection, owner and timestamps. Operations: create, open, read, write, seek, close and delete. Open file table tracks files currently in use.',
        'Directory structures: single-level, two-level, tree-structured (most common, paths like /home/user/notes.txt), acyclic graph (links/shortcuts) and general graph with cycle handling.',
        'Contiguous allocation stores file in consecutive blocks: fast sequential and random access, but external fragmentation and growth difficulty. Linked allocation chains blocks with pointers: no external fragmentation, but slow random access.',
        'Indexed allocation uses an index block containing pointers to all file blocks: supports direct access and no external fragmentation; Unix inode combines direct, single-indirect, double-indirect and triple-indirect pointers.',
        'Free space management: bitmap (bit per block, simple and compact), free list (linked list of free blocks), and grouping/counting variants.',
        'File protection: access control lists and Unix permission bits for owner/group/others with read, write, execute (for example rwxr-xr-- = 754). Journaling file systems log changes first to recover quickly after crashes.'
      ],
      example: '// Unix-style path and permissions\n// /home/student/notes/dbms.pdf\n// -rw-r--r--  student  24576  dbms.pdf\n// owner: read+write, group: read, others: read (= 644)\n// Inode stores metadata + block pointers;\n// directory entry maps file name -> inode number.',
      examPoints: [
        'Compare contiguous, linked and indexed allocation on access speed and fragmentation.',
        'Explain inode structure with direct and indirect pointers; calculate maximum file size.',
        'Directory structures and free-space management methods with diagrams.'
      ],
      mcqs: [
        { q: 'Which allocation supports direct access without external fragmentation?', options: ['Contiguous', 'Linked', 'Indexed', 'None'], answer: 2, explain: 'Index block points directly to each file block.' },
        { q: 'In Unix, file metadata and block pointers are stored in:', options: ['Directory only', 'Inode', 'Boot block', 'Superblock only'], answer: 1, explain: 'Inode holds attributes and pointers; directory maps name to inode.' },
        { q: 'Permission rwxr-xr-- in numeric form is:', options: ['644', '754', '777', '755'], answer: 1, explain: 'rwx=7, r-x=5, r--=4, so 754.' }
      ]
    }
  ]
}
];
