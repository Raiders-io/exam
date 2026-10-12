import { ExamSchema } from '#database/schema'
import type { ManyToMany } from '@adonisjs/lucid/types/relations'
import { manyToMany, beforeCreate } from '@adonisjs/lucid/orm'
import Question from './question.ts'
import { randomUUID } from 'node:crypto'

export default class Exam extends ExamSchema {
  @beforeCreate()
  static assignId(exam: Exam) {
    exam.id ??= randomUUID()
  }

  @manyToMany(() => Question, {
    pivotTable: 'exams_questions',
    localKey: 'id',
    relatedKey: 'id',
    pivotForeignKey: 'exam_id',
    pivotRelatedForeignKey: 'question_id',
  })
  declare questions: ManyToMany<typeof Question>
}
