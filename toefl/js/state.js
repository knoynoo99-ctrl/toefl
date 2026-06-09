export const state = {
    isAuthenticated: false,
    user: null,
    currentSectionIndex: 0,
    timerInterval: null,
    timeRemaining: 3600,
    answers: {},
    latestScore: null
};

export const testData = [
    {
        id: 'reading',
        title: 'Reading Section',
        passage: 'The quick brown fox jumps over the lazy dog. This sentence contains every letter of the alphabet and is often used to test typewriters and computer keyboards. Researchers believe that practicing with such sentences improves typing speed.',
        questions: [
            {
                id: 'r_q1',
                text: '1. What is the primary purpose of the sentence mentioned in the passage?',
                options: ['To describe an animal behavior', 'To test typing equipment', 'To teach children the alphabet', 'To provide a grammar example']
            },
            {
                id: 'r_q2',
                text: '2. What do researchers believe about practicing with such sentences?',
                options: ['It decreases vocabulary', 'It improves typing speed', 'It helps with grammar', 'It makes keyboards last longer']
            }
        ]
    },
    {
        id: 'listening',
        title: 'Listening Section',
        audio: 'Audio Track Playing: "Welcome to the orientation. Please ensure you have your ID cards ready..."',
        questions: [
            {
                id: 'l_q1',
                text: '1. What are the attendees asked to have ready?',
                options: ['Their notebooks', 'Their ID cards', 'Their payment receipts', 'Their schedules']
            }
        ]
    },
    {
        id: 'structure',
        title: 'Structure Section',
        questions: [
            {
                id: 's_q1',
                text: '1. The committee _____ expected to reach a decision by tomorrow.',
                options: ['is', 'are', 'have', 'were']
            },
            {
                id: 's_q2',
                text: '2. Neither the manager nor the employees _____ aware of the updated policy.',
                options: ['was', 'were', 'is', 'has been']
            }
        ]
    }
];