import express, {
  Application,
  Request,
  Response,
} from "express";

import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import authRoutes from "./routes/authRoutes";

const app: Application = express();

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));

app.use("/api/v1/auth", authRoutes);

app.get(
  "/",
  (req: Request, res: Response): Response => {
    return res.json({
      message: "VyomXpress Backend Running",
    });
  }
);

export default app;