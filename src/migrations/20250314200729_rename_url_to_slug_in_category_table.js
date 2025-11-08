const tableName = "Categories";

export function up(knex) {
  return knex.schema.alterTable(tableName, function (table) {
    table.renameColumn("url", "slug");
  });
}

export function down(knex) {
  return knex.schema.alterTable(tableName, function (table) {
    table.renameColumn("slug", "url"); 
  });
}