import Exam from '#models/exam'
import Question from '#models/question'
import type { HttpContext } from '@adonisjs/core/http'
import { createExamValidator } from '#validators/exam'
import { randomUUID } from 'node:crypto'
import { publish } from '@yosone/broker'

export default class ExamAuthoringsController {
  /**
   * Display a list of resource
   */
  async index({}: HttpContext) {
    const exams = await Exam.query().preload('author')

    return exams.map((exam) => ({
      id: exam.id,
      title: exam.title,
      description: exam.description,
      createdAt: exam.createdAt?.toISO() ?? null,
      updatedAt: exam.updatedAt?.toISO() ?? null,
      authorId: exam.userId,
      authorNickname: exam.author?.fullName ?? null,
      tags: exam.tags ?? [],
    }))
  }

  /**
   * Handle form submission for the create action
   */
  async store({ request, userId }: HttpContext) {
    const {
      title,
      description,
      tags,
      lesson_related_id: lessonRelatedId,
      questions,
    } = await request.validateUsing(createExamValidator)

    const exam = await Exam.create({
      title,
      description: description ?? null,
      lessonRelatedId: lessonRelatedId ?? null,
      userId,
      tags: tags ?? [],
    })

    // Attach questions with their position and points
    if (questions && Array.isArray(questions)) {
      for (const q of questions) {
        const question = await Question.find(q.id)
        if (!question) {
          return { error: `Question with ID ${q.id} not found`, status: 404 }
        }
        await exam.related('questions').attach({
          [q.id]: {
            id: randomUUID(),
            position: q.position ?? 0,
            points: q.points ?? 0,
          },
        })
      }
    }

    // Reload exam with questions
    await exam.load('questions')
    publish("exam-created-stream", {
      type: "exam.created",
      payload: {
        examId: exam.id,
        examTitle: exam.title,
        examCreationDate: new Date().toISOString(),
        authorId: userId,
        relatedLesson: exam.lessonRelatedId,
      }
    })
    return exam
  }

  /**
   * Show individual record
   */
  async show({ params }: HttpContext) {
    const exam = await Exam.find(params.id)
    if (!exam) return { error: 'Exam not found' }
    return exam
  }

  async showQuestion({ params }: HttpContext) {
    const question = await Question.find(params.id)
    if (!question) return { error: 'Question not found' }
    return question
  }

  /**
   * Handle form submission for the edit action
   */
  /*async update({ params, request }: HttpContext) {}*/

  /**
   * Delete record
   */
  async destroy({ params }: HttpContext) {
    const exam = await Exam.find(params.id)
    if (!exam) return { error: 'Exam not found' }
    await exam.delete()
    return { message: 'Exam ' + exam.id + ' deleted successfully' }
  }
}
