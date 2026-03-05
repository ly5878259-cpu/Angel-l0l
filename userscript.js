export default function handler(req,res){

const { key } = req.query

// -------- KEYS --------
// format: KEY : "DAY.MONTH.YEAR"

const keys = {

"ANGEL-TEST": "21.3.2026",
"ANGEL-USER2": "30.3.2026"

}

// check key
if(!key || !keys[key]){
res.setHeader("content-type","application/javascript")
return res.send(`alert("Invalid Angel key")`)
}

// convert expiration date
const parts = keys[key].split(".")
const expireDate = new Date(parts[2], parts[1]-1, parts[0])

// check expiration
if(Date.now() > expireDate.getTime()){
res.setHeader("content-type","application/javascript")
return res.send(`alert("Angel key expired")`)
}

res.setHeader("content-type","application/javascript")

res.send(`

// -------- GREETING ROTATION --------
const greetings = ["Thank you for using angel", "Bypassing", "Almost done"];
let index = 0;

const greet = document.createElement("div");
greet.innerText = greetings[index];

greet.style.position = "fixed";
greet.style.top = "10px";
greet.style.right = "15px";
greet.style.padding = "8px 14px";
greet.style.fontWeight = "bold";
greet.style.fontSize = "16px";
greet.style.color = "#fff";
greet.style.background = "linear-gradient(45deg,#6ea8ff,#c58cff)";
greet.style.borderRadius = "8px";
greet.style.boxShadow = "0 0 12px #9ab6ff";
greet.style.zIndex = "2147483647";

document.body.appendChild(greet);

setInterval(()=>{
index = (index + 1) % greetings.length;
greet.innerText = greetings[index];
},2000);


// -------- MAIN BOX --------
const box = document.createElement("div");

box.style.position = "fixed";
box.style.top = "50%";
box.style.left = "50%";
box.style.transform = "translate(-50%,-50%)";
box.style.width = "320px";
box.style.padding = "20px";
box.style.textAlign = "center";
box.style.color = "#fff";
box.style.fontFamily = "monospace";
box.style.background = "linear-gradient(145deg,#4c7cff,#b16cff)";
box.style.borderRadius = "14px";
box.style.boxShadow = "0 0 35px rgba(140,160,255,0.8)";
box.style.zIndex = "2147483647";

document.body.appendChild(box);


// -------- TITLE --------
const title = document.createElement("div");
title.innerText = "Angel Bypasser";
title.style.fontSize = "20px";
title.style.fontWeight = "bold";
title.style.marginBottom = "12px";

box.appendChild(title);


// -------- LOADING BAR --------
const loadingText = document.createElement("div");
loadingText.style.marginTop = "10px";
loadingText.style.fontSize = "18px";

box.appendChild(loadingText);

let progress = 0;

function updateBar(){

const total = 20;
const filled = Math.floor((progress/100)*total);

const bar =
"[" +
"█".repeat(filled) +
"░".repeat(total-filled) +
"]";

loadingText.innerText = bar;

}

const timer = setInterval(()=>{

progress += 4;

updateBar();

if(progress >= 100){
clearInterval(timer);
callAPI();
}

},120);


// -------- API CALL --------
function callAPI(){

const api =
"http://5.39.63.207:2906/api/bypass?url=" +
encodeURIComponent(window.location.href);

GM_xmlhttpRequest({

method:"GET",
url:api,

onload:function(res){

let result = res.responseText;

try{

const data = JSON.parse(res.responseText);

if(data.key){
result = data.key;
}

}catch(e){}

box.innerHTML = "";

const resultText = document.createElement("div");
resultText.innerText = result;
resultText.style.marginBottom = "15px";
resultText.style.wordBreak = "break-all";

box.appendChild(resultText);

const copy = document.createElement("button");

copy.innerText = "Copy";

copy.style.padding = "7px 16px";
copy.style.border = "none";
copy.style.borderRadius = "7px";
copy.style.cursor = "pointer";
copy.style.background = "#ffffff";
copy.style.color = "#4c6fff";
copy.style.fontWeight = "bold";

copy.onclick = ()=>{

navigator.clipboard.writeText(result);
copy.innerText = "Copied!";

};

box.appendChild(copy);

if(typeof result === "string" && result.startsWith("http")){

window.location.href =
"https://montelopiuy.pythonanywhere.com/redirect?to=" +
encodeURIComponent(result);

}

}

});

}

`)
}
