//Import Root
import express from "express";
import * as Sentry from "@sentry/node";
import "dotenv/config";

//Import Routes
import loginRouter from "./routes/login.js";
import usersRouter from "./routes/users.js";
import hostsRouter from ".routes/hosts.js";

//Import Error Handling
import log from "./middelware/logMiddleware.js";
import notFoundErrorHandler from "./middelware/notFoundErrorHandler";
import badRequestErrorHandler from "./middelware/badRequestErrorHandler";
import errorHandler from "./middelware/errorHandler";

const app = express();

//Sentry set up
//Make .env file using example text and add DSN
Sentry.init({
  dsn: process.env.SENTRY_DSN,
  integrations: [
    //enable HTTP calls tracing
    new Sentry.Integrations.Http({ tracing: true }),
    //enable Express.js middleware tracing
    new Sentry.Integrations.Express({ app }),
  ],
  tracesSampleRate: 1.0,
});

app.use(Sentry.Handlers.requestHandler());
app.use(Sentry.Handlers.tracingHandler());

//Root middleware
app.use(express.json());
app.use(log);

//Routes
app.get("/", (req, res) => {
  res.send("Hello world!");
});

app.use("/login", loginRouter);
app.use("/users", usersRouter);
app.use("/hosts", hostsRouter);

//Error Handling
app.use(notFoundErrorHandler);
app.use(badRequestErrorHandler);
app.use(Sentry.Handlers.errorHandler());
app.use(errorHandler);

//Port
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server is listening on ${port}`);
});
