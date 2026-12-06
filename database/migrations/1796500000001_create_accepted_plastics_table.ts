import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'accepted_plastics'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').unsigned().notNullable()
      table.string('plastic_type', 50).notNullable()
      table.string('name_id', 255).notNullable()
      table.string('name_en', 255).notNullable()
      table.text('condition_id').notNullable()
      table.text('condition_en').notNullable()
      table.string('image_path', 255).nullable()
      table.integer('sort_order').unsigned().notNullable().defaultTo(0)
      table.boolean('is_published').notNullable().defaultTo(true)

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
