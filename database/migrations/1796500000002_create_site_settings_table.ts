import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'site_settings'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').unsigned().notNullable()
      table.string('company_name', 255).notNullable()
      table.string('capacity_per_month_id', 255).notNullable()
      table.string('capacity_per_month_en', 255).notNullable()
      table.string('minimum_order_id', 255).notNullable()
      table.string('minimum_order_en', 255).notNullable()
      table.string('bag_weight', 50).notNullable()
      table.string('shipping_area_id', 255).notNullable()
      table.string('shipping_area_en', 255).notNullable()
      table.string('whatsapp_number', 64).notNullable()
      table.string('email', 255).notNullable()
      table.text('address_id').notNullable()
      table.text('address_en').notNullable()
      table.string('legal_number', 255).notNullable()

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
