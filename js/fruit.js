const fruit =[];
const item1 = prompt("enter your first item :")
if(item1){
    fruit.push(item1)
    const item2 = confirm("do you have any item?")
    if(item2){
        const eitem2 = prompt("enter item 2 :")
        if(eitem2){
            fruit.push(eitem2)
            const item3 = confirm("do you have any item?")
            if(item3){
                const eitem3 = prompt("enter your item 3:")
                if(eitem3){fruit.push(eitem3)}
            }
        }
    }
}
alert(`your fruits are : ${fruit.join(" | ")}`)             //join اون چیزی که توش قرار دادیمو بین آیتم ها اضافه میکنه