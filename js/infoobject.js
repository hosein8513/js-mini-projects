const info = {};
info.name = prompt("please enter your name :")
info.age = prompt("please enter your age :")
info.city = prompt("please enter your city :")
info.hobbies = prompt("please enter 3 of your hobbies with , :").
split(",")                                     //موارد دریافتی را بصورت یک ارایه نمایش میدهد و علامت خواسته شده را میان ان قرار میدهد
let alertinfo = `your information is :
 name :${info.name}
 age :${info.age}
 city :${info.city}
 hobbies :${info.hobbies.join(" - ")}`
alert(alertinfo)