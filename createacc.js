const email = document.getElementById("email");
const password = document.getElementById("password");
const createAccount = document.getElementById("createAccount");
const passwordError = document.getElementById("passwordError")
const emailError = document.getElementById("emailError");

passwordError.classList.add("passwordError");
password.addEventListener("input", function(){
    if(password.value === ""){
        passwordError.textContent = "";
    }
    else if(password.value.length < 5){
        passwordError.textContent = "weak password";
        passwordError.style.color = "red";
    }
    else {
        passwordError.textContent = "good";
        passwordError.style.color = "green"
    }   
});

email.addEventListener("input", function(){
    if(email.value !== ""){
        emailError.textContent = "";
    }   
})
createAccount.addEventListener("click", function(){
    let isValid = true;

    if(email.value === ""){
        emailError.textContent = "pls fill this";
        isValid = false;
    }
    else if(!email.value.includes("@gmail")){
        emailError.textContent = "email should have @gmail";
        isValid = false;
    }
    else{
        emailError.textContent = "";
    }

    if(password.value === ""){
        passwordError.textContent = "pls fill this";    
        isValid = false;
    }
    else if(password.value.length < 5){
        passwordError.textContent = "weak password";
        passwordError.style.color = "red";
        isValid = false;
    }
    else {
        passwordError.textContent = "good";
        passwordError.style.color = "green"
    }
    if(isValid){
        localStorage.setItem('username', email.value);
        localStorage.setItem('password', password.value);

        window.location.href = "login.html"
    }
})