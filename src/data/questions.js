export const sampleQuestions = [
    {
        id: 1,
        question: "What is the virtual DOM in React?",
        options: [
            "A CSS framework for styling",
            "A lightweight JavaScript representation of the DOM",
            "A database for storing DOM elements",
            "A physical representation of the DOM"
        ],
        correctAnswer: 1,
        explanation:
            "The virtual DOM is a lightweight copy of the real DOM that React uses to optimize UI rendering and improve performance."
    },
    {
        id: 2,
        question: "Which method is used to update state in a React class component?",
        options: [
            "updateState()",
            "setState()",
            "modifyState()",
            "changeState()"
        ],
        correctAnswer: 1,
        explanation:
            "In React class components, setState() is used to update the component's state and trigger a re-render."
    },
    {
        id: 3,
        question: "What is the purpose of useEffect in React?",
        options: [
            "To store global state",
            "To handle component rendering",
            "To perform side effects in functional components",
            "To create reusable components"
        ],
        correctAnswer: 2,
        explanation:
            "The useEffect hook lets you perform side effects such as fetching data, directly interacting with the DOM, or setting up subscriptions."
    },
    {
        id: 4,
        question: "In React, what is JSX?",
        options: [
            "A CSS preprocessor",
            "A syntax extension that allows mixing HTML with JavaScript",
            "A database query language",
            "A new programming language"
        ],
        correctAnswer: 1,
        explanation:
            "JSX is a syntax extension for JavaScript that allows you to write HTML-like code inside React components."
    },
    {
        id: 5,
        question: "What is the default behavior of React components when state changes?",
        options: [
            "They throw an error",
            "They only re-render manually",
            "They re-render automatically",
            "They never re-render"
        ],
        correctAnswer: 2,
        explanation:
            "When a component's state or props change, React automatically re-renders the component to reflect the updates."
    },
    {
        id: 6,
        question: "Which hook is used to manage state in functional components?",
        options: [
            "useState",
            "useReducer",
            "useEffect",
            "useRef"
        ],
        correctAnswer: 0,
        explanation:
            "The useState hook allows functional components to store and update state values."
    },
    {
        id: 7,
        question: "What is the purpose of keys in React lists?",
        options: [
            "To sort list items automatically",
            "To store list data",
            "To uniquely identify list items for efficient re-rendering",
            "To style list elements"
        ],
        correctAnswer: 2,
        explanation:
            "Keys help React identify which items have changed, been added, or removed, improving performance during re-renders."
    },
    {
        id: 8,
        question: "Which of the following is true about React components?",
        options: [
            "Components can be either class-based or functional",
            "Components cannot accept props",
            "Components can only return a single HTML element",
            "Components must be defined in separate files"
        ],
        correctAnswer: 0,
        explanation:
            "React components can be created as either class-based or functional components, both capable of returning UI and managing state."
    },
    {
        id: 9,
        question: "What does lifting state up mean in React?",
        options: [
            "Converting functional components into class components",
            "Storing state in local storage",
            "Passing state from parent to child directly",
            "Sharing state between multiple components by moving it to their common parent"
        ],
        correctAnswer: 3,
        explanation:
            "Lifting state up means moving state to a common ancestor so that multiple child components can share and access the same data."
    },
    {
        id: 10,
        question: "What is the correct way to pass data from parent to child component?",
        options: [
            "Using context API",
            "Using Redux",
            "Using setState",
            "Using props"
        ],
        correctAnswer: 3,
        explanation:
            "Props are the standard way to pass data from a parent component to its child components in React."
    }
];
