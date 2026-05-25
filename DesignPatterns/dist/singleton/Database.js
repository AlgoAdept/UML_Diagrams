"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Database = void 0;
class Database {
    constructor(connectionString) {
        this.connectionString = connectionString;
        // simulate connecting
    }
    static getInstance(connectionString) {
        if (!Database.instance) {
            if (!connectionString) {
                throw new Error('No connection string provided for initial Database creation');
            }
            Database.instance = new Database(connectionString);
        }
        return Database.instance;
    }
    query(sql) {
        return `executing on ${this.connectionString}: ${sql}`;
    }
}
exports.Database = Database;
Database.instance = null;
