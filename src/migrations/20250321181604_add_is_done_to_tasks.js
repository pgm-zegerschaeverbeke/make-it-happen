const tableName = "tasks";

export function up(knex) {
    return knex.schema.alterTable(tableName, function (table) {
        table.boolean('is_done').defaultTo(false);
    });
}

export function down(knex) {
    return knex.schema.alterTable(tableName, function (table) {
        table.dropColumn('is_done');
    });
}