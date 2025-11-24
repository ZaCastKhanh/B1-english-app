const vocabulary = [
    {
        id: 1,
        word: "Accomplish",
        pronunciation: "/əˈkʌmplɪʃ/",
        definition: "To achieve or complete successfully.",
        example: "She worked hard to accomplish her goals.",
        topic: "Work"
    },
    {
        id: 2,
        word: "Ambitious",
        pronunciation: "/æmˈbɪʃəs/",
        definition: "Having or showing a strong desire and determination to succeed.",
        example: "The company has ambitious plans for expansion.",
        topic: "Personality"
    },
    {
        id: 3,
        word: "Benefit",
        pronunciation: "/ˈbɛnɪfɪt/",
        definition: "An advantage or profit gained from something.",
        example: "There are many benefits to regular exercise.",
        topic: "Health"
    },
    {
        id: 4,
        word: "Challenge",
        pronunciation: "/ˈtʃælɪndʒ/",
        definition: "A task or situation that tests someone's abilities.",
        example: "Climbing the mountain was a real challenge.",
        topic: "General"
    },
    {
        id: 5,
        word: "Determine",
        pronunciation: "/dɪˈtɜːrmɪn/",
        definition: "To cause something to occur in a particular way; be the decisive factor in.",
        example: "Your attitude will determine your success.",
        topic: "General"
    },
    {
        id: 6,
        word: "Efficient",
        pronunciation: "/ɪˈfɪʃənt/",
        definition: "Achieving maximum productivity with minimum wasted effort or expense.",
        example: "We need more efficient methods of production.",
        topic: "Work"
    },
    {
        id: 7,
        word: "Flexible",
        pronunciation: "/ˈflɛksəbl/",
        definition: "Able to be easily modified to respond to altered circumstances or conditions.",
        example: "My schedule is quite flexible.",
        topic: "Work"
    },
    {
        id: 8,
        word: "Grateful",
        pronunciation: "/ˈɡreɪtfʊl/",
        definition: "Feeling or showing an appreciation of kindness; thankful.",
        example: "I am very grateful for your help.",
        topic: "Feelings"
    },
    {
        id: 9,
        word: "Hesitate",
        pronunciation: "/ˈhɛzɪteɪt/",
        definition: "Pause before saying or doing something, especially through uncertainty.",
        example: "Don't hesitate to call if you need anything.",
        topic: "Actions"
    },
    {
        id: 10,
        word: "Improve",
        pronunciation: "/ɪmˈpruːv/",
        definition: "Make or become better.",
        example: "I want to improve my English skills.",
        topic: "Education"
    },
    {
        id: 11,
        word: "Justify",
        pronunciation: "/ˈdʒʌstɪfaɪ/",
        definition: "Show or prove to be right or reasonable.",
        example: "Can you justify your decision?",
        topic: "General"
    },
    {
        id: 12,
        word: "Knowledge",
        pronunciation: "/ˈnɒlɪdʒ/",
        definition: "Facts, information, and skills acquired by a person through experience or education.",
        example: "Knowledge is power.",
        topic: "Education"
    },
    {
        id: 13,
        word: "Locate",
        pronunciation: "/loʊˈkeɪt/",
        definition: "Discover the exact place or position of.",
        example: "We couldn't locate the source of the noise.",
        topic: "General"
    },
    {
        id: 14,
        word: "Manage",
        pronunciation: "/ˈmænɪdʒ/",
        definition: "Be in charge of (a company, undertaking, or person); administer.",
        example: "He manages a team of 20 people.",
        topic: "Work"
    },
    {
        id: 15,
        word: "Negotiate",
        pronunciation: "/nɪˈɡoʊʃieɪt/",
        definition: "Obtain or bring about by discussion.",
        example: "They are trying to negotiate a new contract.",
        topic: "Business"
    }
];

const getUserProgress = () => {
    const saved = localStorage.getItem('b1_app_progress');
    return saved ? JSON.parse(saved) : { learned: [], score: 0, streak: 0 };
};

const saveUserProgress = (progress) => {
    localStorage.setItem('b1_app_progress', JSON.stringify(progress));
};
