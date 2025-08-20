var weight = prompt("لطفا وزن خود را به کیلو گرم وارد کنید :")
var height = prompt("لطفا قد خود را به متر وارد کنید :")
var gender = prompt("لطفا جنسیت خود را وارد کنید (آقا یا خانم)")
var urweight = Number(weight);
var urheight = Number(height);
var bmi = urweight / urheight**2;
alert(bmi);
if(gender == "آقا"){
    if(bmi >= 18 && bmi < 25){
        alert("شما دارای وزن متناسب هستید")
    }
    else if(bmi < 18){
        alert("شما دارای کمبود وزن هستید")
    }else{
        alert("شما دارای اضافه وزن هستید")
    }
}else if(gender == "خانم"){
      if(bmi >= 20 && bmi < 28){
        alert("شما دارای وزن متناسب هستید")
    }
    else if(bmi < 20){
        alert("شما دارای کمبود وزن هستید")
    }else{
        alert("شما دارای اضافه وزن هستید")
    }
}