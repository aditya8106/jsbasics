fetch("https://jsonplaceholder.typicode.com/users/1")
  .then(response => response.json())
  .then(user => {
    console.log("User:", user);
    return fetch(`https://jsonplaceholder.typicode.com/posts?userId=${user.id}`);
  })
  .then(response => response.json()) 
  .then(posts => {
    console.log("User's Posts:", posts); 
  })
  .catch(error => {
    console.error("Error:", error); 
  });
