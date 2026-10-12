import { QuestionSchema } from '#database/schema'
import type { ManyToMany } from '@adonisjs/lucid/types/relations'
import Exam from './exam.ts'
import { manyToMany } from '@adonisjs/lucid/orm'
import { beforeCreate } from '@adonisjs/lucid/orm'
import { randomUUID } from 'node:crypto'

<<<<<<< HEAD
export enum QuestionType {
  DEFAULT = 'DEFAULT',
  MCQ = 'MCQ',
  TEXT = 'TEXT',
=======
export enum QuestionType
{
    DEFAULT = 'DEFAULT',
    MCQ = 'MCQ',
    TEXT = 'TEXT',
    C_FUNCTION = 'C_FUNCTION',
>>>>>>> feat/c_fun
}

export default class Question extends QuestionSchema {
  @beforeCreate()
  static assignId(question: Question) {
    question.id ??= randomUUID()
  }

  @manyToMany(() => Exam, {
    pivotTable: 'exams_questions',
    localKey: 'id',
    relatedKey: 'id',
    pivotForeignKey: 'question_id',
    pivotRelatedForeignKey: 'exam_id',
  })
  declare Exam: ManyToMany<typeof Exam>

  static randomQuestionType(): string {
    const types = Object.values(QuestionType)
    return types[Math.floor(Math.random() * types.length)]
  }

  static types(): string[] {
    return Object.values(QuestionType)
  }
}
