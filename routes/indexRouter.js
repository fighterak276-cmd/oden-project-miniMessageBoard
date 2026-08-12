const express = require('express');
const { Router } = require('express');
const route = Router();

const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];

route.use(express.urlencoded({extended: true}))

route.get('/', (req, res) => {

    res.render('index', {
        title: 'Mini Message-board',
        messages: messages
    });
});

route.get('/new', (req, res) => {

    res.render('form')
});

route.post('/new', (req, res) => {

    const userName = req.body['user-name'];
    const newMessage = req.body['new-message'];

    messages.push({
        text: newMessage,
        user: userName,
        added: new Date()

    })

    res.redirect('/')
});


module.exports = route;

