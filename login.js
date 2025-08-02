const loginNow = document.getElementById("loginNow");
const loginError = document.getElementById("loginError");

loginNow.addEventListener("click", function(){

    const loginEmail = document.getElementById("loginEmail").value;
    const loginPassword = document.getElementById("loginPassword").value;

    const createAccEmail = localStorage.getItem("username");
    const createAccPassword = localStorage.getItem("password");
    

    if(loginEmail === "" || loginPassword === ""){
        loginError.textContent = "pls enter a complete data";
        return;
    }

    if (loginEmail !== createAccEmail){
        loginError.textContent = "email is not match!";
        return;
    }
    else if (loginPassword !== createAccPassword){
        loginError.textContent = "password is not match";
        return;
    }
    else {
        setTimeout(() => {
            loginError.textContent = "";
            console.log(loginEmail);
            console.log(loginPassword)
            window.location.href = "../log-in-project/dashboards/dashboard.html"
        }, 2000);
    }
})