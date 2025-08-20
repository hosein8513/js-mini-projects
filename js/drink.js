const name = document.getElementById("entname")
const drink = document.getElementById("items")
const title = document.getElementById("title")
const error = document.getElementById("errmsg")
const orderlist = document.getElementById("orders")

function submitorder() {
    const customername = document.getElementById("entname").
    value.trim(); //فاصله های اضافی رو حذف میکنه
    const costumerdrink = document.getElementById("items").value

    if (customername === " " || !costumerdrink) {
        error.innerText = "لطفا مقادیر خواسته شده را کامل کنید"
    } else {
        const neworder = document.createElement("li")
        neworder.innerText = ` نام مشتری :${customername}||| سفارش مشتری : ${costumerdrink}`
        orderlist.appendChild(neworder)
        title.innerText = `انتخاب شما : ${costumerdrink}`

        name.value = ""
        drink.value =""

    }

}

function changetheme() {
    const changecolor = document.getElementById("card").classList.toggle("blueblack")
}
function resetlist() {
// orderlist.innerHTML = ""            //فرقش با ینر تکست اینه که با تگ یا المان کار داره نه صرفا با متن
orderlist.replaceChildren();            //این امنیت بالاتری نسبت به innerhtmlداره 
}