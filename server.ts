import dotenv from "dotenv";

dotenv.config();

import app from "./src/app";
import sequelize from "./src/config/database";

import "./src/models/User";
import "./src/models/Service";

import "./src/discord/bot";

const PORT: number = Number(process.env.PORT) || 5000;

sequelize
  .sync()
  .then(() => {
    console.log("Database connected");

    app.listen(PORT, () => {
      console.log(
        `Server running on port ${PORT}`
      );
    });
  })
  .catch((error: Error) => {
    console.error(error);
  });