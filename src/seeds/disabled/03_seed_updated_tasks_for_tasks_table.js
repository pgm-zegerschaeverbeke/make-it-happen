const tableName = "tasks";

const seed = async function (knex) {
  // Deletes ALL existing entries
  await knex(tableName).truncate();
  await knex(tableName).insert([
    {
      task_content: "Write code",
      category_id: 1,
    },
    {
      task_content: "Test features",
      category_id: 1,
    },
    {
      task_content: "Fix bugs",
      category_id: 1,
    },
    {
      task_content: "Vacuum",
      category_id: 3,
    },
    {
      task_content: "Dusting",
      category_id: 3,
    },
    {
      task_content: "Mop the floor",
      category_id: 3,
    },
    {
      task_content: "Carrots",
      category_id: 4,
    },
    {
      task_content: "Tomatoes",
      category_id: 4,
    },
    {
      task_content: "Spinach",
      category_id: 4,
    },
  ]);
};

export { seed };

