let formtag = document.getElementById("formtag");
let emailid = document.getElementById("emailid");
let myname = document.getElementById("myname");
let displaydiv = document.getElementById("displaydiv");

formtag.addEventListener("submit",function crudfunction(e) {
    e.preventDefault();
    // alert(emailid.value); 
    const emaildata = emailid.value; 
    const mynamedata = myname.value;
    
    const newdivcreate = document.createElement("div");
    displaydiv.appendChild(newdivcreate);

    const inputtagcreate = document.createElement("input");
    inputtagcreate.value = emaildata;
    inputtagcreate.setAttribute("readonly","readonly");
    newdivcreate.appendChild(inputtagcreate);


    const mynameinputtagcreate = document.createElement("input");
    mynameinputtagcreate.value = mynamedata;
    mynameinputtagcreate.setAttribute("readonly","readonly");
    newdivcreate.appendChild(mynameinputtagcreate);


    const editbuttoncreate = document.createElement("button");
    editbuttoncreate.innerHTML = "Edit";
    editbuttoncreate.classList.add('editbutton');
    newdivcreate.appendChild(editbuttoncreate);

    editbuttoncreate.addEventListener("click",function editfunction() {
        inputtagcreate.removeAttribute("readonly","readonly");
        mynameinputtagcreate.removeAttribute("readonly","readonly");
    })


    const savebuttoncreate = document.createElement("button");
    savebuttoncreate.innerHTML = "Save";
    savebuttoncreate.classList.add("editbutton")
    newdivcreate.appendChild(savebuttoncreate);

    savebuttoncreate.addEventListener("click",function savefunction() {
        inputtagcreate.setAttribute("readonly","readonly");
        mynameinputtagcreate.setAttribute("readonly","readonly");
    })


    const deletebuttoncreate = document.createElement("button");
    deletebuttoncreate.innerHTML = "Delete"
    newdivcreate.appendChild(deletebuttoncreate);

    deletebuttoncreate.addEventListener("click",function deletefunction() {
        newdivcreate.style.display = "none";
    })
    
})

