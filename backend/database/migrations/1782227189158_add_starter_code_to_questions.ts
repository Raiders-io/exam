import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'questions'

  async up() {
    if (!(await this.schema.hasColumn(this.tableName, 'starter_code'))) {
      this.schema.alterTable(this.tableName, (table) => {
        table.text('starter_code').nullable()
      })
    }
  }

  async down() {
    if (await this.schema.hasColumn(this.tableName, 'starter_code')) {
      this.schema.alterTable(this.tableName, (table) => {
        table.dropColumn('starter_code')
      })
    }
  }
}
