fetch('http://localhost:8080/auth/register')
  .then(response => response.json())
  .then(data => {
    console.log(data)
  });