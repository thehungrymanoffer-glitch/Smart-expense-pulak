function checkPassword(){

let savedPassword =
localStorage.getItem("password");

// প্রথমবার password না থাকলে
if(!savedPassword){

let newPassword =
prompt("Create 4 Digit Password");

if(newPassword && newPassword.length == 4){

localStorage.setItem(
"password",
newPassword
);

alert("Password Created Successfully");

window.location.href="home.html";

}
else{

alert("Password must be 4 digit");

}

return;

}

// Password থাকলে login check
let enteredPassword =
document.getElementById("loginPassword").value;

if(enteredPassword == savedPassword){

localStorage.setItem(
"login",
"true"
);

window.location.href="home.html";

}
else{

document.getElementById("loginMessage").innerHTML =
"❌ Wrong Password";

}

}

function showUser(){

let name =
localStorage.getItem("userName") || "User";

let box =
document.getElementById("welcomeUser");

if(box){

box.innerHTML =
"Welcome, " + name;

}

}

showUser();