require('dotenv').config();

const app = require('./app');
const connectDB = require('./config/db');

const port = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(port, () => {
      console.log(`JobTracker API listening on port ${port}`);
    });
  })
  .catch((error) => {
    console.error('Unable to start JobTracker API:', error.message);
    process.exitCode = 1;
  });
