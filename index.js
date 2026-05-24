

const decrease = document.getElementById("drcBtn");
const increase = document.getElementById("ircBtn");
const reset = document.getElementById("rstBtn");
const counterlabel = document.getElementById("counterlabel");
let count=0;

ircBtn.onclick =function(){
    count++;
    counterlabel.textContent = count;
}
drcBtn.onclick =function(){
    count--;
    counterlabel.textContent = count;
}
rstBtn.onclick =function(){
    count=0;
    counterlabel.textContent = count;
}