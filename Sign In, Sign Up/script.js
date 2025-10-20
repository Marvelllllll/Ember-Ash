const signUpButton = document.getElementById("signUp");
const signInButton = document.getElementById("signIn");
const container = document.getElementById("container");

signUpButton.addEventListener('click', () => {
    container.classList.add("right-panel-active");
});
 signInButton.addEventListener('click', () => {
    container.classList.remove('right-panel-active');
 });

const toggles =  document.querySelectorAll('.toggle-password');

toggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
        const targetId = toggle.getAttribute('data-target');
        const input = document.getElementById(targetId);
        if (input.type === "password") {
            input.type = "text";
        } else {
            input.type = "password";
            
        }
    })
})

let storedUser = {};

document.getElementById('signUpForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('signupname').value.trim();
    const email = document.getElementById('signupemail').value.trim();
    const pass = document.getElementById('signupPassword').value;
    const confirm = document.getElementById('signupConfirm').value;
    const msg = document.getElementById('signupMessage');

    if (!name || !email || !pass || !confirm) {
        msg.textContent = 'Please fill in all fields.';
        return;
    }

    if (pass !== confirm) {
        msg.textContent = 'Passwords do not match.';
        return;
    } 

    storedUser = { name, email, pass };
    msg.textContent = '';
    msg.classList.add('success');
    msg.textContent = 'Sign up successful!';
    setTimeout(() => signInButton.click(), 1000);
});

document.getElementById('signInForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const email = document.getElementById('signinemail').value.trim();
    const pass = document.getElementById('signinPassword').value;
    const msg = document.getElementById('signInMessage');

    if (email === storedUser.email && pass === storedUser.pass) {
        msg.classList.add('success');
        msg.textContent = 'Login Successful!';

      alert(`Welcome ` + email);
    } else {
        msg.classList.remove('success');
        msg.textContent = 'Invalid Credentials'
    }        

});