const { Pool } = require("pg");

const pool = new Pool({
  connectionString: "postgresql://neondb_owner:npg_rGoKXT8E9hLP@ep-autumn-leaf-a4rj48ep-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
});

pool.connect()
.then(()=> console.log("database is connected"))
.catch( err => console.log(err))

module.exports = pool;
