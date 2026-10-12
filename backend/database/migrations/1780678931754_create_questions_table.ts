import { BaseSchema } from '@adonisjs/lucid/schema'

<<<<<<< HEAD
export enum QuestionType {
  DEFAULT = 'DEFAULT',
  MCQ = 'MCQ',
  TEXT = 'TEXT',
=======
export enum QuestionType
{
    DEFAULT="DEFAULT",
    MCQ="MCQ",
    TEXT="TEXT",
    C_FUNCTION="C_FUNCTION",
>>>>>>> feat/c_fun
}

export default class extends BaseSchema {
  protected tableName = 'questions'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.uuid('id').primary()
      table.string('title')
      table.enum('question_type', Object.values(QuestionType)).defaultTo(QuestionType.DEFAULT)
      table.json('good_answers').nullable()
      table.json('bad_answers').nullable()
      table.text('starter_code').nullable()
      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
