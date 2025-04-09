const express = require("express");
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");
const cors = require("cors");
require('dotenv').config();
const emailRoutes = require("./routes/email.routes");
const emailRoutesv2 = require("./routes/emailv2.routes");
const mapRoutes= require("./routes/map.routes");
const userRoutes = require("./routes/user.routes");
const errorHandler = require("./middlewares/errorHandler");
const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());


app.use(errorHandler);

// Routes
app.use("/api/v1/email", emailRoutes);
app.use("/api/v1/map", mapRoutes);

app.use("/api/v2/email", emailRoutesv2);
// app.use("/api/users", userRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Listening on port ${process.env.PORT}`);
});

