import { Client } from "pg";
import { PGDATABASE, PGHOST, PGPASSWORD, PGPORT, PGUSER } from "./config.js";
import { mock_results_100 } from "./models/mock_results_100.js";
export const client = new Client({
    user: PGUSER,
    password: PGPASSWORD,
    host: PGHOST,
    port: PGPORT,
    database: PGDATABASE,
});
try {
    await client.connect();
    await client.query(mock_results_100);
}
catch (error) {
    console.log(error);
}
