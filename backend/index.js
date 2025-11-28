// const express = require('express');
const connectToMongo = require('./db');
const express = require('express');


connectToMongo();

const app = express();
const port = 7456;

// port 3000 is for React so use 5000 here

app.use(express.json());

app.use('/api/auth', require('./routes/auth'));
app.use('/api/notes', require('./routes/notes'));


app.listen(port, () => {
  console.log(`iNotebook backend listening at http://localhost:${port}`);
})

// app.get('/', (req, res) => {
//   res.send('Hello World! localhost:3000');
// });

// app.get('/login', (req, res) => {
//   res.send('Login Page');
// });

// app.get('/signup', (req, res) => {
//   res.send('Signup Page');
// });
