import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'sale_note_items'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      table
        .integer('sale_note_id')
        .unsigned()
        .notNullable()
        .references('id')
        .inTable('sale_notes')
        .onDelete('CASCADE')
      table
        .integer('plastic_seed_id')
        .unsigned()
        .notNullable()
        .references('id')
        .inTable('plastic_seeds')
        .onDelete('CASCADE')

      table.float('weight_kg').notNullable()
      table.decimal('price_per_kg', 15, 2).notNullable()
      table.decimal('subtotal', 15, 2).notNullable()

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
