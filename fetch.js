const loadData = () => {
    fetch('https://jsonplaceholder.typicode.com/todos/1')
      .then(response => response.json())
      .then(json => console.log(json))
}

const loadPost = () => {
  const url = "https://jsonplaceholder.typicode.com/posts";//target url

  fetch(url)//target url is passed as 'url' parameter in fetch() also promises a response
  .then((res)=>res.json())//the promised response is stored inside then() as 'res' parameter. res.json() promises a josn data
  .then((json) => {
    console.log(json)
    displayPost(json);
  }); //promised json data is passed inside 'data' parameter
};

const displayPost = (posts) => {
  posts.forEach((post) => { 
  console.log(post);//Every single json data is displayed
  })
};

 

