import questionsData from '../data/questions.json';

export interface IQuestion {
    id: string;
    type: string;
    text: string;
    options: string[];
    correctAnswer: string;
    explanation: string;
}

export class Question implements IQuestion {
    constructor(
        public id: string,
        public type: string,
        public text: string,
        public options: string[],
        public correct: string,
        public explanation: string
    ) { }

    get correctAnswer() {
        return this.correct;
    }

    validate(answer: string): boolean {
        return this.correct === answer;
    }
}

export class QuestionBank {
    private questions: Question[] = [];

    constructor() {
        this.loadQuestions();
    }

    private loadQuestions() {
        this.questions = questionsData.map(q => new Question(
            q.id,
            q.type,
            q.text,
            q.options,
            q.correctAnswer,
            q.explanation
        ));
    }

    getAll(): Question[] {
        return this.questions;
    }

    getById(id: string): Question | undefined {
        return this.questions.find(q => q.id === id);
    }
}

export class Randomizer {
    static getRandomQuestions(allQuestions: Question[], count: number, excludeIds: string[] = []): Question[] {
        const available = allQuestions.filter(q => !excludeIds.includes(q.id));

        // Shuffle
        const shuffled = [...available].sort(() => 0.5 - Math.random());

        // If we don't have enough questions after exclusion, we might need to include some excluded ones (but try to avoid very recent ones if implemented deeper)
        // For now, simple fallback: if not enough, take from full pool
        if (shuffled.length < count) {
            const remainingNeeded = count - shuffled.length;
            const others = allQuestions.filter(q => excludeIds.includes(q.id)).sort(() => 0.5 - Math.random());
            return [...shuffled, ...others.slice(0, remainingNeeded)];
        }

        return shuffled.slice(0, count);
    }
}
