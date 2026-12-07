import type { ApiEvent } from '@yosone/broker'

export interface QuestionSubmittedEvent extends ApiEvent<{
  type: 'exam.question.submitted'
  payload: {
    questionId: string
    submissionDate: string
  }
}> { }

export interface QuestionDeletedEvent extends ApiEvent<{
  type: 'exam.question.deleted'
  payload: {
    questionId: string
    submissionDate: string
  }
}> { }

export interface ExamCreatedEvent extends ApiEvent<{
  type: 'exam.created'
  payload: {
    examId: string
    examTitle: string
    examCreationDate: string
    authorId: string
    relatedLesson: string | null
  }
}> { }

export const EXAM_PAPER_SUBMITTED_STREAM = 'exam-paper-submitted-stream'

export interface ExamPaperSubmittedEvent extends ApiEvent<{
  examPaperId: string
  examId: string
  examTitle: string
  lessonRelatedId: string | null
  completedAt: string
  studentId: string
  scorePercent: number
  earnedPoints: number
  totalPoints: number
}> {
  type: 'exam.paper.submitted'
}

export interface AuthUserDeletedEvent extends ApiEvent<{
  type: 'auth.user.deleted'
  payload: {
    userId: string
  }
}> { }
