import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'purchase_note_items'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').unsigned().notNullable()
      table
        .integer('purchase_note_id')
        .unsigned()
        .notNullable()
        .references('id')
        .inTable('purchase_notes')
        .onDelete('CASCADE')

      table.string('plastic_type', 255).notNullable()
      table.json('weight_kgs').notNullable()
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
