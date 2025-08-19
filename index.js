const jsonServer = require("json-server");
const cors = require("cors");
const server = jsonServer.create(); // setting up the server
const middleware = jsonServer.defaults();   // setting up the middleware
const route = jsonServer.router("db.json"); // setting up route

// implementing use

server.use(cors());
server.use(middleware);
server.use(route);

// create port 

const PORT = process.env.PORT || 3000;

// start the server 

server.listen(PORT, () => {
    console.log(`Server running at port: ${PORT}`);
});