const changecolor = (e) =>{
e.style.backgroundColor = "orange"
}
const btn = document.getElementById("btn"); btn.addEventListener("click" , function (){
this.style.backgroundColor="red"
})


const key = document.getElementById("key")
key.addEventListener("keyup" , function(){
 console.log("کلیدی فشرده شد");
 
})
const check = document.getElementById("check");
check.addEventListener("change" , function() {
  console.log(this.checked);
  
})

const copy = document.getElementById("copyjs");
copy.addEventListener("copy" , () =>{
  alert("کپی شد")
})

const box = document.getElementById("jsbox");
box.addEventListener("dragover" , () => {
  console.log("دراپ شد ");
  
})

window.addEventListener("resize" , () => {
  console.log("سایز پنجره تغییر کرد ");
  
})