import knex from "../lib/Knex.js";
import { Model } from "objection";
import Category from "./Category.js";
import User from "./User.js";

Model.knex(knex);

export default class Task extends Model {
  static get tableName() {
    return "tasks";
  }

  static get idColumn() {
    return "id";
  }

  static get jsonSchema() {
    return {
      type: "object",
      required: ["task_content", "category_id"],
      properties: {
        id: { type: "integer" },
        task_content: { type: "string", minLength: 1, maxLength: 255 },
        category_id: { type: "integer" },
        user_id: { type: "integer" },
        is_done: { type: "boolean"}
      },
    };
  }

  static get relationMappings() {
    return {
      category: {
        relation: Model.BelongsToOneRelation,
        modelClass: Category,
        join: {
          from: "tasks.category_id",
          to: "categories.id",
        },
      },
      user: {
        relation: Model.BelongsToOneRelation,
        modelClass: User,
        join: {
          from: 'tasks.user_id',
          to: 'users.id'
        }
      }
    };
  }
}