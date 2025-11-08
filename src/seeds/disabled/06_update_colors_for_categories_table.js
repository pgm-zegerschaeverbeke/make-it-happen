const tableName = "Categories";

const seed = async function (knex) {
  // Deletes ALL existing entries
  await knex(tableName).truncate();
  await knex(tableName).insert([
    { label: "Work", slug: "work", color: "#F27F0C" },
    { label: "Personal", slug: "personal", color: "#F2CC8F" },
    { label: "Groceries", slug: "groceries", color: "#053F5C" },
  ]);
};

export { seed };

