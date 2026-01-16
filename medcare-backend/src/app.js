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
app.use('/api/categories', require('./routes/category'));
app.use('/api/subcategories', require('./routes/subcategory'));
app.use('/api/medicines', require('./routes/medicine'));
app.use('/api/medicine-compositions', require('./routes/medicineComposition'));
app.use('/api/prescriptions', require('./routes/prescription'));
app.use('/api/search', require('./routes/search'));

module.exports = app;
