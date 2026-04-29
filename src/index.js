"use strict";
var Colors;
(function (Colors) {
    Colors["Red"] = "Red";
    Colors["Green"] = "Green";
    Colors["Blue"] = "Blue";
})(Colors || (Colors = {}));
let UserName;
let UserAge;
function greetUser(name, age, hobby, experience) {
    let experienceMessage = "";
    if (experience > 5) {
        experienceMessage = "Вы очень опытный пользователь!";
    }
    else if (experience >= 3) {
        experienceMessage = "Вы имеете некоторый опыт.";
    }
    else {
        experienceMessage = "Вы новичок в этом деле.";
    }
    return `Привет, ${name}! Вам ${age} лет. Ваше хобби - ${hobby}, и у вас ${experience} лет опыта. ${experienceMessage}`;
}
document.getElementById("submit")?.addEventListener("click", () => {
    UserName = document.getElementById("name").value;
    UserAge = parseInt(document.getElementById("age").value);
    const UserHobby = document.getElementById("hobby").value;
    const UserExperience = parseInt(document.getElementById("experience").value);
    const selectedColor = document.getElementById("backgroundColor").value;
    const result = greetUser(UserName, UserAge, UserHobby, UserExperience);
    const outputdiv = document.getElementById("result");
    outputdiv.innerHTML = `<p style="color: ${selectedColor}">${result}</p>`;
    outputdiv.innerHTML += "<ul>";
    for (let color in Colors) {
        const value = Colors[color];
        outputdiv.innerHTML += `<li style="color: ${value.toLowerCase()}">${value}</li>`;
    }
    outputdiv.innerHTML += "</ul>";
    outputdiv.innerHTML = `<p style="color: black">${result}</p>`;
    document.body.style.backgroundColor = selectedColor;
});
