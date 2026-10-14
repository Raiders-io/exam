import { ApiEvent } from "@yosone/broker";

export interface QuestionSubmittedEvent extends ApiEvent<{
    type: "exam.question.submitted",
    payload: {
        questionId: string
        submissionDate: string
    }
}> {}

export interface QuestionDeletedEvent extends ApiEvent<{
    type: "exam.question.deleted",
    payload: {
        questionId: string
        submissionDate: string
    }
}> {}

export interface ExamCreatedEvent extends ApiEvent<{
    type: "exam.created",
    payload: {
        examId: string
        examTitle: string
        examCreationDate: string
        authorId: string
        relatedLesson: string | null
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