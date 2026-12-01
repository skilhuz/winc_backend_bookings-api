//Root
import express from "express";
import * as Sentry from "@sentry/node";
import "dotenv/config";

//Routes
import loginRouter from "./routes/login.js";

//Errors
import notFoundErrorHandler from "./middelware/notFoundErrorHandler";
import badRequestErrorHandler from "./middelware/badRequestErrorHandler";
import errorHandler from "./middelware/errorHandler";

const app = express();

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  integrations: [
    // enable HTTP calls tracing
    new Sentry.Integrations.Http({ tracing: true }),
    // enable Express.js middleware tracing
    new Sentry.Integrations.Express({ app }),
  ],
  tracesSampleRate: 1.0,
});

app.use(Sentry.Handlers.requestHandler());
app.use(Sentry.Handlers.tracingHandler());

app.get("/", (req, res) => {
  res.send("Hello world!");
});

app.listen(3000, () => {
  console.log("Server is listening on port 3000");
});
