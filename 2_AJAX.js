const URL = "https://official-joke-api.appspot.com/random_joke";
let jockEle=document.querySelector("#fact");
let jockBtn=document.querySelector(".facts");

const fetchApi = async ()=>{
  console.log("geting api....");
  let response = await fetch(URL); 
  console.log(response.status);  //like this we can get a specific content from the api, like status, status 200 indicate responce taken successfully

  let data = await response.json();  //this make API data readable
  console.log(data);
  console.log(data.setup);
  console.log(data.punchline);
  
  jockEle.innerText = `${data.setup}\n${data.punchline}`;
  // console.log(jockEle)

  //console.log(data[0]);  /if data is stored in form of index
}

jockBtn.addEventListener("click",fetchApi);



//bellow is the promisses way to get data printed and geting responce my API 
// function fetchApi(){
//   let promis = fetch(URL);
//   promis.then((res)=>{
//     return res.json();
//   }).then((data)=>{
//     console.log(data);
//     jockEle.innerText=`${data.setup}\n${data.punchline}`;  
//   })
// }

// jockBtn.addEventListener("click",fetchApi);