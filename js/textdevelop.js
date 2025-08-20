function analiztext() {
const input = document.getElementById("textinput").value;
    const results = document.getElementById("results");

if(input == ""){
    alert("please enter your text")
    return
}
let message = ""
message += `<p> text length : ${input.length}</p>`;
message += `<p> upper case :${input.toUpperCase()} </p>`;
message += `<p> is it includes "js" ? ${input.includes("js") ? "yes" : "no"} </p>`;
message += `<p> first position of "a" : ${input.indexOf("a")} </p>`;
message += `<p> reverse of text : ${input.split("").reverse().join("")} </p>`; 
message += `<p> text with "-" between : ${input.split("").join("-")} </p>`;



if(input.trim().length > 20){
    message += `<p style= 'color: red;'> your text is long </p>`
}

message += `<p> ${input.startsWith("hello") || input.startsWith("سلام") ? "start with hello" : "start is different"} </p>`


results.innerHTML = message;

}