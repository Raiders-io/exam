import type { HttpContext } from '@adonisjs/core/http'
import Question from '#models/question'
import { createQuestionValidator, updateQuestionValidator } from '#validators/question'
import { validateCFunctionSources } from '#services/c_function_evaluator'
import { publish } from "@yosone/broker"


export default class QuestionsController {
  /**
   * Display a list of resource
   */
  async index({}: HttpContext) {
    const questions = await Question.all()
    return questions
  }

  /**
   * Handle form submission for the create action
   */
  async store({ request }: HttpContext) {
    const body = await request.validateUsing(createQuestionValidator)

    if (body.questionType === 'C_FUNCTION') {
      if (!body.starterCode || !body.referenceCode) {
        throw new Error(
          'C function question requires main code and reference function code'
        )
      }
      await validateCFunctionSources(body.starterCode, body.referenceCode)
    }

    const question = await Question.create({
      title: body.title,
      questionType: body.questionType || 'DEFAULT',
      goodAnswers: body.goodAnswers ? JSON.stringify(body.goodAnswers) : JSON.stringify([]),
      badAnswers: body.badAnswers ? JSON.stringify(body.badAnswers) : JSON.stringify([]),
      starterCode: body.starterCode || null,
      referenceCode: body.referenceCode || null,
      description: body.description ?? null,
    })

    publish("question-submitted-stream", {
      type: "exam.question.submitted",
      payload: {
        questionId: question.id,
        submissionDate: new Date().toISOString(),
      }
    })
    return question
  }

  /**
   * Show individual record
   */
  async show({ params }: HttpContext)
  {
    const question = await Question.find(params.id)
    if (!question)
      return { error: "Question not found" }
    return question
  }

  /**
   * Handle form submission for the edit action
   */
  async update({ params, request }: HttpContext)
  {
    const question = await Question.find(params.id)
    if (!question)
      return { error: "Question not found" }

    const body = await request.validateUsing(updateQuestionValidator)

    question.title = body.title ?? question.title
    question.questionType = body.questionType ?? question.questionType
    question.goodAnswers = body.goodAnswers ?? question.goodAnswers
    question.badAnswers = body.badAnswers ?? question.badAnswers
    question.starterCode = body.starterCode ?? question.starterCode
    question.referenceCode = body.referenceCode ?? question.referenceCode
    question.description = body.description ?? question.description

    const nextQuestionType = body.questionType ?? question.questionType
    if (nextQuestionType === 'C_FUNCTION') {
      if (!question.starterCode || !question.referenceCode) {
        throw new Error(
          'C function question requires main code and reference function code'
        )
      }
      await validateCFunctionSources(question.starterCode, question.referenceCode)
    }

    await question.save()
    return question
  }

  /**
   * Delete record
   */
  async destroy({ params }: HttpContext) {
    const question = await Question.find(params.id)
    if (!question)
      return { error: "Question not found" }

    await question.delete()
    publish("question-deleted-stream", {
      type: "exam.question.deleted",
      payload: {
        questionId: question.id,
        submissionDate: new Date().toISOString(),
      }
    })
    return { message: `Question ${params.id} deleted successfully` }
  }
}
