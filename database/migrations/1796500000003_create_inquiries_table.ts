import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'inquiries'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').unsigned().notNullable()
      table.string('name', 255).notNullable()
      table.string('company', 255).nullable()
      table.string('country', 255).notNullable()
      table.string('email', 255).nullable()
      table.string('whatsapp', 64).nullable()
      table.string('product_label', 255).notNullable()
      table.string('quantity', 255).notNullable()
      table.boolean('wants_sample').notNullable().defaultTo(false)
      table.text('message').nullable()

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
