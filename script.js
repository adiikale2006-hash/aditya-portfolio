function toggleMode(){
document.body.classList.toggle("dark");
}

const words=[
"Graphic Designer",
"AI Creative Designer",
"Prompt Engineer",
"AI Innovator"
];

let i=0,j=0,del=false;

function typing(){
let text=words[i];

document.getElementById("typing").innerText=
text.substring(0,j);

if(!del){
j++;
if(j>text.length){
del=true;
setTimeout(typing,900);
return;
}
}else{
j--;
if(j==0){
del=false;
i=(i+1)%words.length;
}
}

setTimeout(typing,del?50:120);
}

typing();