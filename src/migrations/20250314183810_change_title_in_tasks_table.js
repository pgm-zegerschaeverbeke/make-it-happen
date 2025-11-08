const tableName = "tasks";

export function up(knex) {
  return knex.schema.alterTable(tableName, function (table) {
    table.renameColumn("title", "task_content");
  });
}

export function down(knex) {
  return knex.schema.alterTable(tableName, function (table) {
    table.renameColumn("task_content", "title"); 
  });
}