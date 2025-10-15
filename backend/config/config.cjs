require('dotenv').config({ path: '/app/.env' });

module.exports = {
    development: {
        username: process.env.POSTGRES_USER,
        password: process.env.POSTGRES_PASSWORD,
        database: process.env.POSTGRES_DB,
        host: process.env.POSTGRES_HOST,
        dialect: 'postgres'
    },
        test_postgresql: {
        username: "test_user",
        password: "test_password",
        database: "database_test",
        host: "127.0.0.1",
        dialect: "postgres",
        logging: false 
    },
    test: {
        dialect: "sqlite",
        storage: ":memory:",
        logging: false,
    }
}
