const tableName = "tasks";

const seed = async function (knex) {
  // Deletes ALL existing entries
  await knex(tableName).truncate();
  await knex(tableName).insert([
    {
      title: "Work",
      slug: "work",
      tasks_array: JSON.stringify(["Write code", "Test features", "Fix bugs"]),
    },
    {
      title: "Personal",
      slug: "personal",
      tasks_array: JSON.stringify(["Vacuum", "Dusting", "Mop the floor"]),
    },
    {
      title: "Groceries",
      slug: "groceries",
      tasks_array: JSON.stringify(["Carrots", "Tomatoes", "Spinach"]),
    },
  ]);
};

export { seed };
