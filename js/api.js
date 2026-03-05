// AJAX - Asynchronous Javascript and XML.

// let httpcreate = new XMLHttpRequest();

// httpcreate.open("GET","userdata.txt");

// let displaycontent = document.getElementById("displaycontent");

// httpcreate.onload = function name(params) {
//     displaycontent.innerHTML = this.responseText;
// }

// httpcreate.send()

let firstcontent = document.getElementById("firstcontent");
let secondcontent = document.getElementById("secondcontent");
let thirdcontent = document.getElementById("thirdcontent");

let httpcreate = new XMLHttpRequest();
httpcreate.open("GET","separte.json");
httpcreate.onload = function loading(params) {
    const storing = this.responseText;
    const sideremove = JSON.parse(storing);
    firstcontent.innerHTML = sideremove.firstcontent;
    secondcontent.innerHTML = sideremove.secondcontent;
    thirdcontent.innerHTML = sideremove.thirdcontent; 
}
httpcreate.send()