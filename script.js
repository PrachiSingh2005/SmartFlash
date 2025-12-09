// SmartFlash - Adaptive Learning System
console.log("🚀 SmartFlash Adaptive Learning System Loading...");

// Extended flashcard data with difficulty tracking
const allFlashcards = [
    // Basic Level (10 cards)
    { id: 1, level: "basic", topic: "HTML", term: "What does HTML stand for?", definition: "HyperText Markup Language - the standard language for creating web pages.", difficulty: "medium", lastReviewed: null, nextReview: null, interval: 1, easeFactor: 2.5, reviewCount: 0 },
    { id: 2, level: "basic", topic: "CSS", term: "What is the purpose of CSS?", definition: "CSS (Cascading Style Sheets) is used to style and layout web pages.", difficulty: "medium", lastReviewed: null, nextReview: null, interval: 1, easeFactor: 2.5, reviewCount: 0 },
    { id: 3, level: "basic", topic: "JavaScript", term: "What is JavaScript primarily used for?", definition: "JavaScript adds interactivity and dynamic behavior to web pages.", difficulty: "medium", lastReviewed: null, nextReview: null, interval: 1, easeFactor: 2.5, reviewCount: 0 },
    { id: 4, level: "basic", topic: "Python", term: "What is Python known for?", definition: "Python is known for its simplicity, readability, and versatility in various domains.", difficulty: "easy", lastReviewed: null, nextReview: null, interval: 1, easeFactor: 2.5, reviewCount: 0 },
    { id: 5, level: "basic", topic: "Java", term: "What is the main principle of Java?", definition: "Write Once, Run Anywhere (WORA) - Java code can run on any device with a JVM.", difficulty: "medium", lastReviewed: null, nextReview: null, interval: 1, easeFactor: 2.5, reviewCount: 0 },
    { id: 6, level: "basic", topic: "Database", term: "What is SQL used for?", definition: "SQL (Structured Query Language) is used to communicate with and manipulate databases.", difficulty: "medium", lastReviewed: null, nextReview: null, interval: 1, easeFactor: 2.5, reviewCount: 0 },
    { id: 7, level: "basic", topic: "Data Structure", term: "What is an Array?", definition: "An array is a collection of elements stored at contiguous memory locations.", difficulty: "easy", lastReviewed: null, nextReview: null, interval: 1, easeFactor: 2.5, reviewCount: 0 },
    { id: 8, level: "basic", topic: "AI", term: "What is Artificial Intelligence?", definition: "AI is the simulation of human intelligence processes by machines.", difficulty: "medium", lastReviewed: null, nextReview: null, interval: 1, easeFactor: 2.5, reviewCount: 0 },
    { id: 9, level: "basic", topic: "ML", term: "What is Machine Learning?", definition: "ML is a subset of AI that enables systems to learn and improve from experience.", difficulty: "medium", lastReviewed: null, nextReview: null, interval: 1, easeFactor: 2.5, reviewCount: 0 },
    { id: 10, level: "basic", topic: "Data Science", term: "What is Data Science?", definition: "Data Science involves extracting insights from structured and unstructured data.", difficulty: "medium", lastReviewed: null, nextReview: null, interval: 1, easeFactor: 2.5, reviewCount: 0 },
    
    // Intermediate Level (10 cards)
    { id: 11, level: "intermediate", topic: "JavaScript", term: "What is closure in JavaScript?", definition: "A closure is a function that retains access to its lexical scope even when executed outside that scope.", difficulty: "hard", lastReviewed: null, nextReview: null, interval: 1, easeFactor: 2.5, reviewCount: 0 },
    { id: 12, level: "intermediate", topic: "Python", term: "What is a Python decorator?", definition: "A decorator is a function that modifies the behavior of another function without changing its code.", difficulty: "hard", lastReviewed: null, nextReview: null, interval: 1, easeFactor: 2.5, reviewCount: 0 },
    { id: 13, level: "intermediate", topic: "Database", term: "What is database normalization?", definition: "Normalization is organizing data to reduce redundancy and improve data integrity.", difficulty: "medium", lastReviewed: null, nextReview: null, interval: 1, easeFactor: 2.5, reviewCount: 0 },
    { id: 14, level: "intermediate", topic: "Data Structure", term: "What is the time complexity of binary search?", definition: "O(log n) - binary search halves the search space with each comparison.", difficulty: "medium", lastReviewed: null, nextReview: null, interval: 1, easeFactor: 2.5, reviewCount: 0 },
    { id: 15, level: "intermediate", topic: "AI", term: "What is the difference between AI and ML?", definition: "AI is the broader concept of machines performing human-like tasks, while ML is a specific approach to achieve AI.", difficulty: "easy", lastReviewed: null, nextReview: null, interval: 1, easeFactor: 2.5, reviewCount: 0 },
    { id: 16, level: "intermediate", topic: "ML", term: "What is overfitting in machine learning?", definition: "Overfitting occurs when a model learns the training data too well, including noise, reducing its generalization ability.", difficulty: "hard", lastReviewed: null, nextReview: null, interval: 1, easeFactor: 2.5, reviewCount: 0 },
    { id: 17, level: "intermediate", topic: "CSS", term: "What is the CSS Box Model?", definition: "The box model describes how elements are rendered as rectangular boxes with content, padding, border, and margin.", difficulty: "medium", lastReviewed: null, nextReview: null, interval: 1, easeFactor: 2.5, reviewCount: 0 },
    { id: 18, level: "intermediate", topic: "HTML", term: "What is semantic HTML?", definition: "Semantic HTML uses meaningful tags that describe their content (like <header>, <article>, <footer>).", difficulty: "easy", lastReviewed: null, nextReview: null, interval: 1, easeFactor: 2.5, reviewCount: 0 },
    { id: 19, level: "intermediate", topic: "Java", term: "What is the difference between ArrayList and LinkedList?", definition: "ArrayList uses a dynamic array, providing fast random access. LinkedList uses a doubly-linked list, providing fast insertions/deletions.", difficulty: "hard", lastReviewed: null, nextReview: null, interval: 1, easeFactor: 2.5, reviewCount: 0 },
    { id: 20, level: "intermediate", topic: "Data Science", term: "What is feature engineering?", definition: "Feature engineering is creating new input features from existing data to improve model performance.", difficulty: "hard", lastReviewed: null, nextReview: null, interval: 1, easeFactor: 2.5, reviewCount: 0 },
    
    // Advanced Level (12 cards)
    { id: 21, level: "advanced", topic: "JavaScript", term: "What is the event loop in JavaScript?", definition: "The event loop is a mechanism that handles asynchronous callbacks by continuously checking the call stack and callback queue.", difficulty: "hard", lastReviewed: null, nextReview: null, interval: 1, easeFactor: 2.5, reviewCount: 0 },
    { id: 22, level: "advanced", topic: "Python", term: "What are Python metaclasses?", definition: "Metaclasses are classes of classes that define how classes behave. They are often called 'class factories'.", difficulty: "hard", lastReviewed: null, nextReview: null, interval: 1, easeFactor: 2.5, reviewCount: 0 },
    { id: 23, level: "advanced", topic: "Database", term: "What is ACID in database transactions?", definition: "ACID stands for Atomicity, Consistency, Isolation, Durability - properties that guarantee reliable processing.", difficulty: "medium", lastReviewed: null, nextReview: null, interval: 1, easeFactor: 2.5, reviewCount: 0 },
    { id: 24, level: "advanced", topic: "Data Structure", term: "What is a Red-Black Tree?", definition: "A self-balancing binary search tree where each node has a color (red or black) to maintain balance during operations.", difficulty: "hard", lastReviewed: null, nextReview: null, interval: 1, easeFactor: 2.5, reviewCount: 0 },
    { id: 25, level: "advanced", topic: "AI", term: "What is the difference between supervised and unsupervised learning?", definition: "Supervised learning uses labeled data, while unsupervised learning finds patterns in unlabeled data.", difficulty: "medium", lastReviewed: null, nextReview: null, interval: 1, easeFactor: 2.5, reviewCount: 0 },
    { id: 26, level: "advanced", topic: "ML", term: "What is gradient descent?", definition: "Gradient descent is an optimization algorithm used to minimize a function by iteratively moving in the direction of steepest descent.", difficulty: "hard", lastReviewed: null, nextReview: null, interval: 1, easeFactor: 2.5, reviewCount: 0 },
    { id: 27, level: "advanced", topic: "CSS", term: "What is CSS Grid layout?", definition: "CSS Grid is a 2-dimensional layout system that allows creation of complex web layouts with rows and columns.", difficulty: "medium", lastReviewed: null, nextReview: null, interval: 1, easeFactor: 2.5, reviewCount: 0 },
    { id: 28, level: "advanced", topic: "HTML", term: "What is the purpose of the Shadow DOM?", definition: "Shadow DOM enables encapsulation, allowing hidden DOM trees to be attached to elements without affecting the main document.", difficulty: "hard", lastReviewed: null, nextReview: null, interval: 1, easeFactor: 2.5, reviewCount: 0 },
    { id: 29, level: "advanced", topic: "Java", term: "What is the Java Memory Model?", definition: "The JMM defines how threads interact through memory and what behaviors are allowed in multithreaded code.", difficulty: "hard", lastReviewed: null, nextReview: null, interval: 1, easeFactor: 2.5, reviewCount: 0 },
    { id: 30, level: "advanced", topic: "Data Science", term: "What is cross-validation?", definition: "Cross-validation is a technique for assessing how a model generalizes to an independent dataset by partitioning the data.", difficulty: "medium", lastReviewed: null, nextReview: null, interval: 1, easeFactor: 2.5, reviewCount: 0 },
    { id: 31, level: "advanced", topic: "AI", term: "What is a neural network?", definition: "A neural network is a computing system inspired by biological brains, consisting of interconnected nodes (neurons).", difficulty: "hard", lastReviewed: null, nextReview: null, interval: 1, easeFactor: 2.5, reviewCount: 0 },
    { id: 32, level: "advanced", topic: "ML", term: "What is a convolutional neural network (CNN)?", definition: "A CNN is a deep learning algorithm commonly used for analyzing visual imagery through convolutional layers.", difficulty: "hard", lastReviewed: null, nextReview: null, interval: 1, easeFactor: 2.5, reviewCount: 0 }
];

// Achievement badges
const badges = [
    { id: "first_step", name: "First Step", icon: "fas fa-star", description: "Master your first flashcard", requirement: 1, color: "#f59e0b" },
    { id: "quick_learner", name: "Quick Learner", icon: "fas fa-bolt", description: "Master 10 flashcards in one session", requirement: 10, color: "#10b981" },
    { id: "basic_master", name: "Basic Master", icon: "fas fa-award", description: "Master all basic level flashcards", requirement: 10, color: "#3b82f6" },
    { id: "intermediate_pro", name: "Intermediate Pro", icon: "fas fa-rocket", description: "Master all intermediate level flashcards", requirement: 10, color: "#8b5cf6" },
    { id: "advanced_expert", name: "Advanced Expert", icon: "fas fa-crown", description: "Master all advanced level flashcards", requirement: 12, color: "#ef4444" },
    { id: "perfect_score", name: "Perfect Score", icon: "fas fa-trophy", description: "Master all 32 flashcards", requirement: 32, color: "#f59e0b" },
    { id: "streak_3", name: "3-Day Streak", icon: "fas fa-fire", description: "Study for 3 consecutive days", requirement: 3, color: "#f97316" },
    { id: "streak_7", name: "7-Day Streak", icon: "fas fa-fire-alt", description: "Study for 7 consecutive days", requirement: 7, color: "#dc2626" },
    { id: "adaptive_learner", name: "Adaptive Learner", icon: "fas fa-brain", description: "Complete 50 adaptive sessions", requirement: 50, color: "#6366f1" },
    { id: "difficulty_master", name: "Difficulty Master", icon: "fas fa-sliders-h", description: "Rate 100 flashcards by difficulty", requirement: 100, color: "#8b5cf6" }
];

// Smart Flashcard Manager with Adaptive Learning
class SmartFlashcardManager {
    constructor() {
        this.allFlashcards = JSON.parse(JSON.stringify(allFlashcards)); // Deep copy
        this.currentLevel = "all";
        this.filteredFlashcards = [];
        this.sessionQueue = [];
        this.currentCardIndex = 0;
        this.isFlipped = false;
        this.studyHistory = [];
        this.dayStreak = 0;
        this.lastStudyDate = null;
        this.unlockedBadges = [];
        this.sessionMastered = 0;
        this.totalSessions = 0;
        this.adaptiveSettings = {
            sessionSize: 10,
            hardFrequency: 3, // How many times more often hard cards appear
            easyDelay: 3, // Days until easy cards are shown again
            newCardsPerSession: 3
        };
        
        this.init();
    }
    
    init() {
        // Load saved data
        this.loadFromStorage();
        // Initialize session
        this.startNewSession();
    }
    
    loadFromStorage() {
        try {
            const savedData = JSON.parse(localStorage.getItem('smartflash_data'));
            if (savedData) {
                this.allFlashcards = savedData.allFlashcards || this.allFlashcards;
                this.currentLevel = savedData.currentLevel || "all";
                this.studyHistory = savedData.studyHistory || [];
                this.dayStreak = savedData.dayStreak || 0;
                this.lastStudyDate = savedData.lastStudyDate ? new Date(savedData.lastStudyDate) : null;
                this.unlockedBadges = savedData.unlockedBadges || [];
                this.totalSessions = savedData.totalSessions || 0;
                this.adaptiveSettings = savedData.adaptiveSettings || this.adaptiveSettings;
                
                // Update streak
                this.updateStreak();
            }
        } catch (error) {
            console.error("Error loading from storage:", error);
        }
    }
    
    saveToStorage() {
        try {
            const data = {
                allFlashcards: this.allFlashcards,
                currentLevel: this.currentLevel,
                studyHistory: this.studyHistory,
                dayStreak: this.dayStreak,
                lastStudyDate: this.lastStudyDate,
                unlockedBadges: this.unlockedBadges,
                totalSessions: this.totalSessions,
                adaptiveSettings: this.adaptiveSettings
            };
            localStorage.setItem('smartflash_data', JSON.stringify(data));
        } catch (error) {
            console.error("Error saving to storage:", error);
        }
    }
    
    updateStreak() {
        const today = new Date().toDateString();
        
        if (!this.lastStudyDate) {
            this.dayStreak = 1;
            this.lastStudyDate = new Date();
        } else {
            const lastDate = new Date(this.lastStudyDate).toDateString();
            const todayDate = new Date().toDateString();
            
            if (lastDate === todayDate) {
                // Already studied today, keep streak
                return;
            }
            
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayStr = yesterday.toDateString();
            
            if (lastDate === yesterdayStr) {
                // Studied yesterday, increment streak
                this.dayStreak++;
            } else {
                // Break in streak, reset to 1
                this.dayStreak = 1;
            }
        }
        
        this.lastStudyDate = new Date();
    }
    
    startNewSession() {
        this.totalSessions++;
        this.sessionMastered = 0;
        this.filterByLevel(this.currentLevel);
        this.buildSessionQueue();
        this.currentCardIndex = 0;
        this.isFlipped = false;
        
        // Update streak
        this.updateStreak();
        this.saveToStorage();
    }
    
    filterByLevel(level) {
        this.currentLevel = level;
        if (level === "all") {
            this.filteredFlashcards = this.allFlashcards.filter(card => 
                !card.nextReview || new Date(card.nextReview) <= new Date()
            );
        } else {
            this.filteredFlashcards = this.allFlashcards.filter(card => 
                card.level === level && (!card.nextReview || new Date(card.nextReview) <= new Date())
            );
        }
        return this.filteredFlashcards;
    }
    
    buildSessionQueue() {
        this.sessionQueue = [];
        
        // Separate cards by difficulty
        const easyCards = this.filteredFlashcards.filter(card => card.difficulty === "easy");
        const mediumCards = this.filteredFlashcards.filter(card => card.difficulty === "medium");
        const hardCards = this.filteredFlashcards.filter(card => card.difficulty === "hard");
        const unknownCards = this.filteredFlashcards.filter(card => !card.difficulty || card.difficulty === "unknown");
        
        // Calculate weights based on adaptive settings
        const totalCards = Math.min(this.adaptiveSettings.sessionSize, this.filteredFlashcards.length);
        const hardWeight = this.adaptiveSettings.hardFrequency;
        
        // Build weighted queue
        for (let i = 0; i < totalCards; i++) {
            let availableCards = [];
            
            // Prioritize hard and unknown cards
            if (hardCards.length > 0 && i % hardWeight === 0) {
                availableCards = hardCards;
            } else if (unknownCards.length > 0) {
                availableCards = unknownCards;
            } else if (mediumCards.length > 0) {
                availableCards = mediumCards;
            } else {
                availableCards = easyCards;
            }
            
            if (availableCards.length > 0) {
                const randomIndex = Math.floor(Math.random() * availableCards.length);
                const card = availableCards[randomIndex];
                
                // Remove from source array to avoid duplicates
                const sourceArray = this.filteredFlashcards.filter(c => c.id === card.id)[0];
                const sourceIndex = this.filteredFlashcards.indexOf(sourceArray);
                if (sourceIndex > -1) {
                    this.sessionQueue.push(card);
                }
            }
        }
        
        // If queue is empty, add some new cards
        if (this.sessionQueue.length === 0 && this.filteredFlashcards.length > 0) {
            const newCards = this.filteredFlashcards
                .filter(card => !card.lastReviewed)
                .slice(0, this.adaptiveSettings.newCardsPerSession);
            
            this.sessionQueue.push(...newCards);
        }
        
        // Shuffle the queue
        this.shuffleArray(this.sessionQueue);
    }
    
    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }
    
    getCurrentCard() {
        if (this.sessionQueue.length === 0 || this.currentCardIndex >= this.sessionQueue.length) {
            return null;
        }
        return this.sessionQueue[this.currentCardIndex];
    }
    
    rateCard(difficulty) {
        const currentCard = this.getCurrentCard();
        if (!currentCard) return null;
        
        // Update card difficulty and scheduling
        const cardIndex = this.allFlashcards.findIndex(c => c.id === currentCard.id);
        if (cardIndex === -1) return null;
        
        const card = this.allFlashcards[cardIndex];
        const oldDifficulty = card.difficulty;
        card.difficulty = difficulty;
        card.lastReviewed = new Date().toISOString();
        card.reviewCount = (card.reviewCount || 0) + 1;
        
        // Calculate next review date based on difficulty
        const now = new Date();
        let nextInterval = 1;
        
        switch(difficulty) {
            case "easy":
                nextInterval = this.adaptiveSettings.easyDelay;
                card.easeFactor = Math.min(2.5, (card.easeFactor || 2.5) * 1.3);
                break;
            case "medium":
                nextInterval = 1;
                card.easeFactor = (card.easeFactor || 2.5) * 1.0;
                break;
            case "hard":
            case "unknown":
                nextInterval = 0.1; // Review again today
                card.easeFactor = Math.max(1.3, (card.easeFactor || 2.5) * 0.8);
                break;
        }
        
        // Calculate next review date
        const nextReview = new Date(now);
        nextReview.setDate(nextReview.getDate() + nextInterval);
        card.nextReview = nextReview.toISOString();
        
        // Add to study history
        this.studyHistory.unshift({
            cardId: card.id,
            term: card.term,
            difficulty: difficulty,
            timestamp: new Date().toISOString(),
            level: card.level,
            topic: card.topic
        });
        
        // Keep only last 100 history items
        if (this.studyHistory.length > 100) {
            this.studyHistory = this.studyHistory.slice(0, 100);
        }
        
        // Move to next card
        this.currentCardIndex++;
        this.isFlipped = false;
        
        // Check if session is complete
        if (this.currentCardIndex >= this.sessionQueue.length) {
            this.startNewSession();
        }
        
        // Check for badges
        const newBadges = this.checkForBadges();
        
        // Save state
        this.saveToStorage();
        
        return {
            card,
            oldDifficulty,
            newBadges
        };
    }
    
    flipCard() {
        this.isFlipped = !this.isFlipped;
        return this.isFlipped;
    }
    
    skipCard() {
        this.currentCardIndex++;
        this.isFlipped = false;
        
        if (this.currentCardIndex >= this.sessionQueue.length) {
            this.startNewSession();
        }
        
        return this.getCurrentCard();
    }
    
    checkForBadges() {
        const newBadges = [];
        const stats = this.getStats();
        
        badges.forEach(badge => {
            if (this.unlockedBadges.includes(badge.id)) return;
            
            let requirementMet = false;
            
            switch(badge.id) {
                case "first_step":
                    requirementMet = stats.totalStudied >= badge.requirement;
                    break;
                case "quick_learner":
                    requirementMet = this.sessionMastered >= badge.requirement;
                    break;
                case "basic_master":
                    const basicCards = this.allFlashcards.filter(c => c.level === "basic");
                    const masteredBasic = basicCards.filter(c => c.reviewCount >= 3).length;
                    requirementMet = masteredBasic >= badge.requirement;
                    break;
                case "intermediate_pro":
                    const intermediateCards = this.allFlashcards.filter(c => c.level === "intermediate");
                    const masteredIntermediate = intermediateCards.filter(c => c.reviewCount >= 3).length;
                    requirementMet = masteredIntermediate >= badge.requirement;
                    break;
                case "advanced_expert":
                    const advancedCards = this.allFlashcards.filter(c => c.level === "advanced");
                    const masteredAdvanced = advancedCards.filter(c => c.reviewCount >= 3).length;
                    requirementMet = masteredAdvanced >= badge.requirement;
                    break;
                case "perfect_score":
                    requirementMet = stats.totalMastered >= badge.requirement;
                    break;
                case "streak_3":
                    requirementMet = this.dayStreak >= badge.requirement;
                    break;
                case "streak_7":
                    requirementMet = this.dayStreak >= badge.requirement;
                    break;
                case "adaptive_learner":
                    requirementMet = this.totalSessions >= badge.requirement;
                    break;
                case "difficulty_master":
                    const ratedCards = this.allFlashcards.filter(c => c.reviewCount > 0).length;
                    requirementMet = ratedCards >= badge.requirement;
                    break;
            }
            
            if (requirementMet) {
                this.unlockedBadges.push(badge.id);
                newBadges.push(badge);
            }
        });
        
        return newBadges;
    }
    
    getStats() {
        const totalCards = this.allFlashcards.length;
        const studiedCards = this.allFlashcards.filter(c => c.reviewCount > 0).length;
        const masteredCards = this.allFlashcards.filter(c => c.reviewCount >= 3).length;
        const totalStudied = this.studyHistory.length;
        
        // Calculate difficulty distribution
        const easyCards = this.allFlashcards.filter(c => c.difficulty === "easy").length;
        const mediumCards = this.allFlashcards.filter(c => c.difficulty === "medium").length;
        const hardCards = this.allFlashcards.filter(c => c.difficulty === "hard").length;
        
        // Calculate average difficulty
        let avgDifficulty = 0;
        if (studiedCards > 0) {
            const difficultyScores = this.allFlashcards
                .filter(c => c.difficulty && c.reviewCount > 0)
                .map(c => {
                    switch(c.difficulty) {
                        case "easy": return 1;
                        case "medium": return 2;
                        case "hard": return 3;
                        default: return 2;
                    }
                });
            
            if (difficultyScores.length > 0) {
                avgDifficulty = difficultyScores.reduce((a, b) => a + b, 0) / difficultyScores.length;
            }
        }
        
        // Calculate learning speed (mastered per session)
        const learningSpeed = this.totalSessions > 0 ? (masteredCards / this.totalSessions) * 100 : 0;
        
        return {
            totalCards,
            studiedCards,
            masteredCards,
            totalStudied,
            masteryPercentage: totalCards > 0 ? Math.round((masteredCards / totalCards) * 100) : 0,
            easyCards,
            mediumCards,
            hardCards,
            avgDifficulty: avgDifficulty.toFixed(1),
            learningSpeed: Math.round(learningSpeed),
            dayStreak: this.dayStreak,
            totalSessions: this.totalSessions,
            sessionProgress: this.sessionQueue.length > 0 ? 
                Math.round((this.currentCardIndex / this.sessionQueue.length) * 100) : 0
        };
    }
    
    getSessionStats() {
        const easyInSession = this.sessionQueue.filter(c => c.difficulty === "easy").length;
        const hardInSession = this.sessionQueue.filter(c => c.difficulty === "hard").length;
        
        return {
            total: this.sessionQueue.length,
            current: this.currentCardIndex + 1,
            easy: easyInSession,
            hard: hardInSession
        };
    }
    
    resetAdaptiveData() {
        this.allFlashcards = JSON.parse(JSON.stringify(allFlashcards));
        this.studyHistory = [];
        this.unlockedBadges = [];
        this.totalSessions = 0;
        this.sessionMastered = 0;
        this.startNewSession();
        this.saveToStorage();
    }
    
    updateAdaptiveSettings(settings) {
        this.adaptiveSettings = { ...this.adaptiveSettings, ...settings };
        this.saveToStorage();
        this.startNewSession();
    }
}

// Animation Manager
class AnimationManager {
    static createConfetti() {
        const container = document.getElementById('bird-container');
        const colors = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];
        
        for (let i = 0; i < 100; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'bird';
            confetti.innerHTML = '🎉';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = '-50px';
            confetti.style.fontSize = Math.random() * 20 + 15 + 'px';
            confetti.style.opacity = '1';
            confetti.style.color = colors[Math.floor(Math.random() * colors.length)];
            
            confetti.style.animation = `confetti ${Math.random() * 3 + 2}s linear forwards`;
            confetti.style.animationDelay = Math.random() * 1 + 's';
            
            container.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 5000);
        }
    }
    
    static flyingBirdWithBadge(badgeName) {
        const container = document.getElementById('bird-container');
        const bird = document.createElement('div');
        bird.className = 'bird';
        bird.innerHTML = '🏆';
        bird.style.left = '-100px';
        bird.style.top = '50%';
        bird.style.opacity = '1';
        bird.style.fontSize = '4rem';
        bird.style.color = '#f59e0b';
        
        bird.style.animation = `flyAcross 4s ease-in-out forwards`;
        
        container.appendChild(bird);
        
        setTimeout(() => {
            bird.remove();
        }, 4000);
    }
    
    static celebrateBadge(badge) {
        this.createConfetti();
        this.flyingBirdWithBadge(badge.name);
    }
}

// DOM Manager
class DOMManager {
    constructor(flashcardManager) {
        this.flashcardManager = flashcardManager;
        this.initElements();
        this.setupEventListeners();
        this.updateDisplay();
    }
    
    initElements() {
        // Screens
        this.flashcardScreen = document.getElementById('flashcard-screen');
        this.progressScreen = document.getElementById('progress-screen');
        
        // Flashcard elements
        this.flashcard = document.getElementById('flashcard');
        this.cardContentFront = document.getElementById('card-content-front');
        this.cardContentBack = document.getElementById('card-content-back');
        this.cardLevelFront = document.getElementById('card-level-front');
        this.cardLevelBack = document.getElementById('card-level-back');
        this.cardTopicFront = document.getElementById('card-topic-front');
        this.cardTopicBack = document.getElementById('card-topic-back');
        
        // Stats elements
        this.sessionCount = document.getElementById('session-count');
        this.sessionTotal = document.getElementById('session-total');
        this.streakCount = document.getElementById('streak-count');
        this.masteredCount = document.getElementById('mastered-count');
        this.efficiencyScore = document.getElementById('efficiency-score');
        this.sessionProgress = document.getElementById('session-progress');
        
        // Info elements
        this.nextReview = document.getElementById('next-review');
        this.adaptiveStatus = document.getElementById('adaptive-status');
        this.sessionStats = document.getElementById('session-stats');
        
        // Progress screen elements
        this.totalMastery = document.getElementById('total-mastery');
        this.masteryFillTotal = document.getElementById('mastery-fill-total');
        this.easyCount = document.getElementById('easy-count');
        this.mediumCount = document.getElementById('medium-count');
        this.hardCount = document.getElementById('hard-count');
        this.totalStudied = document.getElementById('total-studied');
        this.avgDifficulty = document.getElementById('avg-difficulty');
        this.bestStreak = document.getElementById('best-streak');
        this.learningSpeed = document.getElementById('learning-speed');
        this.historyList = document.getElementById('history-list');
        this.badgesContainer = document.getElementById('badges-container');
        this.unlockedBadges = document.getElementById('unlocked-badges');
        this.calendarGrid = document.getElementById('calendar-grid');
        this.currentMonth = document.getElementById('current-month');
        
        // Settings elements
        this.sessionSize = document.getElementById('session-size');
        this.sessionSizeValue = document.getElementById('session-size-value');
        this.hardFrequency = document.getElementById('hard-frequency');
        this.hardFrequencyValue = document.getElementById('hard-frequency-value');
        this.easyDelay = document.getElementById('easy-delay');
        this.easyDelayValue = document.getElementById('easy-delay-value');
        
        // Buttons
        this.levelButtons = document.querySelectorAll('.level-btn');
        this.themeToggle = document.getElementById('theme-toggle');
        this.progressBtn = document.getElementById('progress-btn');
        this.backBtn = document.getElementById('back-btn');
        this.flipBtn = document.getElementById('flip-btn');
        this.skipBtn = document.getElementById('skip-btn');
        this.difficultyButtons = document.querySelectorAll('.difficulty-btn');
        this.resetAdaptiveBtn = document.getElementById('reset-adaptive');
        this.prevMonthBtn = document.getElementById('prev-month');
        this.nextMonthBtn = document.getElementById('next-month');
        
        // Modal elements
        this.modal = document.getElementById('celebration-modal');
        this.achievementTitle = document.getElementById('achievement-title');
        this.achievementDesc = document.getElementById('achievement-desc');
        this.badgeCelebration = document.getElementById('badge-celebration');
        this.closeModalBtn = document.querySelector('.close-modal');
        this.closeCelebrationBtn = document.getElementById('close-celebration');
        
        // Notification
        this.notification = document.getElementById('notification');
        this.notificationText = document.getElementById('notification-text');
    }
    
    setupEventListeners() {
        // Theme toggle
        this.themeToggle.addEventListener('click', () => this.toggleTheme());
        
        // Level buttons
        this.levelButtons.forEach(btn => {
            btn.addEventListener('click', () => this.changeLevel(btn.dataset.level));
        });
        
        // Screen navigation
        this.progressBtn.addEventListener('click', () => this.showProgressScreen());
        this.backBtn.addEventListener('click', () => this.showFlashcardScreen());
        
        // Flashcard controls
        this.flipBtn.addEventListener('click', () => this.flipCard());
        this.skipBtn.addEventListener('click', () => this.skipCard());
        this.flashcard.addEventListener('click', () => this.flipCard());
        
        // Difficulty buttons
        this.difficultyButtons.forEach(btn => {
            btn.addEventListener('click', () => this.rateCard(btn.dataset.difficulty));
        });
        
        // Settings
        this.sessionSize.addEventListener('input', () => this.updateSessionSize());
        this.hardFrequency.addEventListener('input', () => this.updateHardFrequency());
        this.easyDelay.addEventListener('input', () => this.updateEasyDelay());
        this.resetAdaptiveBtn.addEventListener('click', () => this.resetAdaptiveData());
        
        // Calendar navigation
        this.prevMonthBtn.addEventListener('click', () => this.changeMonth(-1));
        this.nextMonthBtn.addEventListener('click', () => this.changeMonth(1));
        
        // Modal
        this.closeModalBtn.addEventListener('click', () => this.hideModal());
        this.closeCelebrationBtn.addEventListener('click', () => this.hideModal());
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) this.hideModal();
        });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => this.handleKeyboardShortcuts(e));
    }
    
    toggleTheme() {
        document.body.classList.toggle('light-mode');
        const isLightMode = document.body.classList.contains('light-mode');
        localStorage.setItem('smartflash_theme', isLightMode ? 'light' : 'dark');
    }
    
    changeLevel(level) {
        this.levelButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.level === level);
        });
        
        this.flashcardManager.currentLevel = level;
        this.flashcardManager.startNewSession();
        this.updateDisplay();
    }
    
    flipCard() {
        this.flashcardManager.flipCard();
        this.flashcard.classList.toggle('flipped', this.flashcardManager.isFlipped);
        this.animateFlip();
    }
    
    animateFlip() {
        this.flashcard.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.flashcard.style.transform = 'scale(1)';
        }, 150);
    }
    
    skipCard() {
        this.flashcardManager.skipCard();
        this.updateCardDisplay();
        this.showNotification("Card skipped", "info");
    }
    
    rateCard(difficulty) {
        const result = this.flashcardManager.rateCard(difficulty);
        if (!result) return;
        
        const { card, newBadges } = result;
        
        // Show notification
        let message = `Card marked as ${difficulty}`;
        let type = "success";
        
        switch(difficulty) {
            case "easy": message = "✓ Easy - Will review in " + this.flashcardManager.adaptiveSettings.easyDelay + " days"; break;
            case "medium": message = "✓ Medium - Will review tomorrow"; break;
            case "hard": message = "⚠ Hard - Will review again soon"; type = "warning"; break;
            case "unknown": message = "❓ Don't know - Will review today"; type = "info"; break;
        }
        
        this.showNotification(message, type);
        
        // Show celebration for new badges
        if (newBadges.length > 0) {
            this.showCelebrationModal(newBadges[0]);
        }
        
        // Update display
        this.updateDisplay();
    }
    
    updateSessionSize() {
        const value = parseInt(this.sessionSize.value);
        this.sessionSizeValue.textContent = `${value} cards`;
        this.flashcardManager.updateAdaptiveSettings({ sessionSize: value });
        this.updateDisplay();
    }
    
    updateHardFrequency() {
        const value = parseInt(this.hardFrequency.value);
        this.hardFrequencyValue.textContent = `${value}x More`;
        this.flashcardManager.updateAdaptiveSettings({ hardFrequency: value });
        this.updateDisplay();
    }
    
    updateEasyDelay() {
        const value = parseInt(this.easyDelay.value);
        this.easyDelayValue.textContent = `${value} days`;
        this.flashcardManager.updateAdaptiveSettings({ easyDelay: value });
        this.updateDisplay();
    }
    
    resetAdaptiveData() {
        if (confirm("Are you sure you want to reset all adaptive learning data? This will clear your progress history and reset all cards.")) {
            this.flashcardManager.resetAdaptiveData();
            this.updateDisplay();
            this.showNotification("Adaptive data reset successfully", "info");
        }
    }
    
    showFlashcardScreen() {
        this.flashcardScreen.classList.add('active');
        this.progressScreen.classList.remove('active');
    }
    
    showProgressScreen() {
        this.progressScreen.classList.add('active');
        this.flashcardScreen.classList.remove('active');
        this.updateProgressScreen();
    }
    
    updateDisplay() {
        this.updateCardDisplay();
        this.updateStats();
        this.updateSessionInfo();
    }
    
    updateCardDisplay() {
        const currentCard = this.flashcardManager.getCurrentCard();
        
        if (!currentCard) {
            this.cardContentFront.textContent = "🎉 Session Complete!";
            this.cardContentBack.textContent = "You've reviewed all cards for this session. Start a new session or change levels.";
            this.cardLevelFront.textContent = "COMPLETE";
            this.cardLevelBack.textContent = "COMPLETE";
            this.cardTopicFront.textContent = "Session";
            this.cardTopicBack.textContent = "Session";
            return;
        }
        
        this.cardContentFront.textContent = currentCard.term;
        this.cardContentBack.textContent = currentCard.definition;
        this.cardLevelFront.textContent = currentCard.level.toUpperCase();
        this.cardLevelBack.textContent = currentCard.level.toUpperCase();
        this.cardTopicFront.textContent = currentCard.topic;
        this.cardTopicBack.textContent = currentCard.topic;
        
        // Reset flip state
        this.flashcard.classList.toggle('flipped', this.flashcardManager.isFlipped);
    }
    
    updateStats() {
        const stats = this.flashcardManager.getStats();
        const sessionStats = this.flashcardManager.getSessionStats();
        
        // Update session progress
        this.sessionCount.textContent = sessionStats.current;
        this.sessionTotal.textContent = sessionStats.total;
        this.sessionProgress.style.width = `${stats.sessionProgress}%`;
        
        // Update stats bar
        this.streakCount.textContent = stats.dayStreak;
        this.masteredCount.textContent = stats.masteredCards;
        this.efficiencyScore.textContent = `${stats.learningSpeed}%`;
    }
    
    updateSessionInfo() {
        const stats = this.flashcardManager.getStats();
        const sessionStats = this.flashcardManager.getSessionStats();
        
        // Calculate next review
        const nextReviewDate = new Date();
        nextReviewDate.setDate(nextReviewDate.getDate() + 1);
        const options = { weekday: 'short', month: 'short', day: 'numeric' };
        this.nextReview.textContent = nextReviewDate.toLocaleDateString('en-US', options);
        
        // Update adaptive status
        this.adaptiveStatus.textContent = "Active";
        this.adaptiveStatus.style.color = "#10b981";
        
        // Update session stats
        this.sessionStats.textContent = `${sessionStats.easy} easy, ${sessionStats.hard} hard`;
    }
    
    updateProgressScreen() {
        const stats = this.flashcardManager.getStats();
        
        // Update mastery stats
        this.totalMastery.textContent = `${stats.masteryPercentage}%`;
        this.masteryFillTotal.style.width = `${stats.masteryPercentage}%`;
        
        // Update difficulty counts
        this.easyCount.textContent = stats.easyCards;
        this.mediumCount.textContent = stats.mediumCards;
        this.hardCount.textContent = stats.hardCards;
        
        // Update history stats
        this.totalStudied.textContent = stats.totalStudied;
        this.avgDifficulty.textContent = stats.avgDifficulty;
        this.bestStreak.textContent = stats.dayStreak; // Using current streak as best for now
        this.learningSpeed.textContent = `${stats.learningSpeed}%`;
        
        // Update badges
        this.updateBadgesDisplay();
        
        // Update history list
        this.updateHistoryList();
        
        // Update calendar
        this.updateCalendar();
        
        // Update settings
        this.updateSettingsDisplay();
    }
    
    updateBadgesDisplay() {
        this.badgesContainer.innerHTML = '';
        this.unlockedBadges.textContent = this.flashcardManager.unlockedBadges.length;
        
        badges.forEach(badge => {
            const isUnlocked = this.flashcardManager.unlockedBadges.includes(badge.id);
            const badgeElement = document.createElement('div');
            badgeElement.className = `badge ${isUnlocked ? 'unlocked' : 'locked'}`;
            badgeElement.innerHTML = `
                <i class="${badge.icon}"></i>
                <div class="badge-tooltip">
                    <strong>${badge.name}</strong><br>
                    ${badge.description}
                </div>
            `;
            
            if (isUnlocked) {
                badgeElement.style.color = badge.color;
            }
            
            this.badgesContainer.appendChild(badgeElement);
        });
    }
    
    updateHistoryList() {
        this.historyList.innerHTML = '';
        
        const history = this.flashcardManager.studyHistory.slice(0, 10);
        
        if (history.length === 0) {
            this.historyList.innerHTML = `
                <div class="history-item">
                    <span class="history-term">No study history yet</span>
                    <div class="history-details">
                        <span>Start studying to see history</span>
                    </div>
                </div>
            `;
            return;
        }
        
        history.forEach(item => {
            const historyItem = document.createElement('div');
            historyItem.className = 'history-item';
            
            const date = new Date(item.timestamp);
            const timeString = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            
            let difficultyColor = '#94a3b8';
            switch(item.difficulty) {
                case 'easy': difficultyColor = '#10b981'; break;
                case 'medium': difficultyColor = '#f59e0b'; break;
                case 'hard': difficultyColor = '#ef4444'; break;
            }
            
            historyItem.innerHTML = `
                <span class="history-term">${item.term}</span>
                <div class="history-details">
                    <span style="color: ${difficultyColor}">${item.difficulty}</span>
                    <span>${item.level}</span>
                    <span>${timeString}</span>
                </div>
            `;
            
            this.historyList.appendChild(historyItem);
        });
    }
    
    updateCalendar() {
        const now = new Date();
        const currentMonth = now.getMonth();
        const currentYear = now.getFullYear();
        
        // Update month header
        const monthNames = ["January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"];
        this.currentMonth.textContent = `${monthNames[currentMonth]} ${currentYear}`;
        
        // Generate calendar grid
        const firstDay = new Date(currentYear, currentMonth, 1);
        const lastDay = new Date(currentYear, currentMonth + 1, 0);
        const daysInMonth = lastDay.getDate();
        
        // Clear grid
        this.calendarGrid.innerHTML = '';
        
        // Add empty cells for days before the first day of the month
        const startingDay = firstDay.getDay();
        for (let i = 0; i < startingDay; i++) {
            const emptyCell = document.createElement('div');
            emptyCell.className = 'calendar-day empty';
            this.calendarGrid.appendChild(emptyCell);
        }
        
        // Add days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            const dayCell = document.createElement('div');
            dayCell.className = 'calendar-day';
            dayCell.textContent = day;
            
            // Check if this day has study history
            const dayDate = new Date(currentYear, currentMonth, day);
            const dayStr = dayDate.toDateString();
            
            // Find study sessions for this day
            const daySessions = this.flashcardManager.studyHistory.filter(item => {
                const itemDate = new Date(item.timestamp);
                return itemDate.toDateString() === dayStr;
            });
            
            if (daySessions.length > 0) {
                // Calculate average difficulty for the day
                const difficulties = daySessions.map(s => s.difficulty);
                const easyCount = difficulties.filter(d => d === 'easy').length;
                const hardCount = difficulties.filter(d => d === 'hard').length;
                
                if (easyCount > hardCount) {
                    dayCell.classList.add('easy-day');
                } else if (hardCount > easyCount) {
                    dayCell.classList.add('hard-day');
                } else {
                    dayCell.classList.add('medium-day');
                }
                
                dayCell.classList.add('studied');
            }
            
            // Highlight today
            if (day === now.getDate() && currentMonth === now.getMonth()) {
                dayCell.classList.add('today');
            }
            
            this.calendarGrid.appendChild(dayCell);
        }
    }
    
    changeMonth(delta) {
        // This would normally change the calendar view
        // For now, we'll just update with the current month
        this.updateCalendar();
    }
    
    updateSettingsDisplay() {
        const settings = this.flashcardManager.adaptiveSettings;
        
        this.sessionSize.value = settings.sessionSize;
        this.sessionSizeValue.textContent = `${settings.sessionSize} cards`;
        
        this.hardFrequency.value = settings.hardFrequency;
        this.hardFrequencyValue.textContent = `${settings.hardFrequency}x More`;
        
        this.easyDelay.value = settings.easyDelay;
        this.easyDelayValue.textContent = `${settings.easyDelay} days`;
    }
    
    showNotification(message, type = "success") {
        this.notificationText.textContent = message;
        
        // Set color based on type
        switch(type) {
            case "success":
                this.notification.style.background = "#10b981";
                break;
            case "warning":
                this.notification.style.background = "#f59e0b";
                break;
            case "info":
                this.notification.style.background = "#3b82f6";
                break;
            case "error":
                this.notification.style.background = "#ef4444";
                break;
        }
        
        this.notification.classList.add('show');
        
        setTimeout(() => {
            this.notification.classList.remove('show');
        }, 3000);
    }
    
    showCelebrationModal(badge) {
        this.achievementTitle.textContent = badge.name;
        this.achievementDesc.textContent = badge.description;
        
        const badgeIcon = this.badgeCelebration.querySelector('.badge-icon-large i');
        badgeIcon.className = badge.icon;
        badgeIcon.style.color = badge.color;
        
        this.modal.style.display = 'flex';
        
        // Trigger celebration animations
        AnimationManager.celebrateBadge(badge);
    }
    
    hideModal() {
        this.modal.style.display = 'none';
    }
    
    handleKeyboardShortcuts(event) {
        if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') {
            return;
        }
        
        switch(event.key.toLowerCase()) {
            case ' ':
                event.preventDefault();
                this.flipCard();
                break;
                
            case '1':
                event.preventDefault();
                this.rateCard('easy');
                break;
                
            case '2':
                event.preventDefault();
                this.rateCard('medium');
                break;
                
            case '3':
                event.preventDefault();
                this.rateCard('hard');
                break;
                
            case '4':
                event.preventDefault();
                this.rateCard('unknown');
                break;
                
            case 's':
                event.preventDefault();
                this.skipCard();
                break;
                
            case 'escape':
                event.preventDefault();
                if (this.progressScreen.classList.contains('active')) {
                    this.showFlashcardScreen();
                }
                this.hideModal();
                break;
                
            case 'p':
                event.preventDefault();
                this.showProgressScreen();
                break;
        }
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    console.log("🚀 SmartFlash Adaptive Learning System Initializing...");
    
    // Load saved theme
    const savedTheme = localStorage.getItem('smartflash_theme') || 'dark';
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
    }
    
    // Initialize managers
    const flashcardManager = new SmartFlashcardManager();
    const domManager = new DOMManager(flashcardManager);
    
    // Make available globally for debugging
    window.smartFlash = {
        manager: flashcardManager,
        dom: domManager
    };
    
    console.log("✅ SmartFlash initialized successfully!");
});

// Fallback initialization
if (document.readyState === 'interactive' || document.readyState === 'complete') {
    document.dispatchEvent(new Event('DOMContentLoaded'));
}