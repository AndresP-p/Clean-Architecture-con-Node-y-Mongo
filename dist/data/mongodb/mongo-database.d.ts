interface Options {
    mongoUrl: string;
    dbName: string;
}
export declare class MongoDatabase {
    static connect(options: Options): Promise<boolean>;
}
export {};
//# sourceMappingURL=mongo-database.d.ts.map