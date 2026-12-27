import { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const StudentContext = createContext(null);

function getOffsetDate(daysOffset) {
  const date = new Date();
  date.setDate(date.getDate() + daysOffset);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

const INITIAL_COURSES = [
  {
    id: 'course-1',
    name: 'Programming Fundamentals',
    code: 'CS-101',
    instructor: 'Dr. Ayesha Khan',
    creditHours: 4,
    description: 'Core problem-solving, control structures, functions, arrays, and memory basics in C++.',
    progress: 86,
  },
  {
    id: 'course-2',
    name: 'Data Structures',
    code: 'CS-201',
    instructor: 'Prof. Tariq Mahmood',
    creditHours: 3,
    description: 'Linked lists, stacks, queues, trees, graphs, hashing, and algorithmic complexity.',
    progress: 72,
  },
  {
    id: 'course-3',
    name: 'Database Systems',
    code: 'CS-301',
    instructor: 'Dr. Sanaullah Mirza',
    creditHours: 3,
    description: 'Relational modeling, SQL queries, normalization, transactions, and indexing.',
    progress: 64,
  },
  {
    id: 'course-4',
    name: 'Artificial Intelligence',
    code: 'CS-401',
    instructor: 'Dr. Bilal Siddiqui',
    creditHours: 3,
    description: 'Search algorithms, knowledge representation, heuristics, and machine learning foundations.',
    progress: 54,
  },
  {
    id: 'course-5',
    name: 'Web Development',
    code: 'CS-305',
    instructor: 'Ms. Hira Fatima',
    creditHours: 3,
    description: 'Modern HTML5, CSS3, ES6+ JavaScript, React components, state management, and REST APIs.',
    progress: 80,
  },
];

const INITIAL_ASSIGNMENTS = [
  {
    id: 'assign-1',
    title: 'Binary Search Tree Implementation',
    course: 'Data Structures',
    dueDate: getOffsetDate(2),
    priority: 'High',
    status: 'Pending',
  },
  {
    id: 'assign-2',
    title: 'ER Diagram & 3NF Normalization',
    course: 'Database Systems',
    dueDate: getOffsetDate(4),
    priority: 'Medium',
    status: 'Pending',
  },
  {
    id: 'assign-3',
    title: 'React Academic Portal UI',
    course: 'Web Development',
    dueDate: getOffsetDate(6),
    priority: 'High',
    status: 'Pending',
  },
  {
    id: 'assign-4',
    title: 'A* Pathfinding Lab Report',
    course: 'Artificial Intelligence',
    dueDate: getOffsetDate(-2),
    priority: 'High',
    status: 'Pending',
  },
  {
    id: 'assign-5',
    title: 'Pointers & Dynamic Arrays Quiz Prep',
    course: 'Programming Fundamentals',
    dueDate: getOffsetDate(-4),
    priority: 'Low',
    status: 'Completed',
  },
  {
    id: 'assign-6',
    title: 'SQL Joins & Subqueries Sheet',
    course: 'Database Systems',
    dueDate: getOffsetDate(-1),
    priority: 'Medium',
    status: 'Completed',
  },
];

const INITIAL_SESSIONS = [
  {
    id: 'session-1',
    subject: 'Data Structures',
    date: getOffsetDate(0),
    startTime: '10:00',
    endTime: '11:30',
    note: 'Revise AVL tree rotations and balance factors.',
    completed: true,
  },
  {
    id: 'session-2',
    subject: 'Web Development',
    date: getOffsetDate(0),
    startTime: '15:00',
    endTime: '16:30',
    note: 'Build Context API and localStorage persistence.',
    completed: false,
  },
  {
    id: 'session-3',
    subject: 'Artificial Intelligence',
    date: getOffsetDate(1),
    startTime: '14:00',
    endTime: '15:30',
    note: 'Complete A* heuristic comparison notes.',
    completed: false,
  },
  {
    id: 'session-4',
    subject: 'Database Systems',
    date: getOffsetDate(3),
    startTime: '11:00',
    endTime: '12:30',
    note: 'Practice BCNF decomposition examples.',
    completed: false,
  },
];

const INITIAL_TODOS = [
  { id: 'todo-1', text: 'Submit A* Pathfinding Lab Report', completed: false },
  { id: 'todo-2', text: 'Review React Router v7 nested routes', completed: true },
  { id: 'todo-3', text: 'Download Database Systems lecture slides', completed: false },
];

const INITIAL_READING_LIST = [
  {
    key: '/works/OL27448W',
    title: 'Introduction to Algorithms',
    author: 'Thomas H. Cormen, Charles E. Leiserson',
    year: 1990,
    coverUrl: 'https://covers.openlibrary.org/b/id/13518254-M.jpg',
    infoUrl: 'https://openlibrary.org/works/OL27448W',
  },
];

export function StudentProvider({ children }) {
  const [courses, setCourses] = useLocalStorage('cc_courses', INITIAL_COURSES);
  const [assignments, setAssignments] = useLocalStorage('cc_assignments', INITIAL_ASSIGNMENTS);
  const [studySessions, setStudySessions] = useLocalStorage('cc_sessions', INITIAL_SESSIONS);
  const [readingList, setReadingList] = useLocalStorage('cc_reading_list', INITIAL_READING_LIST);
  const [todos, setTodos] = useLocalStorage('cc_todos', INITIAL_TODOS);
  const [compactMode, setCompactMode] = useLocalStorage('cc_compact_mode', false);

  // Course CRUD
  const addCourse = (courseData) => {
    const newCourse = {
      id: `course-${Date.now()}`,
      ...courseData,
      creditHours: Number(courseData.creditHours),
      progress: Number(courseData.progress ?? 0),
    };
    setCourses((prev) => [newCourse, ...prev]);
  };

  const updateCourse = (id, updatedData) => {
    setCourses((prev) =>
      prev.map((course) =>
        course.id === id
          ? {
              ...course,
              ...updatedData,
              creditHours: Number(updatedData.creditHours),
              progress: Number(updatedData.progress),
            }
          : course
      )
    );
  };

  const deleteCourse = (id) => {
    setCourses((prev) => prev.filter((course) => course.id !== id));
  };

  // Assignment CRUD
  const addAssignment = (assignmentData) => {
    const newAssignment = {
      id: `assign-${Date.now()}`,
      ...assignmentData,
    };
    setAssignments((prev) => [newAssignment, ...prev]);
  };

  const updateAssignment = (id, updatedData) => {
    setAssignments((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updatedData } : item))
    );
  };

  const deleteAssignment = (id) => {
    setAssignments((prev) => prev.filter((item) => item.id !== id));
  };

  const toggleAssignmentStatus = (id) => {
    setAssignments((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: item.status === 'Completed' ? 'Pending' : 'Completed',
            }
          : item
      )
    );
  };

  // Study Session CRUD
  const addStudySession = (sessionData) => {
    const newSession = {
      id: `session-${Date.now()}`,
      completed: false,
      ...sessionData,
    };
    setStudySessions((prev) => [...prev, newSession]);
  };

  const deleteStudySession = (id) => {
    setStudySessions((prev) => prev.filter((session) => session.id !== id));
  };

  const toggleStudySession = (id) => {
    setStudySessions((prev) =>
      prev.map((session) =>
        session.id === id ? { ...session, completed: !session.completed } : session
      )
    );
  };

  // Reading List CRUD
  const addToReadingList = (book) => {
    setReadingList((prev) => {
      const exists = prev.find((item) => item.key === book.key);
      if (exists) return prev;
      return [book, ...prev];
    });
  };

  const removeFromReadingList = (key) => {
    setReadingList((prev) => prev.filter((item) => item.key !== key));
  };

  // Dashboard To-Do CRUD
  const addTodo = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setTodos((prev) => [
      { id: `todo-${Date.now()}`, text: trimmed, completed: false },
      ...prev,
    ]);
  };

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const toggleCompactMode = () => {
    setCompactMode((prev) => !prev);
  };

  const value = {
    courses,
    assignments,
    studySessions,
    readingList,
    todos,
    compactMode,
    addCourse,
    updateCourse,
    deleteCourse,
    addAssignment,
    updateAssignment,
    deleteAssignment,
    toggleAssignmentStatus,
    addStudySession,
    deleteStudySession,
    toggleStudySession,
    addToReadingList,
    removeFromReadingList,
    addTodo,
    toggleTodo,
    deleteTodo,
    toggleCompactMode,
  };

  return (
    <StudentContext.Provider value={value}>{children}</StudentContext.Provider>
  );
}

export function useStudent() {
  const context = useContext(StudentContext);
  if (!context) {
    throw new Error('useStudent must be used within a StudentProvider');
  }
  return context;
}
