const { Pool } = require('pg');

const connectionString = process.env.DATABASE_URL;
const poolConfig = connectionString
    ? { connectionString }
    : {
        user: process.env.PGUSER || 'postgres',
        host: process.env.PGHOST || 'localhost',
        database: process.env.PGDATABASE || 'new_automobile',
        password: process.env.PGPASSWORD,
        port: Number(process.env.PGPORT || 5432),
    };

if (!connectionString && !poolConfig.password) {
    throw new Error('Set DATABASE_URL or PGPASSWORD before starting the API.');
}

if (process.env.PGSSL === 'true') {
    poolConfig.ssl = {
        rejectUnauthorized: process.env.PGSSL_REJECT_UNAUTHORIZED !== 'false',
    };
}

module.exports = new Pool(poolConfig);
