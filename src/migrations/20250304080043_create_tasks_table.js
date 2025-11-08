const tableName = "tasks";

export function up(knex) {
    return knex.schema.createTable(tableName, function (table) {
        table.increments("id").primary();
        table.string('title').notNullable();
        table.string('slug').unique().notNullable();
        table.json('tasks_array').defaultTo(JSON.stringify([]));
    });
}

export function down(knex) {
    return knex.schema.dropTable(tableName);
}