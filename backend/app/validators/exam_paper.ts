import vine from '@vinejs/vine'

export const createExamPaperValidator = vine.create({
  examId: vine.number().positive(),
})

export const updateExamPaperValidator = vine.create({
  answers: vine
    .array(
      vine.object({
        id: vine.number().positive(),
        answer: vine.string().trim().maxLength(10000).nullable(),
      })
    )
    .optional(),
  submit: vine.boolean().optional(),
})
