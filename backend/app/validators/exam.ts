import vine from '@vinejs/vine'
import type { Infer } from '@vinejs/vine/types'

export const createExamValidator = vine.create({
    title: vine.string().trim().minLength(1).maxLength(255),
    lesson_related_id: vine.string().uuid().optional().nullable(),
    questions: vine.array(
    vine.object({
      id: vine.number().positive(),
      position: vine.number().min(0),
      points: vine.number().min(0),
    })
  ),
})

export type CreateExamPayload = Infer<typeof createExamValidator>