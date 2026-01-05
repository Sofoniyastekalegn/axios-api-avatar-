// 
fetch('/article/promise-chaining/user.json')
.then(response => response.json())
.then(user => fetch(`https://api.github.com/user/${user.name}`))

.then(githubUser => new Promise(function(resolve, reject) {
  let img = document.createElement('img');
  img.src = githubUser.avatar_url;

  img.className = 'promise-avatar-example';
  document.body.append(img);


  setTimeout(() => {
    img.remove();
    resolve(githubUser);
  }, 3000);
}))

.then(gihubUser => alert(`finished showing ${githubUser.name}`));
