//Root
import express from "express";
import * as Sentry from "@sentry/node";
import "dotenv/config";

//Routes
import loginRouter from "./routes/login.js";
import usersRouter from "./routes/users.js";

//Errors
import log from "./middelware/logMiddleware.js";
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

app.use("/login", loginRouter);
app.use("/users", usersRouter);

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server is listening on ${port}`);
});
