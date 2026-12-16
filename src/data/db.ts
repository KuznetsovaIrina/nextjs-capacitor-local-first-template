import Dexie, { Table } from "dexie";
import { Settings } from "./repo/settings.types";

interface Day {
  id: string;
  date: string;
  createdAt: number;
  updatedAt: number;
}

interface Thought {
  id: string;
  dayId: string;
  text: string;
  createdAt: number;
  updatedAt: number;
}

interface Finding {
  id: string;
  dayId: string;
  text: string;
  createdAt: number;
  updatedAt: number;
}

class AppDB extends Dexie {
  days!: Table<Day, string>;
  thoughts!: Table<Thought, string>;
  findings!: Table<Finding, string>;
  settings!: Table<Settings, string>;

  constructor() {
    super("AppDB");

    this.version(1).stores({
      days: "id, date, createdAt, updatedAt",
      thoughts: "id, dayId, createdAt, updatedAt",
      findings: "id, dayId, createdAt, updatedAt",
      settings: "id",
    });
  }
}

export const db = new AppDB();
