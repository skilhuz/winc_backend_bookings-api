//Import Root
import express from "express";
import * as Sentry from "@sentry/node";
import "dotenv/config";

//Import Routes
import loginRouter from "./routes/login.js";
import usersRouter from "./routes/users.js";
import hostsRouter from "./routes/hosts.js";
import propertiesRouter from "./routes/properties.js";
import bookingsRouter from "./routes/bookings.js";
import reviewsRouter from "./routes/reviews.js";

//Import Error Handling
import log from "./middleware/logMiddleware.js";
import notFoundErrorHandler from "./middleware/notFoundErrorHandler.js";
import badRequestErrorHandler from "./middleware/badRequestErrorHandler.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

//Sentry set up
//Make .env file using example text and add DSN to .env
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

app.use(express.json());
app.use(log);

//Routes
app.get("/", (req, res) => {
  res.send("Hello world!");
});

app.use("/login", loginRouter);
app.use("/users", usersRouter);
app.use("/hosts", hostsRouter);
app.use("/properties", propertiesRouter);
app.use("/bookings", bookingsRouter);
app.use("/reviews", reviewsRouter);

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
