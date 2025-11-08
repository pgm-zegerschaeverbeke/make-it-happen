import knex from "../lib/Knex.js";
import { Model } from "objection";
import Task from "./Task.js";
import User from "./User.js"

// instantiate the model
Model.knex(knex);

export default class Category extends Model {
  static get tableName() {
    return "Categories";
  }

  static get idColumn() {
    return "id";
  }

  static get jsonSchema() {
    return {
      type: "object",
      required: ["label", "slug", "color"],
      properties: {
        id: { type: "integer" },
        label: { type: "string", minLength: 1, maxLength: 255 },
        slug: { type: "string", minLength: 1, maxLength: 255 },
        color: { type: "string", minLength: 1, maxLength: 7 },
        user_id: { type: "integer" },
      },
    };
  }

  static get relationMappings() {
    return {
      tasks: {
        relation: Model.HasManyRelation,
        modelClass: Task,
        join: {
          from: "categories.id",
          to: "tasks.category_id",
        },
        onDelete: "CASCADE", 
      },
      user: {
        relation: Model.BelongsToOneRelation,
        modelClass: User,
        join: {
          from: 'categories.user_id',
          to: 'users.id'
        }
      }
    };
  }
}
