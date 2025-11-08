const tableName = "Categories";

const seed = async function (knex) {
  // Deletes ALL existing entries
  await knex(tableName).truncate();
  await knex(tableName).insert([
    { label: "Work", slug: "work" },
    { label: "Personal", slug: "personal" },
    { label: "Groceries", slug: "groceries" },
  ]);
};

export { seed };

