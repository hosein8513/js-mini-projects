const magicnumber = Math.ceil(Math.random()*10);        
let guess = 1
while (guess <= 5) {
    let wgues = Number(prompt("guess a number between 1 to 10 :"))
    guess++;
    
if (wgues === 0) {
    alert("you canceled the game")
    break
}
if (wgues <1){
    alert("undifined number")
    continue
}
if (wgues === magicnumber){
    alert("thats right"); break
}else{
    alert("wrong!")
}
if (guess === 5 ){
    alert(`game over the right answer was ${magicnumber}`)
}
if(!wgues){
    alert("game cancelled");break
}

}