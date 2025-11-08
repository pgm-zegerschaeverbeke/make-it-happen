const tableName = "tasks";

export function up(knex) {
    return knex.schema.alterTable(tableName, function (table) {
        table.integer("user_id").unsigned();
        table.foreign("user_id").references("users.id").onDelete('CASCADE');
    });
}

export function down(knex) {
    return knex.schema.alterTable(tableName, function (table) {
        table.dropForeign("user_id");
        table.dropColumn("user_id");
    });
}