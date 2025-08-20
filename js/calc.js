var num1 = prompt("لطفا عدد اول را وارد کنید :")
var num2 = prompt("لطفا عدد دوم را وارد کنید :")
var cal = prompt(" (+ - * / )لطفا عملیات را وارد کنید :")
var num3 = Number(num1);
var num4 = Number(num2);
if(cal == "+"){
    alert(num3 + num4)
}else if(cal == "-"){
    alert(num3 - num4)
}else if(cal == "*"){
    alert(num3 * num4)
}else if(cal == "/"){
    alert(num3 / num4)
}