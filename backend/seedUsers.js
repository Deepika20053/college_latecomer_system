const fetch = require('node-fetch');

const url = 'http://localhost:5000/auth/seed';

const users = {
  users: [
    {
      name: "N.B.DEEPIKA",
      email: "deepikabhuvaneshwaran8@gmail.com",
      password: "123456",
      role: "guest"
    },
    {
      name: "dean",
      email: "deepikabhuvaneshwaran@gmail.com",
      password: "123456",
      role: "admin"
    }
  ]
};

fetch(url, {
  method: 'POST',
  body: JSON.stringify(users),
  headers: { 'Content-Type': 'application/json' }
})
  .then(res => res.json())
  .then(json => {
    console.log('Response from server:');
    console.log(json);
  })
  .catch(err => console.error(err));
