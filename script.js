let buttonEl = document.getElementById('btn');
let imageEl = document.getElementById('image');
let nameEl = document.getElementById('username');
let emailEl = document.getElementById('email');
let countryEl = document.getElementById('country');
let ageEl = document.getElementById('age');
let phoneEl = document.getElementById('phone');
let loaderEl = document.getElementById('loader');
let userInfoEl = document.getElementById('userInfo');
let errorEl = document.getElementById('errorMsg')

async function getUser() {
    console.log("Button clicked!");
    userInfoEl.style.display = 'none';
    loaderEl.style.display = 'block';
    buttonEl.textContent = 'generating...';
    buttonEl.disabled = true;
    errorEl.style.display = 'none';

    try {
        const response = await fetch("https://randomuser.me/api/");
        const data = await response.json();
        if (!response.ok) {
        throw new Error("Failed to fetch user");
    }
        console.log(data);
        const user = data.results[0];
        nameEl.textContent = 'Name: ' + user.name.first + ' ' + user.name.last;
        emailEl.textContent = 'Email: ' + user.email;
        countryEl.textContent = 'Country: ' + user.location.country;
        ageEl.textContent = 'Age: ' + user.dob.age;
        phoneEl.textContent = 'Phone: ' + user.phone;
        imageEl.src = user.picture.large;
        loaderEl.style.display = 'none';
        userInfoEl.style.display = 'block';
        buttonEl.textContent = 'Generate User'
        buttonEl.disabled = false;
    } catch (error) {
        console.error('Error fetching user:', error);
        loaderEl.style.display = 'none';
        userInfoEl.style.display = 'none';
        errorEl.textContent = 'Error fetching user: ' + error.message;
        errorEl.style.display = 'block';
        buttonEl.disabled = false;
    }
}
buttonEl.addEventListener('click', getUser);
