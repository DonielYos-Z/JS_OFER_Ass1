const express=require("express")
const path = require("path")
const http = require("http")
const {routesInit} = require("./routes/configRoutes")
const usersRouter = require("./routes/users");
const app = express(); 
app.use(express.static(path.join(__dirname,"public")))
routesInit(app)
app.use("/users", usersRouter);
const server= http.createServer(app)
server.listen(3001)
console.log("express run http://localhost:3001/phones")