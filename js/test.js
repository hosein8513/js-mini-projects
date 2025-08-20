const form = document.getElementById("form");
const name = document.getElementById("name");
const family = document.getElementById("family");
const email = document.getElementById("email");
const job = document.getElementById("job");
const phone = document.getElementById("phone");
const gender = document.getElementById("gender");


let people = []

//ثبت کاربر
form.addEventListener("submit",
    (e) => {
        e.preventDefault();

        const newperson = {
            pname: name.value.trim(),
            pfamily: family.value.trim(),
            pemail: email.value.trim(),
            pjob: job.value.trim(),
            pphone: phone.value.trim(),
            pgender: gender.value
        }
     if(!newperson.pname || !newperson.pfamily || !newperson.pemail){
        alert("لطقا موارد خواسته را کامل کنید.");
        return;
     }

        people.push(newperson)
        form.reset()
    }
)
//نمایش همه کاربران 
document.getElementById("showall").addEventListener("click", () => {
    if (people.length === 0) {
        modal.innerHTML = "<h3>هنوز کاربری ثبت نشده است</h3>"
    } else {
        modal.innerHTML = "<h3>لیست کاربران</h3>"
        const list = document.createElement("ul")

        people.forEach((person, index) => {
            const li = document.createElement("li")
            const {
                pname,
                pfamily,
                pemail,
                pjob,
                pphone,
                pgender
            } = person
            li.innerText = `${index+1} . ${pname} ${pfamily}
            ایمیل :${pemail}
            شغل :${pjob || "---"} 
            شماره تلفن :${pphone || "---"}
            جنسیت :${pgender || '---'}`
            list.appendChild(li)
        })
        modal.appendChild(list)
    }
    handleshowmodal()
})
//مخفی شدن مدال 
overlay.addEventListener("click", () => {
    overlay.style.opacity = "0";
    overlay.style.visibility = "hidden";
    modal.style.opacity = "0";
    modal.style.visibility = "hidden";
})
//جستجو با ایمیل
document.getElementById("search").addEventListener("click", () => {
    const semail = prompt("لطفا ایمیل را وارد کنید :")
    const person = people.filter((e) => {
        return e.pemail === semail
    })
    if (person.length > 0) {
        modal.innerHTML = "<h3>افراد یافت شده</h3>"
        person.forEach((person) => {
            const {
                pname,
                pfamily,
                pemail,
                pjob,
                pphone,
                pgender
            } = person
            modal.innerHTML += `
            <hr>
            <p>نام :${pname}</p>
            <p>نام خانوادگی :${pfamily}</p>
            <p>ایمیل :${pemail}</p>
            <p>شغل :${pjob}</p>
            <p>شماره تلفن :${pphone}</p>
            <p>جنسیت :${pgender}</p>`

        })

    } else {
        modal.innerHTML = "<h3>فردی با این مشخصات یافت نشد</h3>"
    }
    handleshowmodal()
})
//آیا همه شاغلند ؟
document.getElementById("allhavejob").addEventListener("click", () => {
    const allhavejob = people.every(j=>j.pjob !== "")
    allhavejob ? modal.innerHTML = "<h3>همه افراد دارای شغل هستند✅</h3>"
    : modal.innerHTML = "<h3>بعضی از افراد شغل خود را ثبت نکرده اند❌</h3>"
    handleshowmodal()
})
//آیا حداقل یک مرد وجود دارد ؟
document.getElementById("man").addEventListener("click" , () => {
    const man = people.some(m => m.pgender ==="مرد")
    man ? modal.innerHTML = "<h3>حداقل یک مرد وجود دارد🙍‍♂️</h3>"
    : modal.innerHTML = "<h3>هیچ مردی وجود ندارد❌</h3>"
    handleshowmodal()
})



const handleshowmodal = () => {
    modal.style.opacity = "1";
    modal.style.visibility = "visible";
    overlay.style.opacity = "1";
    overlay.style.visibility = "visible";
}