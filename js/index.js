console.log('hello');
var signupName = document.getElementById('signupName');
var signupEmail = document.getElementById('signupEmail');
var signupPassword = document.getElementById('signupPassword');
var signinEmail = document.getElementById('signinEmail');
var signinPassword = document.getElementById('signinPassword');
var signUpArray = localStorage.getItem('users') ? JSON.parse(localStorage.getItem('users')) : [];
function isEmpty() {
    if (!signupName || !signupEmail || !signupPassword) return true;
    return signupName.value !== "" && signupEmail.value !== "" && signupPassword.value !== "";
}
function isValidEmail(email) {
    var regex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    return regex.test(email);
}
function isEmailExist(email) {
    return signUpArray.some(user => user.email.toLowerCase() === email.toLowerCase());
}
function signUp() {
    if (!isEmpty()) {
        document.getElementById('exist').innerHTML = '<span class="text-danger p-5">Enter Vaild Inputs,please</span>';
        return;
    }
    if (!isValidEmail(signupEmail.value)) {
        document.getElementById('exist').innerHTML = '<span class="text-danger">Invalid email format</span>';
        return;
    }
    if (isEmailExist(signupEmail.value)) {
        document.getElementById('exist').innerHTML = '<span class="text-danger">Email already exists</span>';
        return;
    }
    var signUp = {
        name: signupName.value,
        email: signupEmail.value,
        password: signupPassword.value
    };
    signUpArray.push(signUp);
    localStorage.setItem('users', JSON.stringify(signUpArray));
    localStorage.setItem('currentUser', signupName.value);
    document.getElementById('exist').innerHTML = '<span class="text-success">SignUp successful!</span>';
    setTimeout(() => { window.location.replace('home.html'); }, 1000);
}
function login() {
    if (!signinEmail.value || !signinPassword.value) {
        document.getElementById('incorrect').innerHTML = '<span class="text-danger">Email And Password are required</span>';
        return;
    }
    var user = signUpArray.find(u => u.email.toLowerCase() === signinEmail.value.toLowerCase() && u.password === signinPassword.value);
    if (user) {
        localStorage.setItem('currentUser', user.name);
        window.location.replace('home.html');
    } else {
        document.getElementById('incorrect').innerHTML = '<span class="text-danger">Incorrect email or password</span>';
    }
}
function logout() {
    localStorage.removeItem('currentUser');
    window.location.replace('index.html');
}
