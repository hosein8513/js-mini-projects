const name = document.getElementById("name")
const drinktype = document.getElementById("drinktype")
const extras = document.getElementById("extras")
const error = document.getElementById("error")
const orders = document.getElementById("orders")
const submitorder = () => {
    const customername = document.getElementById("name").value.trim();
    const customerdrink = document.getElementById("drinktype").value.trim();
    let customerextras = document.getElementById("extras").value.trim();
    if (!customername ||!customerdrink ) {
        error.innerText="لطفا مقادیر خواسته شده را کامل کنید"
    } 
     if (!customerextras || customerextras === " ") {
        customerextras = "بدون افزودنی"
    }  
        alert(`نام مشتری :${customername} 
            نوشیدنی مشتری : ${customerdrink}
افزودنی مشتری :${customerextras}

            `)
        const neworder = document.createElement("li")
        neworder.innerText=`نام مشتری :${customername} 
            نوشیدنی مشتری : ${customerdrink}
افزودنی مشتری :${customerextras}

            `
        orders.appendChild(neworder)
name.value = ""
drinktype.value = ""
extras.value = ""
    

}