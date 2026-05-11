const express = require("express");
const app = express();

const userMigration = require("./migration/usermigration");
const userRoutes = require("./routes/userroutes");

const PORT = 5000;

app.use(express.json());

userMigration();

app.use("/api", userRoutes);

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});