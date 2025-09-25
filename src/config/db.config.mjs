import { Sequelize } from 'sequelize';

const dbConnection = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USERNAME,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: "postgres",
    port: process.env.DB_PORT,
    logging: process.env.NODE_ENV === "production" ? true : console.log,
    pool: {
      max: 200,
      min: 2,
      acquire: 30000,
      idle: 10000,
      evict: 1000
    }
  }
);

dbConnection.authenticate().then(() => {
  console.log('Connected with database.');
}).catch(error => {
  console.log("Database connection error occurred:", error);
});

(async () => {
  await dbConnection.sync({ alter: true});
  console.log("Database schema updated!");
})();

const terminateConnection = async () => {
  try {
    await dbConnection.close();
    console.log("Database connection closed gracefully");
  } catch (error) {
    console.error("Error closing database connection:", error);
  }
};

// Handle process termination
process.on("SIGINT", async () => { 
  await terminateConnection();
  process.exit(0);
});
process.on("SIGTERM", async () => { // Kill signal
  await terminateConnection();
  process.exit(0);
});
process.on("exit", async () => { // Process exit
  await terminateConnection();
});

export default dbConnection;