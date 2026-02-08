function register(){

let user = document.getElementById("user").value
let pass = document.getElementById("pass").value
let repass = document.getElementById("repass").value

if(pass !== repass){
alert("Mật khẩu không khớp")
return
}

localStorage.setItem("user",user)
localStorage.setItem("pass",pass)

alert("Đăng ký thành công")

window.location.href="login.html"
}


function login(){

let user = document.getElementById("loginUser").value
let pass = document.getElementById("loginPass").value

if(
user === localStorage.getItem("user") &&
pass === localStorage.getItem("pass")
){
window.location.href="menu.html"
}
else{
alert("Sai tài khoản hoặc mật khẩu")
}
}
