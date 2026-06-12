const characters =
"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-={}[]<>?/";

const slider = document.getElementById("lengthSlider");
const lengthValue = document.getElementById("lengthValue");
const strengthText = document.getElementById("strengthText");

slider.oninput = function(){

    lengthValue.textContent = slider.value;

    updateStrength(slider.value);

}

function generatePassword(length){

    let password = "";

    for(let i=0;i<length;i++){

        let randomIndex =
        Math.floor(Math.random()*characters.length);

        password += characters[randomIndex];

    }

    return password;

}

function generatePasswords(){

    let len = Number(slider.value);

    let first = generatePassword(len);

    let second = generatePassword(len);

    document.getElementById("pass1").textContent = first;

    document.getElementById("pass2").textContent = second;

}

function copyPassword(id){

    let text = document.getElementById(id).textContent;

    navigator.clipboard.writeText(text);

    alert("Copied:\n"+text);

}

function updateStrength(length){

    if(length<10){

        strengthText.textContent="Weak";

        strengthText.style.color="red";

    }

    else if(length<16){

        strengthText.textContent="Medium";

        strengthText.style.color="orange";

    }

    else if(length<24){

        strengthText.textContent="Strong";

        strengthText.style.color="#3ddc84";

    }

    else{

        strengthText.textContent="Very Strong";

        strengthText.style.color="cyan";

    }

}

updateStrength(slider.value);

generatePasswords();