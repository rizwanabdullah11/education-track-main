// ─── ALL APP DATA — NO INDEXEDDB ───────────────────────────────────────────

export const USERS = [
  {
    id: 1,
    name: 'Admin',
    email: 'admin@gmail.com',
    password: 'admin123',
    username: 'admin',
    role: 'admin',
    department: '',
    rollNumber: '',
    semester: 1,
  },
  {
    id: 2,
    name: 'Amna Khan',
    email: 'amna@gmail.com',
    password: '12345',
    username: 'amna',
    role: 'student',
    department: 'Computer Science',
    rollNumber: 'CS-3001',
    semester: 3,
  },
  {
    id: 3,
    name: 'Ali Ahmed',
    email: 'ali@gmail.com',
    password: '12345',
    username: 'ali',
    role: 'student',
    department: 'Computer Science',
    rollNumber: 'CS-5002',
    semester: 5,
  },
]

export const RESULTS = [
  // ── Amna ──────────────────────────────────────────────────────────────────
  {
    id: 101, studentEmail: 'amna@gmail.com', semester: 1,
    semesterLabel: 'Semester 1 - Computer Science',
    courses: [
      { code: 'CS101', name: 'Intro to Computing',        credits: 3, marks: 80, grade: 'A-' },
      { code: 'CS102', name: 'Programming Fundamentals',  credits: 4, marks: 76, grade: 'B+' },
      { code: 'MT101', name: 'Calculus I',                credits: 3, marks: 72, grade: 'B'  },
      { code: 'EG101', name: 'English Composition',       credits: 3, marks: 85, grade: 'A-' },
      { code: 'PH101', name: 'Applied Physics',           credits: 3, marks: 78, grade: 'B+' },
    ],
    gpa: 3.40, cgpa: 3.40,
  },
  {
    id: 102, studentEmail: 'amna@gmail.com', semester: 2,
    semesterLabel: 'Semester 2 - Computer Science',
    courses: [
      { code: 'CS103', name: 'Object Oriented Prog.',  credits: 4, marks: 83, grade: 'A-' },
      { code: 'CS104', name: 'Digital Logic Design',   credits: 3, marks: 77, grade: 'B+' },
      { code: 'MT102', name: 'Calculus II',            credits: 3, marks: 74, grade: 'B'  },
      { code: 'IS101', name: 'Islamic Studies',        credits: 2, marks: 90, grade: 'A'  },
      { code: 'EG102', name: 'Communication Skills',   credits: 3, marks: 86, grade: 'A-' },
    ],
    gpa: 3.54, cgpa: 3.47,
  },
  // ── Ali ───────────────────────────────────────────────────────────────────
  {
    id: 201, studentEmail: 'ali@gmail.com', semester: 1,
    semesterLabel: 'Semester 1 - Computer Science',
    courses: [
      { code: 'CS101', name: 'Intro to Computing',        credits: 3, marks: 70, grade: 'B'  },
      { code: 'CS102', name: 'Programming Fundamentals',  credits: 4, marks: 65, grade: 'B-' },
      { code: 'MT101', name: 'Calculus I',                credits: 3, marks: 60, grade: 'C+' },
      { code: 'EG101', name: 'English Composition',       credits: 3, marks: 78, grade: 'B+' },
      { code: 'PH101', name: 'Applied Physics',           credits: 3, marks: 72, grade: 'B'  },
    ],
    gpa: 2.86, cgpa: 2.86,
  },
  {
    id: 202, studentEmail: 'ali@gmail.com', semester: 2,
    semesterLabel: 'Semester 2 - Computer Science',
    courses: [
      { code: 'CS103', name: 'Object Oriented Prog.',  credits: 4, marks: 75, grade: 'B+' },
      { code: 'CS104', name: 'Digital Logic Design',   credits: 3, marks: 68, grade: 'B-' },
      { code: 'MT102', name: 'Calculus II',            credits: 3, marks: 63, grade: 'C+' },
      { code: 'IS101', name: 'Islamic Studies',        credits: 2, marks: 88, grade: 'A'  },
      { code: 'EG102', name: 'Communication Skills',   credits: 3, marks: 80, grade: 'A-' },
    ],
    gpa: 3.14, cgpa: 3.00,
  },
  {
    id: 203, studentEmail: 'ali@gmail.com', semester: 3,
    semesterLabel: 'Semester 3 - Computer Science',
    courses: [
      { code: 'CS201', name: 'Data Structures',        credits: 4, marks: 78, grade: 'B+' },
      { code: 'CS202', name: 'Computer Organization',  credits: 3, marks: 72, grade: 'B'  },
      { code: 'MT201', name: 'Linear Algebra',         credits: 3, marks: 66, grade: 'B-' },
      { code: 'CS203', name: 'Discrete Structures',    credits: 3, marks: 80, grade: 'A-' },
      { code: 'PK101', name: 'Pakistan Studies',       credits: 2, marks: 85, grade: 'A-' },
    ],
    gpa: 3.24, cgpa: 3.08,
  },
  {
    id: 204, studentEmail: 'ali@gmail.com', semester: 4,
    semesterLabel: 'Semester 4 - Computer Science',
    courses: [
      { code: 'CS204', name: 'Design & Analysis of Algorithms', credits: 3, marks: 74, grade: 'B'  },
      { code: 'CS205', name: 'Operating Systems',               credits: 4, marks: 79, grade: 'B+' },
      { code: 'CS206', name: 'Database Systems',                credits: 4, marks: 85, grade: 'A-' },
      { code: 'MT202', name: 'Probability & Statistics',        credits: 3, marks: 70, grade: 'B'  },
      { code: 'MG201', name: 'Principals of Management',        credits: 3, marks: 82, grade: 'A-' },
    ],
    gpa: 3.36, cgpa: 3.16,
  },
]

export const ATTENDANCE = [
  { id: 1, userEmail: 'ali@gmail.com', name: 'Ali Ahmed', status: 'present', date: '2026-04-01', timestamp: '2026-04-01T09:00:00.000Z' },
  { id: 2, userEmail: 'ali@gmail.com', name: 'Ali Ahmed', status: 'present', date: '2026-04-02', timestamp: '2026-04-02T09:00:00.000Z' },
  { id: 3, userEmail: 'ali@gmail.com', name: 'Ali Ahmed', status: 'absent',  date: '2026-04-03', timestamp: '2026-04-03T09:00:00.000Z' },
  { id: 4, userEmail: 'ali@gmail.com', name: 'Ali Ahmed', status: 'present', date: '2026-04-07', timestamp: '2026-04-07T09:00:00.000Z' },
  { id: 5, userEmail: 'ali@gmail.com', name: 'Ali Ahmed', status: 'present', date: '2026-04-08', timestamp: '2026-04-08T09:00:00.000Z' },
]
