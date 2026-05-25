export class Database {
  private static instance: Database | null = null;
  private connectionString: string;

  private constructor(connectionString: string) {
    this.connectionString = connectionString;
    // simulate connecting
  }

  static getInstance(connectionString?: string) {
    if (!Database.instance) {
      if (!connectionString) {
        throw new Error('No connection string provided for initial Database creation');
      }
      Database.instance = new Database(connectionString);
    }
    return Database.instance;
  }

  query(sql: string) {
    return `executing on ${this.connectionString}: ${sql}`;
  }
}
