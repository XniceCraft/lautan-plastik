import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'products'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').unsigned().notNullable()
      table.string('slug', 255).notNullable().unique()
      table.string('plastic_type', 50).notNullable()
      table.string('name_id', 255).notNullable()
      table.string('name_en', 255).notNullable()
      table.text('description_id').notNullable()
      table.text('description_en').notNullable()
      table.string('color_id', 255).notNullable()
      table.string('color_en', 255).notNullable()
      table.string('grade', 255).notNullable()
      table.text('application_id').notNullable()
      table.text('application_en').notNullable()
      table.decimal('bag_weight_kg', 8, 2).notNullable()
      table.json('specs').notNullable()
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
