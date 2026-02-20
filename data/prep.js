export const prepCategories = [
    {
        id: 'aptitude',
        title: 'Aptitude',
        icon: '📊',
        description: 'Master quantitative, logical, and verbal reasoning for placement exams.',
        topics: [
            { id: 'quant', title: 'Quantitative Aptitude', problems: 150 },
            { id: 'logical', title: 'Logical Reasoning', problems: 120 },
            { id: 'verbal', title: 'Verbal Ability', problems: 100 }
        ]
    },
    {
        id: 'technical',
        title: 'Technical Prep',
        icon: '💻',
        description: 'Deep dive into OS, DBMS, Computer Networks, and Core CS subjects.',
        topics: [
            { id: 'os', title: 'Operating Systems', notes: true },
            { id: 'dbms', title: 'Database Management', notes: true },
            { id: 'cn', title: 'Computer Networks', notes: true },
            { id: 'oops', title: 'Object Oriented Programming', notes: true }
        ]
    },
    {
        id: 'hr',
        title: 'HR & Soft Skills',
        icon: '🤝',
        description: 'Prepare for behavioral interviews and common HR questions.',
        topics: [
            { id: 'behavioral', title: 'Behavioral Questions', items: 20 },
            { id: 'intro', title: 'Self Introduction', items: 5 },
            { id: 'puzzles', title: 'Interview Puzzles', items: 30 }
        ]
    }
];

export const topicContent = {
    'os': {
        title: 'Operating Systems',
        notes: 'Operating Systems are software that manage computer hardware and software resources. Core concepts include Process Management, Memory Management, Storage Management, and Protection & Security.',
        questions: [
            { q: 'What is a process?', a: 'A process is an instance of a computer program that is being executed.' },
            { q: 'What is deadlock?', a: 'Deadlock is a situation where two or more processes are unable to proceed because each is waiting for the other to release a resource.' }
        ]
    },
    'quant': {
        title: 'Quantitative Aptitude',
        questions: [
            { q: 'A train 100m long passes a bridge in 10s. What is its speed?', a: 'Speed = Distance / Time. But we need the bridge length too!' },
            { q: 'If 5x + 3 = 18, what is x?', a: 'x = 3.' }
        ]
    }
};
