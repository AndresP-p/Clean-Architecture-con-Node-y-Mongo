import { envs } from "./config/index.js";
import { MongoDatabase } from "./data/mongodb/mongo-database.js";
import { AppRoutes } from "./presentation/routes.js";
import { Server } from "./presentation/server.js";
(() => {
    main();
})();
async function main() {
    //await databse
    await MongoDatabase.connect({
        dbName: envs.MONGO_DB_NAME,
        mongoUrl: envs.MONGO_URL,
    });
    //inicio del server
    new Server({ port: envs.PORT,
        routes: AppRoutes.routes }).start();
}
//# sourceMappingURL=app.js.map