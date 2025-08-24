const URL = "https://official-joke-api.appspot.com/random_joke";

const fetchApi = async ()=>{
  console.log("geting api....");
  let response = await fetch(URL); 
  console.log(response.status);  //like this we can get a specific content from the api, like status, status 200 indicate responce taken successfully
}

// let promis = fetch(URL);
// console.log("geting responce....");
// promis.then((res)=>{
//   console.log("working fine");
//   console.log(res);
// });