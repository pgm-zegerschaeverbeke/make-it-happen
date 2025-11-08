const tableName = "tasks";

const seed = async function (knex) {
  // Deletes ALL existing entries
  await knex(tableName).truncate();
  await knex(tableName).insert([
    {
      task_content: "Write code",
      category_id: 1,
      is_done: false,
    },
    {
      task_content: "Test features",
      category_id: 1,
      is_done: false,
    },
    {
      task_content: "Fix bugs",
      category_id: 1,
      is_done: false,
    },
    {
      task_content: "Vacuum",
      category_id: 2,
      is_done: false,
    },
    {
      task_content: "Dusting",
      category_id: 2,
      is_done: false,
    },
    {
      task_content: "Mop the floor",
      category_id: 2,
      is_done: false,
    },
    {
      task_content: "Carrots",
      category_id: 3,
      is_done: false,
    },
    {
      task_content: "Tomatoes",
      category_id: 3,
      is_done: false,
    },
    {
      task_content: "Spinach",
      category_id: 3,
      is_done: false,
    },
  ]);
};

export { seed };

