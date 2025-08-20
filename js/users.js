async function show() {
    try{

    
   const res = await fetch('https://jsonplaceholder.typicode.com/users')
   if(!res.ok){
    throw new Error(`خطا در بارگزاری کاربران ${res.status}`)
   }
       const data = await res.json()
        
            const tbody = document.getElementById("tbody");
            tbody.innerHTML = "";
            document.getElementById("table").style.opacity = "1";
            data.forEach((user) => {
                tbody.innerHTML += `<tr id="user-${user.id}">
                <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.phone}</td>
            <td>${user.email}</td>
            <td>${user.address.city},${user.address.street}</td>
            <td><button id="delete" onclick="deleteuser(${user.id})">حذف</button>
            <button onclick="edituser(${user.id},'${user.name}','${user.email}')" id="edit">ویرایش</button>
            </td>
            </tr>`
            })
        
    }catch(error){
        alert(`خطا : ${error.message}`)
    }
}

async function submituser() {
    try{
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
   const data =await fetch('https://jsonplaceholder.typicode.com/users', {
            method: 'POST',
            body: JSON.stringify({
                name: name,
                email: email
            }),
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            },
        })
        if(!data.ok){
            throw new Error(`خطا در ثبت کاربر ${data.status}`)
        }
        const user = await data.json()
        const tbody = document.getElementById("tbody")
        
            alert("کاربر با موفقیت ذخیره شد")
            tbody.innerHTML += `<tr>
            <td> </td>
            <td>${user.name}</td>
            <td> </td>
            <td>${user.email}</td>
            <td> </td>
            <td><button id="delete">حذف</button></td>
            </tr>`
    }
        
        catch(error){
            alert("خطا :"+error.message)
        }
}

async function deleteuser(id) {
    try{

    
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
        method: 'DELETE',
    })
    if(!res.ok){
        throw new Error(`عملیات ناموفق بود ${res.status}`)
    }
    
        alert(`کاربر باشناسه ${id} حذف شد`)
        show();
    }
    catch(error){
        alert("خطا:"+error.message)
    }
}
async function edituser(id,oldname,oldemail) {
    try{
const newname = prompt("نام جدید را وارد کنید :" , oldname);
const newemail = prompt("ایمیل جدید را وارد کنید" , oldemail)

if(!newname || !newemail){
    alert("ورودی نامعتبر است")
}
    
const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
  method: 'PATCH',
  body: JSON.stringify({
   name:newname,email:newemail}),
 headers: {
    'Content-type': 'application/json; charset=UTF-8',
  }})
  if(!res.ok){
    throw new Error(`ویرایش انجام نشد ${res.status}`)
  }
  const data =await res.json()
 
    alert("ویرایش با موفقیت انجام شد")

    const row = document.getElementById(`user-${id}`)
    row.children[1].textContent = data.name;
    row.children[3].textContent = data.email;
  }
  catch(error){
    alert("خطا"+error.message)
  }
}