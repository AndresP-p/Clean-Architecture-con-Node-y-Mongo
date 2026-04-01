import mongoose from "mongoose";
export class MongoDatabase {
    static async connect(options) {
        const { dbName, mongoUrl } = options;
        try {
            mongoose.connect(mongoUrl, { dbName: dbName });
            console.log('Mongo Connected');
            return true;
        }
        catch (error) {
            console.log('Mongo connection error');
            throw error;
        }
    }
}
//# sourceMappingURL=mongo-database.js.map