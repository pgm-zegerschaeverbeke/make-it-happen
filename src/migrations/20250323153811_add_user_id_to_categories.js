const tableName = "Categories";

export function up(knex) {
    return knex.schema.alterTable(tableName, function (table) {
        table.integer("user_id").unsigned().notNullable().defaultTo(1);
        table.foreign("user_id").references("users.id").onDelete('CASCADE');
    });
}

export function down(knex) {
    return knex.schema.alterTable(tableName, function (table) {
        table.dropForeign("user_id");
        table.dropColumn("user_id");
    });
}