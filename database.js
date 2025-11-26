import * as SQLite from 'expo-sqlite';
const db = SQLite.openDatabase('lila.db');

export const setupDatabase = ()=>{
 db.transaction(tx=>{
  tx.executeSql(`CREATE TABLE IF NOT EXISTS expenses(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    description TEXT NOT NULL,
    amount REAL NOT NULL,
    category TEXT,
    date TEXT NOT NULL,
    is_fixed INTEGER NOT NULL
  );`);
  tx.executeSql(`CREATE TABLE IF NOT EXISTS savings(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    amount REAL NOT NULL,
    date TEXT NOT NULL
  );`);
 });
};
export default db;