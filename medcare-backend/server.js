const dotenv = require("dotenv");
const http = require("http");
const app = require("./src/app");
const connectDB = require("./src/config/db");
const { initSocket } = require("./src/sockets/chatSocket");
const colors = require("colors");

//dotenv conig
dotenv.config();
//Connect to database
connectDB();

const server = http.createServer(app);
initSocket(server);

//server Api test
app.get("/", async (req, res) => {
  res.send("server running");
});

//port
const PORT = process.env.PORT || 8080;
//listen port
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`.bgGreen.black);
});
