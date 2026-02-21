const express = require('express');
require('dotenv').config();
const db = require('./config/database');
const bodyParser = require('body-parser');


const app = express()
app.use(bodyParser.json())

app.use('/api/users', require('./routes/User.routes'));
app.use('/api/expenses', require('./routes/Expense.routes'));
app.use('/api/balances', require('./routes/Balance.route'))

db.sync()
  .then(() => {
    app.listen(3000);
  });


const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))