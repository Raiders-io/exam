import { ApiEvent } from "@yosone/broker";

export interface QuestionSubmittedEvent extends ApiEvent<{
    type: "exam.question.submitted",
    payload: {
        questionId: string
        submissionDate: string
        questionType: "multiple-choice" | "written" | "c-fun"
        answers: string
        mainReference: string | null
        funReference: string | null
    }
}> {}

export interface ExamCreatedEvent extends ApiEvent<{
    type: "exam.created",
    payload: {
        examId: string
        examTitle: string
        examDescription: string
        examCreationDate: string
        authorId: string
        relatedLesson: string | null
        questions: {
            questionId: string
            questionTitle: string
            weight: number
        }[]
    }
}> {}

export interface ExamPaperPassedEvent extends ApiEvent<{
    type: "exam.paper.passed",
    payload: {
        examId: string
        examTitle: string
        examPaperDate: string
        studentId: string
        score: number
    }
}> {}