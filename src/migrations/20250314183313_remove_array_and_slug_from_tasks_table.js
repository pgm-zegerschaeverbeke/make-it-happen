const tableName = "tasks";

export function up(knex) {
    return knex.schema.alterTable(tableName, function (table) {
        table.dropColumn("slug");
        table.dropColumn("tasks_array");
    });
}

export function down(knex) {
    return knex.schema.alterTable(tableName, function (table) {
        table.string("slug").unique().notNullable();
        table.json("tasks_array").defaultTo(JSON.stringify([]));
    });
}