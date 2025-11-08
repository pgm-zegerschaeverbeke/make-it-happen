const tableName = "categories";

export function up(knex) {
  return knex.schema.alterTable(tableName, function (table) {
    table.string("color", 7).notNullable().defaultTo("#1a1a1a");
  });
}

export function down(knex) {
  return knex.schema.alterTable(tableName, function (table) {
    table.dropColumn("color");
  });
}