const form = document.getElementById('loginForm');
const message = document.getElementById('message');

form.addEventListener('submit', function(e) {

  e.preventDefault();

  const user = document.getElementById('user').value.trim();
  const password = document.getElementById('password').value.trim();

  if(user === '' || password === '') {

    message.textContent = 'Please complete all fields';
    message.className = 'message error';

    return;
  }


  const users = [

    {
      username: 'abi',
      password: '1234'
    },

    {
      username: 'sergio varela',
      password: 'ICTeacher'
    },
     
  ];

  const validUser = users.find(account =>
    account.username === user &&
    account.password === password
  );

  if(validUser) {

    message.textContent = 'Login successful';
    message.className = 'message success';

  } else {

    message.textContent = 'Incorrect username or password';
    message.className = 'message error';
  }

});