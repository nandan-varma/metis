import { env } from "cloudflare:workers";
import { drizzle } from "drizzle-orm/d1";
import * as schema from "./db/schema";

export function getDb() {
  return drizzle(env.DB, { schema });
}

// Re-export types from schema
export type {
  User,
  Session,
  FoodEntry,
  InsertFoodEntry,
  CustomFood,
  InsertCustomFood,
  Goal,
  InsertGoal,
  Activity,
  InsertActivity,
  Favorite,
  WaterIntake,
  Streak,
} from "./db/schema";
