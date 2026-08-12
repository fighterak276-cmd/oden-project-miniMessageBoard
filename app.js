const express = require('express');
const app = express();

const process = require('process');
process.loadEnvFile();

const path = require('node:path');

const indexRouter = require('./routes/indexRouter.js')


const port = process.env.PORT;



app.listen(port, () => {
    console.log('Server is listening on port ' + port);
});


app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');


app.use('/', indexRouter)