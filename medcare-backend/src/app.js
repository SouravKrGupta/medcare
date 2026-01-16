const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
//rest object
const app = express();
//middlewares
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Routes
app.use('/api/auth', require('./routes/auth'));

module.exports = app;
