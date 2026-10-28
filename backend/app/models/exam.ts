import { ExamSchema } from '#database/schema'
import type { BelongsTo, ManyToMany } from '@adonisjs/lucid/types/relations'
import { belongsTo, column, manyToMany, beforeCreate } from '@adonisjs/lucid/orm'
import Question from './question.ts'
import User from './user.ts'
import { randomUUID } from 'node:crypto'

export default class Exam extends ExamSchema {
  @column()
  declare tags: string[] | null

  @beforeCreate()
  static assignId(exam: Exam) {
    exam.id ??= randomUUID()
  }

  @belongsTo(() => User)
  declare author: BelongsTo<typeof User>

  @manyToMany(() => Question, {
    pivotTable: 'exams_questions',
    localKey: 'id',
    relatedKey: 'id',
    pivotForeignKey: 'exam_id',
    pivotRelatedForeignKey: 'question_id',
  })
  declare questions: ManyToMany<typeof Question>
}
