'use strict';
module.exports = [
{
  slug: 'javascript', name: 'JavaScript', icon: 'braces', color: '#d97706',
  description: 'Core JavaScript for web pages: variables, functions, DOM, and async data fetching.',
  topics: [
  {
    slug: 'variables-types-operators', title: 'Variables, Types & Operators',
    intro: 'A variable is a named box that stores a value in memory. In modern JavaScript we declare variables with let (value can change) and const (value cannot be reassigned), and every value has a type such as number, string, boolean, null, undefined, object, or symbol.',
    tamil: 'let என்றால் value-ஐ மாற்றலாம், const என்றால் மாற்ற முடியாது. Type சரிபார்க்க typeof பயன்படுத்துங்கள், equality-க்கு எப்போதும் === பயன்படுத்துங்கள்.',
    keyPoints: [
      'let is block-scoped and can be reassigned; const is block-scoped and cannot be reassigned after declaration, but a const object or array can still have its contents changed.',
      'var is the old function-scoped declaration; it is hoisted and can cause bugs, so modern code avoids var in favour of let and const.',
      'Primitive types are number, string, boolean, null, undefined, bigint, and symbol. Objects, arrays, and functions are reference types. typeof null returns "object", which is a historic JavaScript bug to remember for exams.',
      '== compares values after type conversion (5 == "5" is true), while === compares value and type without conversion (5 === "5" is false). Always prefer === and !==.',
      'Operators include arithmetic (+ - * / % **), assignment (+= -=), comparison (> < >= <=), logical (&& || !), and the ternary operator condition ? valueIfTrue : valueIfFalse. The + operator also joins strings: "5" + 2 gives "52", but "5" - 2 gives 3.'
    ],
    example: 'let marks = 85;\nconst college = "Madha";\nmarks = marks + 5;        // 90, allowed for let\nconsole.log(typeof marks); // "number"\nconsole.log(5 === "5");    // false\nconsole.log(5 == "5");     // true\nlet result = marks >= 40 ? "Pass" : "Fail";\nconsole.log(result);       // "Pass"',
    examPoints: [
      'Difference between let, const, and var (scope, reassignment, hoisting) is a favourite 5-mark question.',
      'Explain == vs === with an example, and why typeof null is "object".',
      'Write a program using the ternary operator to check pass/fail or odd/even.'
    ],
    mcqs: [
      { q: 'Which declaration cannot be reassigned?', options: ['var', 'let', 'const', 'function'], answer: 2, explain: 'const creates a binding that cannot be reassigned after declaration.' },
      { q: 'What is the value of 5 === "5"?', options: ['true', 'false', 'undefined', 'NaN'], answer: 1, explain: '=== checks type too, and number 5 is not the same type as string "5".' },
      { q: 'What does typeof null return?', options: ['"null"', '"undefined"', '"object"', '"number"'], answer: 2, explain: 'typeof null returns "object" due to a historic bug kept for compatibility.' }
    ]
  },
  {
    slug: 'functions-arrow-functions', title: 'Functions & Arrow Functions',
    intro: 'A function is a reusable block of code that takes inputs (parameters), does a task, and can return an output. Arrow functions are a shorter syntax for writing functions, introduced in ES6, and they do not have their own this keyword.',
    tamil: 'function என்றால் ஒரு வேலையைத் திரும்பத் திரும்ப செய்யத் தயார் செய்த code. Arrow function அதே வேலையைச் சிறிய syntax-இல் செய்யும்.',
    keyPoints: [
      'Function declaration: function add(a, b) { return a + b; }. Function declarations are hoisted, so they can be called before they appear in the code.',
      'Function expression stores a function in a variable: const add = function(a, b) { return a + b; }; It is not hoisted like a declaration.',
      'Arrow function: const add = (a, b) => a + b; With one parameter brackets are optional (x => x * 2), and with a single expression the return is implicit.',
      'Default parameters give a fallback value: function greet(name = "Student") { return "Hi " + name; }. Rest parameters collect extra arguments into an array: function sum(...nums) { }.',
      'Arrow functions inherit this from the surrounding scope, while regular functions get this from how they are called. This matters inside objects and event handlers. A callback is a function passed as an argument to another function, e.g. setTimeout(() => console.log("Done"), 1000).'
    ],
    example: 'function square(n) { return n * n; }\nconst cube = n => n * n * n;\nconst greet = (name = "Student") => "Hi " + name;\nconsole.log(square(4)); // 16\nconsole.log(cube(3));   // 27\nconsole.log(greet());   // "Hi Student"\n[1, 2, 3].forEach(n => console.log(n * 10)); // 10 20 30',
    examPoints: [
      'Compare function declaration, function expression, and arrow function with syntax examples.',
      'Explain default parameters, rest parameters, and callback functions.',
      'Why do arrow functions not have their own this? Give one example.'
    ],
    mcqs: [
      { q: 'Which is a correct arrow function that doubles x?', options: ['const d = x => x * 2;', 'const d = x -> x * 2;', 'const d => x * 2;', 'arrow d(x) { x * 2 }'], answer: 0, explain: 'Arrow syntax is parameters, then =>, then the body or expression.' },
      { q: 'What does greet() print for const greet = (name = "Student") => "Hi " + name; ?', options: ['Hi undefined', 'Hi Student', 'Error', 'Hi name'], answer: 1, explain: 'The default parameter "Student" is used when no argument is passed.' },
      { q: 'Arrow functions get this from:', options: ['The object calling them', 'The surrounding scope', 'The window always', 'They create a new this'], answer: 1, explain: 'Arrow functions inherit this lexically from the enclosing scope.' }
    ]
  },
  {
    slug: 'arrays-objects', title: 'Arrays & Objects',
    intro: 'An array is an ordered list of values accessed by index starting from 0. An object is a collection of key-value pairs used to describe one thing, such as a student with name, age, and marks.',
    tamil: 'Array என்றால் வரிசையாக வைத்த list, index 0-இல் இருந்து தொடங்கும். Object என்றால் ஒரு நபரின் details-ஐ key-value ஆக வைத்திருக்கும்.',
    keyPoints: [
      'Array methods: push adds at the end, pop removes from the end, shift removes from the start, unshift adds at the start, and length gives the number of elements.',
      'map transforms every element and returns a new array; filter returns only elements passing a test; reduce combines elements into one value, e.g. a total. forEach only loops and returns undefined.',
      'Objects use dot notation student.name or bracket notation student["name"]. Bracket notation is needed when the key is in a variable or contains spaces.',
      'Destructuring extracts values quickly: const { name, marks } = student; and const [first, second] = numbers;. The spread operator copies/merges: const copy = [...numbers]; const merged = { ...student, grade: "A" };',
      'JSON is the text format for exchanging object data: JSON.stringify(obj) converts an object to a string, and JSON.parse(str) converts it back to an object.'
    ],
    example: 'const marks = [70, 85, 90, 60];\nconst total = marks.reduce((sum, m) => sum + m, 0); // 305\nconst passed = marks.filter(m => m >= 40);          // all four\nconst doubled = marks.map(m => m * 2);\nconst student = { name: "Sreejith", dept: "CS", marks: 90 };\nconst { name, dept } = student;\nconsole.log(name, dept, total); // Sreejith CS 305',
    examPoints: [
      'Differentiate map, filter, reduce, and forEach with one example each.',
      'Explain destructuring and spread operator for arrays and objects.',
      'Write a program to find the total and average of marks using reduce.'
    ],
    mcqs: [
      { q: 'Which method returns a new array with transformed elements?', options: ['forEach', 'map', 'push', 'pop'], answer: 1, explain: 'map applies a function to each element and returns a new array.' },
      { q: 'What is [10, 20, 30][1]?', options: ['10', '20', '30', 'undefined'], answer: 1, explain: 'Indexes start at 0, so index 1 is the second element, 20.' },
      { q: 'Which converts an object to a JSON string?', options: ['JSON.parse', 'JSON.stringify', 'Object.keys', 'Array.from'], answer: 1, explain: 'JSON.stringify turns a JavaScript object into JSON text.' }
    ]
  },
  {
    slug: 'dom-manipulation-events', title: 'DOM Manipulation & Events',
    intro: 'The DOM (Document Object Model) is the browser representation of an HTML page as a tree of objects that JavaScript can read and change. Events are actions like clicks, typing, and form submission that JavaScript can listen to and respond to.',
    tamil: 'DOM என்றால் HTML page-இன் JavaScript வடிவம். Button click, typing எல்லாமே events; addEventListener வைத்து அதைப் பிடிக்கலாம்.',
    keyPoints: [
      'Select elements with document.getElementById("id"), document.querySelector(".class") for the first match, and document.querySelectorAll("li") for all matches as a NodeList.',
      'Change content with textContent (safe plain text) or innerHTML (parses HTML, so avoid it with untrusted user input to prevent XSS attacks). Change styles with element.style.color = "red" or better, element.classList.add("active").',
      'Create elements with document.createElement("li"), set their text, then add them with parent.appendChild(child). Remove with element.remove().',
      'Attach events with element.addEventListener("click", handler). The handler receives an event object; event.target is the clicked element and event.preventDefault() stops default behaviour like form reload.',
      'Event bubbling means a click on a child also triggers handlers on its parents. Event delegation uses one listener on a parent to handle clicks on many children, which is efficient for lists.'
    ],
    example: 'const btn = document.querySelector("#addBtn");\nconst list = document.querySelector("#list");\nconst input = document.querySelector("#item");\nbtn.addEventListener("click", () => {\n  const li = document.createElement("li");\n  li.textContent = input.value;\n  list.appendChild(li);\n  input.value = "";\n});',
    examPoints: [
      'Explain the DOM tree and methods to select, create, and modify elements.',
      'Difference between textContent and innerHTML, including the XSS risk.',
      'What is event bubbling and event delegation? Explain with a list example.'
    ],
    mcqs: [
      { q: 'Which method selects the first element matching a CSS selector?', options: ['getElementById', 'querySelector', 'querySelectorAll', 'createElement'], answer: 1, explain: 'querySelector returns the first element matching the CSS selector.' },
      { q: 'Which is safest for showing user-typed text?', options: ['innerHTML', 'textContent', 'document.write', 'outerHTML'], answer: 1, explain: 'textContent inserts plain text, so typed HTML cannot run as code.' },
      { q: 'event.preventDefault() is used to:', options: ['Stop bubbling', 'Stop the default browser action', 'Remove the element', 'Reload the page'], answer: 1, explain: 'It prevents defaults such as a form submission reloading the page.' }
    ]
  },
  {
    slug: 'async-promises-fetch', title: 'Async: Promises, async/await & fetch',
    intro: 'JavaScript runs one task at a time, but slow work like fetching data from a server should not freeze the page. Promises represent a future result, and async/await is a clean syntax to write asynchronous code that reads like normal step-by-step code.',
    tamil: 'Server-இல் இருந்து data வரும் வரை page freeze ஆகக் கூடாது, அதுதான் async. await என்றால் "data வரும் வரை wait செய், ஆனால் page-ஐ block செய்யாதே".',
    keyPoints: [
      'A Promise has three states: pending (waiting), fulfilled (success, handled by .then), and rejected (failure, handled by .catch). .finally runs in both cases.',
      'async makes a function return a Promise. Inside it, await pauses that function until the Promise settles, without blocking the whole page.',
      'fetch(url) returns a Promise of a Response. You must await response.json() to read JSON data; fetch only rejects on network failure, so check response.ok for HTTP errors like 404.',
      'Always wrap await code in try/catch to handle errors and show a friendly message instead of crashing.',
      'The event loop runs synchronous code first, then queued callbacks. So console.log after setTimeout(..., 0) still prints before the timer callback.'
    ],
    example: 'async function loadStudents() {\n  try {\n    const res = await fetch("https://api.example.com/students");\n    if (!res.ok) throw new Error("HTTP " + res.status);\n    const data = await res.json();\n    console.log(data);\n  } catch (err) {\n    console.log("Could not load data. Try again.");\n  }\n}\nloadStudents();',
    examPoints: [
      'Explain Promise states and the roles of then, catch, and finally.',
      'Rewrite a .then chain using async/await with try/catch.',
      'Why must response.ok be checked even when fetch succeeds?'
    ],
    mcqs: [
      { q: 'The three states of a Promise are:', options: ['Start, run, stop', 'Pending, fulfilled, rejected', 'Open, closed, done', 'Wait, load, error'], answer: 1, explain: 'A Promise is pending, then either fulfilled or rejected.' },
      { q: 'await can be used directly inside:', options: ['Any function', 'An async function', 'A loop only', 'An if block only'], answer: 1, explain: 'await is allowed inside async functions (and at module top level).' },
      { q: 'fetch rejects its Promise when:', options: ['HTTP status is 404', 'HTTP status is 500', 'There is a network failure', 'JSON is empty'], answer: 2, explain: 'fetch rejects only on network failure; HTTP errors still resolve, so check res.ok.' }
    ]
  }
  ]
},
{
  slug: 'software-engineering', name: 'Software Engineering', icon: 'settings', color: '#2563eb',
  description: 'How software is planned, built, tested, and managed in a team, step by step.',
  topics: [
  {
    slug: 'sdlc-models-waterfall-agile', title: 'SDLC & Models (Waterfall/Agile)',
    intro: 'The Software Development Life Cycle (SDLC) is the step-by-step process of building software: requirement analysis, design, coding, testing, deployment, and maintenance. Different models arrange these steps in different ways, mainly Waterfall (one phase after another) and Agile (small repeated cycles).',
    tamil: 'SDLC என்றால் software உருவாக்கும் steps-இன் வரிசை. Waterfall என்றால் ஒரு step முடிந்து அடுத்த step, Agile என்றால் சிறிய சிறிய cycle-இல் திரும்பத் திரும்ப improve செய்வது.',
    keyPoints: [
      'SDLC phases: Requirement Analysis (what to build), Design (how it will look/work), Implementation or Coding, Testing, Deployment (release to users), and Maintenance (fixing and updating after release).',
      'Waterfall model completes each phase fully before the next begins, like water flowing down. It suits projects with clear, fixed requirements, but changes are costly and users see the product only at the end.',
      'Agile model builds software in short iterations called sprints (usually 1-4 weeks). Each sprint delivers a working part, feedback is taken, and priorities can change. Scrum and Kanban are popular Agile frameworks.',
      'Other models: Spiral model focuses on risk analysis in repeated loops, suitable for large risky projects. Prototype model builds a quick sample first to understand unclear requirements. V-Model pairs each development phase with a matching testing phase.',
      'Choosing a model depends on requirement clarity, project size, risk, time, and how often the customer wants to see progress.'
    ],
    example: 'Waterfall example: A college attendance system with fixed rules.\nRequirements -> Design -> Code -> Test -> Deploy (once, at the end)\n\nAgile example: A shopping app that changes often.\nSprint 1: Login + product list\nSprint 2: Cart + payment\nSprint 3: Offers + reviews (feedback after every sprint)',
    examPoints: [
      'Draw and explain the Waterfall model with advantages and disadvantages.',
      'Compare Waterfall and Agile (requirements, feedback, delivery, cost of change).',
      'Explain Spiral and Prototype models and when each is used.'
    ],
    mcqs: [
      { q: 'In which model is each phase completed before the next begins?', options: ['Agile', 'Waterfall', 'Spiral', 'Prototype'], answer: 1, explain: 'Waterfall is sequential: one phase finishes fully before the next starts.' },
      { q: 'A sprint in Agile usually lasts:', options: ['1 day', '1-4 weeks', '6 months', '1 year'], answer: 1, explain: 'Scrum sprints are short iterations, commonly 1 to 4 weeks.' },
      { q: 'Which model is best when requirements are unclear?', options: ['Waterfall', 'V-Model', 'Prototype', 'Big Bang'], answer: 2, explain: 'A prototype lets users see and correct the idea early.' }
    ]
  },
  {
    slug: 'requirement-analysis-srs', title: 'Requirement Analysis & SRS',
    intro: 'Requirement analysis is finding out exactly what the customer and users need from the software before building it. The SRS (Software Requirements Specification) is the formal document that records these requirements clearly so developers, testers, and customers share one understanding.',
    tamil: 'Customer-க்கு என்ன வேண்டும் என்று முதலில் தெளிவாகப் புரிந்துகொள்வதுதான் requirement analysis. அதை document செய்வதுதான் SRS.',
    keyPoints: [
      'Functional requirements say what the system must do, e.g. "The system shall allow students to view attendance by register number." Non-functional requirements say how well it must work, e.g. speed, security, reliability, and usability.',
      'Requirements are gathered by interviews, questionnaires, observation, document study, and brainstorming with users and stakeholders.',
      'A good requirement is clear, complete, consistent, verifiable (testable), and feasible. Vague words like "fast" or "user-friendly" should be replaced with measurable values, e.g. "page loads within 2 seconds".',
      'The SRS typically contains introduction, overall description, functional requirements, non-functional requirements, interface requirements, and constraints. IEEE 830 is the well-known SRS standard format.',
      'Feasibility study checks whether the project is possible: technical (technology available?), economic (cost vs benefit), operational (will users accept it?), and schedule feasibility.'
    ],
    example: 'Functional requirement:\n"The system shall send an OTP to the student mobile number for login."\n\nNon-functional requirement:\n"The OTP shall arrive within 30 seconds and expire in 5 minutes."\n\nBad requirement: "The app should be fast and nice."\nGood requirement: "The home page shall load within 2 seconds on 4G."',
    examPoints: [
      'Differentiate functional and non-functional requirements with examples.',
      'Explain the structure of an SRS document and qualities of a good SRS.',
      'What is a feasibility study? Explain its types.'
    ],
    mcqs: [
      { q: 'SRS stands for:', options: ['Software Requirement System', 'Software Requirements Specification', 'System Requirement Software', 'Software Resource Sheet'], answer: 1, explain: 'SRS is the Software Requirements Specification document.' },
      { q: '"The page shall load within 2 seconds" is a:', options: ['Functional requirement', 'Non-functional requirement', 'Design requirement', 'Coding rule'], answer: 1, explain: 'Speed is a quality of the system, so it is non-functional.' },
      { q: 'Which is NOT a requirement gathering method?', options: ['Interview', 'Questionnaire', 'Observation', 'Compilation'], answer: 3, explain: 'Compilation converts code; it does not gather requirements.' }
    ]
  },
  {
    slug: 'uml-diagrams', title: 'UML Diagrams',
    intro: 'UML (Unified Modeling Language) is a standard set of diagrams used to design and explain a software system before coding. Structural diagrams show the static parts of the system, while behavioural diagrams show how it behaves and interacts over time.',
    tamil: 'UML என்றால் software-இன் blueprint வரையும் diagram language. Code எழுதுவதற்கு முன்பு design தெளிவாகும்.',
    keyPoints: [
      'Use Case Diagram shows actors (users/external systems) and the use cases (actions) they perform, e.g. Student -> View Attendance. It captures functional requirements from the user point of view.',
      'Class Diagram shows classes with attributes and methods, and relationships: association, aggregation (has-a, weak), composition (part-of, strong), inheritance (is-a), and multiplicity such as 1 to many.',
      'Sequence Diagram shows objects exchanging messages in time order, top to bottom, e.g. User -> Login Page -> Database -> response. It is ideal for explaining one scenario step by step.',
      'Activity Diagram shows workflow with start/end nodes, actions, decisions (diamond), and parallel flows (fork/join bars). State Diagram shows how an object changes states, e.g. Order: Placed -> Paid -> Shipped -> Delivered.',
      'Component and Deployment diagrams show software parts and hardware nodes where they run. In exams, draw neatly, label actors/classes, and write a short explanation below the diagram.'
    ],
    example: 'Use Case (Attendance App):\nActor: Student  -> Login, View Attendance\nActor: Staff    -> Mark Attendance, View Report\nActor: Admin    -> Manage Users, Set Day Order\n\nClass example:\nStudent { regNo, name, dept; viewAttendance() }\nDepartment 1 ---- * Student   (one dept, many students)',
    examPoints: [
      'Draw a use case diagram for a library/ATM/attendance system with actors.',
      'Explain class diagram relationships: association, aggregation, composition, inheritance.',
      'Draw a sequence diagram for login or online payment with messages in order.'
    ],
    mcqs: [
      { q: 'Which diagram shows actors and their actions?', options: ['Class diagram', 'Use case diagram', 'Deployment diagram', 'Component diagram'], answer: 1, explain: 'Use case diagrams show actors interacting with use cases.' },
      { q: 'In a class diagram, inheritance means:', options: ['Has-a', 'Part-of', 'Is-a', 'Uses-a'], answer: 2, explain: 'Inheritance is an is-a relationship, e.g. Dog is-a Animal.' },
      { q: 'A sequence diagram mainly shows:', options: ['Hardware layout', 'Messages in time order', 'Database tables', 'Class attributes'], answer: 1, explain: 'Sequence diagrams order object messages from top to bottom over time.' }
    ]
  },
  {
    slug: 'software-testing', title: 'Software Testing (Unit/Integration/System)',
    intro: 'Software testing is checking whether software works correctly and finding defects before users do. Testing is done at levels: unit testing checks small parts, integration testing checks combined parts, and system testing checks the complete software.',
    tamil: 'Testing என்றால் software சரியாக work ஆகிறதா என்று சரிபார்த்து bug கண்டுபிடிப்பது. சிறிய part, சேர்ந்த part, முழு system என்று மூன்று level.',
    keyPoints: [
      'Unit testing tests one function or module alone, usually by the developer using frameworks like JUnit or Jest. Example: test that add(2, 3) returns 5, including edge cases like add(0, 0).',
      'Integration testing tests whether modules work together, e.g. login page with the database. Approaches include top-down, bottom-up, and big-bang integration.',
      'System testing tests the complete application against requirements: functional behaviour, performance, security, and usability. Acceptance testing is done by the customer (UAT) to decide whether to accept the product. Alpha testing is in-house, beta testing is by real users outside.',
      'Black box testing checks input and output without seeing code (equivalence partitioning, boundary value analysis). White box testing checks internal code paths, branches, and statements.',
      'Verification asks "Are we building the product right?" (reviews, walkthroughs). Validation asks "Are we building the right product?" (actual testing). A test case contains test ID, input, steps, expected result, and actual result.'
    ],
    example: 'Unit test (Jest style):\ntest("add works", () => { expect(add(2, 3)).toBe(5); });\n\nBoundary value test for marks 0-100:\nTest -1 (invalid), 0 (valid), 100 (valid), 101 (invalid).\nBugs hide at boundaries, so always test the edges.',
    examPoints: [
      'Explain levels of testing: unit, integration, system, acceptance.',
      'Compare black box and white box testing with techniques.',
      'Difference between verification and validation, alpha and beta testing.'
    ],
    mcqs: [
      { q: 'Testing a single function alone is called:', options: ['System testing', 'Unit testing', 'Acceptance testing', 'Beta testing'], answer: 1, explain: 'Unit testing checks the smallest testable part, like one function.' },
      { q: 'Black box testing is based on:', options: ['Internal code paths', 'Input and output behaviour', 'Database structure', 'Compiler output'], answer: 1, explain: 'Black box testing ignores internal code and checks behaviour.' },
      { q: 'Beta testing is performed by:', options: ['Developers only', 'Real users outside the company', 'The compiler', 'Test managers only'], answer: 1, explain: 'Beta testing releases the product to real users for feedback.' }
    ]
  },
  {
    slug: 'project-management-basics', title: 'Project Management Basics',
    intro: 'Software project management is planning, organising, and controlling people, time, cost, and quality so a project finishes successfully. The project manager estimates effort, schedules tasks, manages risks, and keeps the team and customer informed.',
    tamil: 'Project management என்றால் time, cost, quality மூன்றையும் balance செய்து project-ஐ முடிப்பது. Plan இல்லாமல் தொடங்கினால் project late ஆகும்.',
    keyPoints: [
      'The triple constraint: scope, time, and cost are linked with quality in the centre. Increasing scope usually needs more time or money; cutting time can reduce quality.',
      'Estimation techniques: COCOMO estimates effort from lines of code (Basic, Intermediate, Detailed models). Function Point analysis estimates from features like inputs, outputs, and files, independent of programming language.',
      'Scheduling tools: a Gantt chart shows tasks as bars over time. PERT/CPM network diagrams show task dependencies; the critical path is the longest chain of dependent tasks and decides the minimum project duration.',
      'Risk management means identifying risks (staff leaving, technology failure, requirement change), analysing their probability and impact, and planning responses: avoid, mitigate, transfer, or accept.',
      'Team structures include democratic (chief programmer is equal), controlled centralised, and controlled decentralised. Good management also needs configuration management (version control with Git), quality assurance, and regular reviews.'
    ],
    example: 'Critical path example:\nDesign (3 days) -> Coding (5 days) -> Testing (2 days) = 10 days\nDocumentation (4 days) runs in parallel.\nProject cannot finish before 10 days, because the\nDesign-Coding-Testing chain is the critical path.\nDelay in any critical task delays the whole project.',
    examPoints: [
      'Explain COCOMO model and its three levels.',
      'What is the critical path? Find it from a given PERT network.',
      'Explain risk identification, analysis, and mitigation with examples.'
    ],
    mcqs: [
      { q: 'The critical path is:', options: ['The shortest task chain', 'The longest dependent task chain', 'The costliest task', 'The first task'], answer: 1, explain: 'The longest chain of dependent tasks decides minimum duration.' },
      { q: 'COCOMO estimates effort based mainly on:', options: ['Number of users', 'Lines of code', 'Screen size', 'Team age'], answer: 1, explain: 'COCOMO uses estimated size in KLOC to predict effort and time.' },
      { q: 'Scope, time, and cost are known as:', options: ['Triple constraint', 'Three models', 'SDLC phases', 'Testing levels'], answer: 0, explain: 'Changing one of scope, time, or cost affects the others and quality.' }
    ]
  }
  ]
},
{
  slug: 'discrete-mathematics', name: 'Discrete Mathematics', icon: 'sigma', color: '#7c3aed',
  description: 'Sets, logic, functions, graphs, and counting methods used throughout computer science.',
  topics: [
  {
    slug: 'sets-relations', title: 'Sets & Relations',
    intro: 'A set is a well-defined collection of distinct objects, written like A = {1, 2, 3}. A relation connects elements of one set to elements of another (or the same) set, and it is formally a subset of the Cartesian product A x B.',
    tamil: 'Set என்றால் தனித்தனி பொருள்களின் collection, duplicate கிடையாது. Relation என்றால் இரண்டு set element-களுக்கும் உள்ள தொடர்பு.',
    keyPoints: [
      'Set operations: union A U B (in A or B or both), intersection A n B (in both), difference A - B (in A but not B), and complement A-prime (not in A, within universal set U). De Morgan laws: (A U B)-prime = A-prime n B-prime.',
      'If A has m elements and B has n elements, the Cartesian product A x B has m x n ordered pairs. The power set P(A), the set of all subsets of A, has 2^n elements when A has n elements.',
      'A relation R on a set A is reflexive if (a,a) is in R for every a; symmetric if (a,b) in R implies (b,a) in R; transitive if (a,b) and (b,c) in R imply (a,c) in R. Antisymmetric means (a,b) and (b,a) together imply a = b.',
      'An equivalence relation is reflexive, symmetric, and transitive; it divides the set into equivalence classes, e.g. "same remainder when divided by 3" on integers. A partial order is reflexive, antisymmetric, and transitive, e.g. "less than or equal to" or divisibility.',
      'Inclusion-exclusion: |A U B| = |A| + |B| - |A n B|. For three sets, add singles, subtract pairwise intersections, then add back the triple intersection.'
    ],
    example: 'A = {1, 2, 3}, B = {3, 4}\nA U B = {1, 2, 3, 4}\nA n B = {3}\nA - B = {1, 2}\n|A x B| = 3 x 2 = 6 ordered pairs\nP(A) has 2^3 = 8 subsets:\n{}, {1}, {2}, {3}, {1,2}, {1,3}, {2,3}, {1,2,3}',
    examPoints: [
      'Prove De Morgan laws or distributive laws using membership tables/elements.',
      'Check whether a given relation is equivalence or partial order, justifying each property.',
      'Use inclusion-exclusion to find students passing in at least one subject.'
    ],
    mcqs: [
      { q: 'If A = {1,2,3,4}, how many elements does P(A) have?', options: ['4', '8', '16', '12'], answer: 2, explain: 'Power set size is 2^n = 2^4 = 16.' },
      { q: 'An equivalence relation must be:', options: ['Reflexive, symmetric, transitive', 'Reflexive, antisymmetric, transitive', 'Only symmetric', 'Only transitive'], answer: 0, explain: 'Equivalence = reflexive + symmetric + transitive.' },
      { q: 'If |A| = 10, |B| = 8, |A n B| = 3, then |A U B| is:', options: ['21', '15', '18', '5'], answer: 1, explain: '|A U B| = 10 + 8 - 3 = 15 by inclusion-exclusion.' }
    ]
  },
  {
    slug: 'logic-truth-tables', title: 'Logic & Truth Tables',
    intro: 'Propositional logic studies statements that are either true (T) or false (F) and how they combine using connectives like AND, OR, NOT, implication, and biconditional. A truth table lists every possible combination of truth values and the final result.',
    tamil: 'Logic என்றால் statement true-ஆ false-ஆ என்று சரிபார்க்கும் முறை. Truth table-இல் எல்லா combination-உம் வரிசையாக எழுதி answer கண்டுபிடிக்கலாம்.',
    keyPoints: [
      'Connectives: negation ~p (not p), conjunction p ^ q (p AND q, true only when both true), disjunction p v q (p OR q, false only when both false), implication p -> q (false only when p is true and q is false), biconditional p <-> q (true when both have the same value).',
      'For n variables, a truth table has 2^n rows. Build columns step by step: first the variables, then small parts, then the full expression.',
      'A tautology is always true, e.g. p v ~p. A contradiction is always false, e.g. p ^ ~p. A contingency is sometimes true and sometimes false.',
      'Important equivalences: p -> q is equivalent to ~p v q; contrapositive ~q -> ~p has the same truth value as p -> q. De Morgan: ~(p ^ q) = ~p v ~q and ~(p v q) = ~p ^ ~q.',
      'Predicates and quantifiers: universal quantifier "for all x" and existential quantifier "there exists x". Negation swaps them: not(for all x, P(x)) = there exists x with not P(x).'
    ],
    example: 'Truth table for p -> q:\np=T, q=T  =>  p->q = T\np=T, q=F  =>  p->q = F   (only false case)\np=F, q=T  =>  p->q = T\np=F, q=F  =>  p->q = T\n\nMemory trick: "If I study (p), I pass (q)" is broken\nonly when I study but still do not pass.',
    examPoints: [
      'Construct the truth table for a given expression and state tautology/contradiction/contingency.',
      'Prove logical equivalence, e.g. p -> q and ~p v q, using truth tables.',
      'Write statements using quantifiers and find their negations.'
    ],
    mcqs: [
      { q: 'p -> q is false only when:', options: ['p=T, q=T', 'p=T, q=F', 'p=F, q=T', 'p=F, q=F'], answer: 1, explain: 'Implication fails only when the premise is true but conclusion false.' },
      { q: 'A truth table with 3 variables has how many rows?', options: ['3', '6', '8', '9'], answer: 2, explain: 'Rows = 2^n = 2^3 = 8.' },
      { q: 'p v ~p is a:', options: ['Contradiction', 'Contingency', 'Tautology', 'Predicate'], answer: 2, explain: 'p or not p is always true, so it is a tautology.' }
    ]
  },
  {
    slug: 'functions', title: 'Functions',
    intro: 'A function f from set A to set B assigns exactly one output in B to every input in A, written f: A -> B. Functions model input-output behaviour everywhere in computer science, from formulas to program methods.',
    tamil: 'Function என்றால் ஒவ்வொரு input-க்கும் சரியாக ஒரு output தான் வர வேண்டும். ஒரு input-க்கு இரண்டு output வந்தால் அது function இல்லை.',
    keyPoints: [
      'Domain is the set of inputs A, codomain is the declared output set B, and range (image) is the set of outputs actually produced. Range is always a subset of codomain.',
      'Injective (one-to-one): different inputs give different outputs; f(a) = f(b) implies a = b. Example f(x) = 2x is injective, but f(x) = x^2 on all reals is not, since f(2) = f(-2) = 4.',
      'Surjective (onto): every element of the codomain is hit by at least one input, i.e. range = codomain. f(x) = 2x from reals to reals is surjective; f(x) = x^2 to reals is not, since negative values are never produced.',
      'Bijective means both injective and surjective. Only bijective functions have an inverse function f^-1 that undoes them, e.g. f(x) = 2x + 3 has inverse f^-1(x) = (x - 3)/2.',
      'Composition applies one function after another: (g o f)(x) = g(f(x)), read right to left. In general g o f is not equal to f o g. Floor function floor(x) rounds down, ceiling ceil(x) rounds up.'
    ],
    example: 'f(x) = 2x + 3, g(x) = x^2\nf(4) = 11\n(g o f)(2) = g(f(2)) = g(7) = 49\n(f o g)(2) = f(g(2)) = f(4) = 11\nSo composition order matters.\nInverse of f: y = 2x + 3  =>  x = (y - 3)/2\nf^-1(x) = (x - 3)/2, check f^-1(11) = 4.',
    examPoints: [
      'Check whether a given function is injective, surjective, or bijective with proof.',
      'Find the inverse of a function and verify f(f^-1(x)) = x.',
      'Compute compositions g o f and f o g and compare results.'
    ],
    mcqs: [
      { q: 'f(x) = x^2 from reals to reals is:', options: ['Injective and surjective', 'Neither injective nor surjective', 'Only injective', 'Only surjective'], answer: 1, explain: 'f(2)=f(-2) breaks injectivity; negatives are never outputs, breaking surjectivity.' },
      { q: 'A function has an inverse only if it is:', options: ['Injective only', 'Surjective only', 'Bijective', 'Constant'], answer: 2, explain: 'Inverse exists exactly when the function is bijective.' },
      { q: 'If f(x) = x + 1 and g(x) = 3x, then (g o f)(2) is:', options: ['7', '9', '6', '8'], answer: 1, explain: '(g o f)(2) = g(f(2)) = g(3) = 9.' }
    ]
  },
  {
    slug: 'graph-theory-basics', title: 'Graph Theory Basics',
    intro: 'A graph is a set of vertices (nodes) connected by edges, written G = (V, E). Graphs model networks, maps, friendships, and web pages, and they are a foundation of algorithms and data structures.',
    tamil: 'Graph என்றால் points (vertices) மற்றும் அதை இணைக்கும் lines (edges). Network, map, friends connection எல்லாவற்றுக்கும் graph தான் base.',
    keyPoints: [
      'Degree of a vertex is the number of edges touching it. Handshaking lemma: sum of all degrees = 2 x number of edges, so the number of vertices with odd degree is always even.',
      'A path is a sequence of vertices joined by edges without repeating vertices; a cycle is a path that returns to the start. A graph is connected if every pair of vertices has a path between them.',
      'Special graphs: complete graph K_n has every pair connected, with n(n-1)/2 edges. A tree is a connected graph with no cycles; a tree with n vertices has exactly n-1 edges. Bipartite graph vertices split into two groups with edges only between groups.',
      'Eulerian trail uses every edge exactly once: possible when zero or two vertices have odd degree (circuit when zero). Hamiltonian cycle visits every vertex exactly once and returns to the start.',
      'Graph representation: adjacency matrix is an n x n table (good for dense graphs, O(n^2) space); adjacency list stores neighbours per vertex (better for sparse graphs). BFS uses a queue, DFS uses a stack/recursion.'
    ],
    example: 'Vertices A, B, C, D with edges AB, BC, CD, DA, AC.\nDegrees: A=3, B=2, C=3, D=2. Sum = 10 = 2 x 5 edges. OK.\nOdd-degree vertices: A and C (exactly two),\nso an Eulerian trail exists from A to C:\nA-B-C-D-A-C uses every edge exactly once.',
    examPoints: [
      'State and apply the handshaking lemma to find missing degrees or edges.',
      'Check whether a graph has an Eulerian trail/circuit or Hamiltonian cycle.',
      'Compare adjacency matrix and adjacency list; explain BFS and DFS order.'
    ],
    mcqs: [
      { q: 'A tree with 10 vertices has how many edges?', options: ['10', '9', '11', '20'], answer: 1, explain: 'A tree with n vertices always has n - 1 = 9 edges.' },
      { q: 'Sum of degrees in any graph equals:', options: ['Number of edges', '2 x number of edges', 'Number of vertices', '2 x number of vertices'], answer: 1, explain: 'Each edge contributes 2 to the degree sum (handshaking lemma).' },
      { q: 'K5, the complete graph on 5 vertices, has how many edges?', options: ['5', '10', '20', '25'], answer: 1, explain: 'Edges = n(n-1)/2 = 5 x 4 / 2 = 10.' }
    ]
  },
  {
    slug: 'combinatorics-permutation-combination', title: 'Combinatorics: Permutation & Combination',
    intro: 'Combinatorics is the mathematics of counting arrangements and selections without listing them all. Permutation counts arrangements where order matters, while combination counts selections where order does not matter.',
    tamil: 'Order முக்கியம் என்றால் permutation, order முக்கியம் இல்லை என்றால் combination. Password arrange செய்வது permutation, team select செய்வது combination.',
    keyPoints: [
      'Factorial n! = n x (n-1) x ... x 1, with 0! = 1. Permutation nPr = n! / (n-r)! counts ordered arrangements of r items chosen from n.',
      'Combination nCr = n! / (r! (n-r)!) counts unordered selections of r items from n. Note nCr = nC(n-r), e.g. choosing 8 from 10 equals choosing 2 to leave out.',
      'Multiplication principle: if one task has m ways and another has n ways, together they have m x n ways. Addition principle: for either-or choices with no overlap, add the ways.',
      'Arrangements with repetition: n^r when each of r places can repeat n choices (e.g. 4-digit PIN: 10^4 = 10000). Arranging repeated letters: divide by factorials of repeats, e.g. BANANA has 6!/(3! 2!) = 60 arrangements.',
      'Pigeonhole principle: if n+1 items go into n boxes, at least one box has two or more items. Example: among 13 people, at least two share a birth month.'
    ],
    example: 'From 5 students, choose a President and Secretary (order matters):\n5P2 = 5! / 3! = 5 x 4 = 20 ways.\n\nFrom 5 students, choose a 2-member team (order does not matter):\n5C2 = 5! / (2! 3!) = 10 ways.\n\nTrick: nPr = nCr x r!  (select first, then arrange).',
    examPoints: [
      'Word problems: decide permutation vs combination and justify the choice.',
      'Arrangements of letters with repeated letters, and arrangements with conditions (together/apart).',
      'Prove identities like nCr = nC(n-r) and apply the pigeonhole principle.'
    ],
    mcqs: [
      { q: 'In how many ways can 3 books be arranged on a shelf?', options: ['3', '6', '9', '27'], answer: 1, explain: 'Arrangements = 3! = 6.' },
      { q: 'Choosing a 2-member committee from 6 people can be done in:', options: ['30 ways', '15 ways', '12 ways', '36 ways'], answer: 1, explain: '6C2 = 6!/(2!4!) = 15; order does not matter in a committee.' },
      { q: 'What is 0! ?', options: ['0', '1', 'Undefined', 'Infinite'], answer: 1, explain: 'By definition 0! = 1, which keeps nCr formulas consistent.' }
    ]
  }
  ]
},
{
  slug: 'general-english', name: 'General English', icon: 'book-open', color: '#059669',
  description: 'Grammar and writing skills for exams, interviews, and clear everyday English.',
  topics: [
  {
    slug: 'parts-of-speech', title: 'Parts of Speech',
    intro: 'Parts of speech are the eight categories every English word belongs to based on its job in a sentence: noun, pronoun, verb, adjective, adverb, preposition, conjunction, and interjection. Identifying them is the first step to correct sentence structure.',
    tamil: 'ஒவ்வொரு English word-க்கும் sentence-இல் ஒரு வேலை இருக்கிறது, அதுதான் parts of speech. Noun பெயர், verb செயல், adjective அதை describe செய்யும்.',
    keyPoints: [
      'Noun names a person, place, thing, or idea (student, Chennai, book, honesty). Pronoun replaces a noun (he, she, they, it, who) to avoid repetition.',
      'Verb shows action or state (run, write, is, have). Every complete sentence needs a verb. Helping verbs (is, have, will, can) support the main verb.',
      'Adjective describes a noun (a tall student, three books). Adverb describes a verb, adjective, or another adverb and answers how, when, where, or how much (runs quickly, very tall, yesterday).',
      'Preposition shows relation of position, time, or direction (in, on, at, under, before, between). Conjunction joins words or sentences (and, but, or, because, although).',
      'Interjection shows sudden feeling (Wow!, Alas!, Hurrah!). The same word can be different parts of speech in different sentences: "I water the plants" (verb) vs "Drink water" (noun), so judge by function, not by the word alone.'
    ],
    example: 'Sentence: "The clever student solved the problem quickly."\nThe = article (determiner)\nclever = adjective (describes student)\nstudent = noun\nsolved = verb (action)\nproblem = noun (object)\nquickly = adverb (how he solved)',
    examPoints: [
      'Identify parts of speech of underlined words in given sentences.',
      'Use the same word as noun and verb / adjective and adverb in sentences.',
      'Fill blanks choosing the correct adjective or adverb form.'
    ],
    mcqs: [
      { q: 'In "She sings beautifully", beautifully is a/an:', options: ['Adjective', 'Adverb', 'Noun', 'Verb'], answer: 1, explain: 'Beautifully describes how she sings, so it is an adverb.' },
      { q: 'Which word is a conjunction?', options: ['Under', 'Because', 'Quickly', 'Honesty'], answer: 1, explain: 'Because joins clauses and shows reason; it is a conjunction.' },
      { q: 'In "They are my friends", they is a:', options: ['Noun', 'Pronoun', 'Preposition', 'Interjection'], answer: 1, explain: 'They replaces a noun naming people, so it is a pronoun.' }
    ]
  },
  {
    slug: 'tenses-made-simple', title: 'Tenses Made Simple',
    intro: 'Tense tells us when an action happens: present, past, or future. Each time has four forms: simple, continuous, perfect, and perfect continuous, making twelve tenses in total. Learning the formula of each form makes sentence building easy.',
    tamil: 'Tense என்றால் செயல் எப்போது நடக்கிறது என்று சொல்வது: இப்போது, முன்பு, அல்லது future-இல். Formula தெரிந்துகொண்டால் sentence எளிதாக அமைக்கலாம்.',
    keyPoints: [
      'Simple present: subject + base verb (add s/es for he/she/it) for habits and facts: "She goes to college daily." Simple past: subject + past verb for finished actions: "She went yesterday." Simple future: subject + will + base verb: "She will go tomorrow."',
      'Continuous tenses show action in progress: am/is/are + verb-ing (present), was/were + verb-ing (past), will be + verb-ing (future). Example: "I am studying now; I was studying at 8 pm."',
      'Perfect tenses show completed action with connection to another time: have/has + past participle (present perfect: "I have finished"), had + past participle (past perfect, earlier of two past actions), will have + past participle (future perfect).',
      'Perfect continuous shows action continuing up to a point: have/has been + verb-ing with since (point of time: since Monday) or for (duration: for two hours). Example: "He has been reading since morning."',
      'Time words are clues: yesterday/last week -> past; now/at present -> present continuous; already/just/ever -> present perfect; tomorrow/next year -> future. Do not use present perfect with a finished time word: say "I saw him yesterday", not "I have seen him yesterday".'
    ],
    example: 'One verb, four present forms:\nSimple: I write notes every day.\nContinuous: I am writing notes now.\nPerfect: I have written the notes.\nPerfect continuous: I have been writing since 6 pm.\n\nPast perfect example:\n"The train had left before we reached the station."\n(had left = earlier action, reached = later action)',
    examPoints: [
      'Fill blanks with the correct tense form using time-word clues.',
      'Change sentences from one tense to another as directed.',
      'Correct the tense errors in given sentences, especially present perfect with yesterday.'
    ],
    mcqs: [
      { q: 'Choose the correct sentence:', options: ['She go to college daily.', 'She goes to college daily.', 'She going to college daily.', 'She gone to college daily.'], answer: 1, explain: 'Simple present with she takes verb + s: goes.' },
      { q: '"I have been waiting ___ two hours."', options: ['since', 'for', 'from', 'at'], answer: 1, explain: 'For is used with a duration (two hours); since needs a point of time.' },
      { q: '"The train ___ before we reached the station."', options: ['leaves', 'had left', 'will leave', 'leave'], answer: 1, explain: 'Past perfect (had left) shows the earlier of two past actions.' }
    ]
  },
  {
    slug: 'active-passive-voice', title: 'Active & Passive Voice',
    intro: 'In active voice, the subject performs the action: "The teacher praised the student." In passive voice, the subject receives the action: "The student was praised by the teacher." Passive voice is used when the action or receiver matters more than the doer.',
    tamil: 'Active என்றால் செய்பவர் subject, passive என்றால் செயலை வாங்குபவர் subject. Passive-இல் be verb + past participle கண்டிப்பாக வரும்.',
    keyPoints: [
      'Basic conversion: object of active becomes subject of passive; verb becomes be + past participle in the same tense; the old subject comes after by (and can be dropped if unknown or unimportant).',
      'Tense-wise be forms: simple present am/is/are + V3; simple past was/were + V3; present continuous am/is/are being + V3; present perfect have/has been + V3; future will be + V3; modals can/must + be + V3.',
      'Pronouns change form: I -> me, he -> him, she -> her, we -> us, they -> them, who -> whom. Example: "She helps me" becomes "I am helped by her."',
      'Questions and imperatives also convert: "Did you finish the work?" -> "Was the work finished by you?" and "Open the door" -> "Let the door be opened."',
      'Only transitive verbs (verbs with an object) can become passive. "He sleeps" has no object, so it has no passive form.'
    ],
    example: 'Active:  The students wrote the exam.\nPassive: The exam was written by the students.\n\nActive:  Someone has stolen my pen.\nPassive: My pen has been stolen. (doer unknown, by-phrase dropped)\n\nActive:  They are building a new lab.\nPassive: A new lab is being built by them.',
    examPoints: [
      'Convert active to passive and passive to active in all major tenses.',
      'Convert questions and imperative sentences into passive voice.',
      'Spot errors like missing be verb or wrong past participle in passive sentences.'
    ],
    mcqs: [
      { q: 'Passive of "She writes a letter" is:', options: ['A letter is written by her.', 'A letter was written by her.', 'A letter writes by her.', 'A letter has written by her.'], answer: 0, explain: 'Simple present passive: is + past participle (written).' },
      { q: 'Passive of "They have completed the project" is:', options: ['The project is completed by them.', 'The project has been completed by them.', 'The project was complete by them.', 'The project completes by them.'], answer: 1, explain: 'Present perfect passive: has been + past participle.' },
      { q: 'Which sentence cannot be changed into passive?', options: ['He kicked the ball.', 'She reads novels.', 'The baby sleeps.', 'We saw a movie.'], answer: 2, explain: 'Sleeps has no object (intransitive), so no passive form exists.' }
    ]
  },
  {
    slug: 'sentence-correction-common-errors', title: 'Sentence Correction & Common Errors',
    intro: 'Sentence correction questions test whether a sentence follows grammar rules of subject-verb agreement, articles, prepositions, pronouns, and word forms. Most errors repeat a small set of patterns, so learning those patterns makes correction fast.',
    tamil: 'Correction question-இல் ஒரே மாதிரி தவறுதான் திரும்ப வரும்: subject-verb agreement, article, preposition. Pattern புரிந்துகொண்டால் எளிது.',
    keyPoints: [
      'Subject-verb agreement: singular subject takes singular verb. "The list of items is ready" (subject is list, not items). With either...or / neither...nor, the verb agrees with the nearer subject: "Neither the teacher nor the students were present."',
      'Articles: use a/an for one general countable noun (an hour, a university - sound matters, not spelling), the for specific or unique things (the sun, the book I bought), and no article for general uncountable/plural ideas (Water is essential).',
      'Common preposition errors: good at (not in) maths, married to (not with), discuss something (not discuss about), reach the station (not reach to), since morning / for two days.',
      'Comparatives: use than after comparative (taller than), the before superlative (the tallest). Avoid double comparatives like "more better" and wrong forms like "most tallest". "Senior/junior/prefer" take to, not than: "He is senior to me."',
      'Other frequent errors: "one of the students who are present" (plural verb after who), "each/every + singular verb", "information/furniture/advice" are uncountable (no s), and "I and my friend" should be "My friend and I" as subject.'
    ],
    example: 'Wrong: The list of names are on the table.\nRight: The list of names is on the table. (subject = list)\n\nWrong: He is good in English and married with a teacher.\nRight: He is good at English and married to a teacher.\n\nWrong: She is more smarter than her sister.\nRight: She is smarter than her sister.',
    examPoints: [
      'Spot the error: subject-verb agreement with phrases between subject and verb.',
      'Correct article and preposition errors in given sentences.',
      'Choose the correct sentence among four options (comparatives, uncountable nouns).'
    ],
    mcqs: [
      { q: 'Choose the correct sentence:', options: ['The bunch of keys are missing.', 'The bunch of keys is missing.', 'The bunch of keys were missing.', 'The bunch of keys have missing.'], answer: 1, explain: 'Subject is bunch (singular), so the verb is is.' },
      { q: 'Choose the correct sentence:', options: ['He is good in mathematics.', 'He is good at mathematics.', 'He is good on mathematics.', 'He is good for mathematics.'], answer: 1, explain: 'The fixed preposition is good at a subject or skill.' },
      { q: 'Choose the correct sentence:', options: ['She gave me many advices.', 'She gave me much advice.', 'She gave me an advice.', 'She gave me advices.'], answer: 1, explain: 'Advice is uncountable: no plural s and no a/an before it.' }
    ]
  },
  {
    slug: 'paragraph-essay-writing', title: 'Paragraph & Essay Writing',
    intro: 'A paragraph is a group of sentences on one main idea, and an essay is a longer piece with an introduction, body paragraphs, and a conclusion. Clear structure, a topic sentence, supporting points, and linking words make writing easy to read and score well in exams.',
    tamil: 'Paragraph என்றால் ஒரு idea பற்றி எழுதுவது, essay என்றால் intro, body, conclusion உடன் பெரிய எழுத்து. Structure தெளிவாக இருந்தால் mark நன்றாக வரும்.',
    keyPoints: [
      'Every paragraph needs a topic sentence stating the main idea, supporting sentences with reasons or examples, and a closing line. Keep one idea per paragraph; start a new paragraph for a new idea.',
      'Essay structure: Introduction (background + thesis statement saying your main view), Body (2-4 paragraphs, each one point with evidence/example), Conclusion (restate the main points and end with a suggestion or final thought; do not add new points here).',
      'Use linking words to connect ideas: firstly, moreover, however, on the other hand, for example, therefore, in conclusion. They show the relationship between sentences and improve coherence marks.',
      'Plan before writing: spend 3-5 minutes listing points, order them logically, then write. For a 200-word essay, roughly 40 words introduction, 120 words body, 40 words conclusion is a safe split.',
      'Write in your own simple, correct sentences rather than memorised heavy lines. Keep tense consistent, avoid repeating the same word, give a suitable title, and proofread at the end for spelling and punctuation.'
    ],
    example: 'Topic sentence: "Mobile phones have changed student life."\nSupport: Students attend online classes, search notes\ninstantly, and submit assignments from anywhere.\nHowever, excessive use reduces concentration and sleep.\nClosing: Used wisely, the phone is a study tool,\nnot a distraction.\n\nEssay plan (Advantages of Online Learning):\nIntro: growth of online classes + thesis\nBody 1: flexible time and place\nBody 2: low cost, recorded lessons\nBody 3: limits - network, less interaction\nConclusion: balance online with classroom learning',
    examPoints: [
      'Write a paragraph in about 100 words on a given topic with a topic sentence.',
      'Write an essay in 200-250 words with introduction, body, and conclusion.',
      'Expand the given hints/outline into a coherent paragraph.'
    ],
    mcqs: [
      { q: 'A topic sentence in a paragraph:', options: ['Ends the paragraph', 'States the main idea', 'Gives an example only', 'Is the title'], answer: 1, explain: 'The topic sentence announces the main idea of the paragraph.' },
      { q: 'Which linking word shows contrast?', options: ['Moreover', 'However', 'Therefore', 'Firstly'], answer: 1, explain: 'However introduces an opposite or contrasting idea.' },
      { q: 'In the conclusion of an essay, you should:', options: ['Add new points', 'Restate main points and close', 'Start a new argument', 'Copy the introduction word by word'], answer: 1, explain: 'Conclusion summarises the main points without new ideas.' }
    ]
  }
  ]
}
];
