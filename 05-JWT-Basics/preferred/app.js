require('dotenv').config();

const express = require('express');
const app = express();

const mainRouter = require('./routes/main');
const notFound = require('./middleware/notFound');

app.use(express.json());
app.use(express.static('./public'));

app.use('/api/v1', mainRouter);

app.use(notFound);

const port = process.env.PORT || 3000;


const start = async () => {
  try {
    app.listen(port, () =>
      console.log(`Server is started at ${port}...`)
    );
  } catch (error) {
    console.log(error);
  }
};

start();