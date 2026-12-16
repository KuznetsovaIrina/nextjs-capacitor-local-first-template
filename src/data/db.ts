import Dexie, { Table } from "dexie";
import { Settings } from "./repo/settings.types";
class AppDB extends Dexie {
  settings!: Table<Settings, string>;

  constructor() {
    super("AppDB");

    this.version(1).stores({
      settings: "id",
    });
  }
}

export const db = new AppDB();
