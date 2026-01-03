


function signUpForm(){
    let formVal=document.getElementById('formVal');
    let fullName=document.getElementById('fullname').value;
    let email=document.getElementById('email').value;
let password=document.getElementById('password').value.trim();
let confPassword=document.getElementById('confirmPassword').value.trim();
let checkbox=document.getElementById('checkbox').checked;
let signUp=document.getElementById('signUp');
let terms=document.getElementById('terms');

let emailRegex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/
let passwordRegex=/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/




if(fullName===""){
    alert('Type the full name.')
    return;
}

if(email===""){
    alert('Type the email')
    return;
}
if(!emailRegex.test(email)){
    alert('Type a valid email ID')
    return;
}

if(password===""){
    alert('Type the password')
    return;
}
if(!passwordRegex.test(password)){
    alert('Password must be atleast 6 characters and there should be atleast one letter and a  number.')
    return;
}
if(password !==confPassword){
    alert('Passwords do not match')
    return;
}

if(!checkbox){
    alert('please agree to the terms and conditions')
    return;
}
alert('Your sign up is successfull. ')


}


