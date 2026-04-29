enum Colors {
    Red = "Red",
    Green = "Green",
    Blue = "Blue"
}

let UserName: string;
let UserAge: number;

function greetUser(name: string, age: number, hobby: string, experience: number): string {

    let experienceMessage = "";

    if (experience > 5) {
        experienceMessage = "Вы очень опытный пользователь!";
    } else if (experience >= 3) {
        experienceMessage = "Вы имеете некоторый опыт.";
    } else {
        experienceMessage = "Вы новичок в этом деле.";
    }

    return `Привет, ${name}! Вам ${age} лет. Ваше хобби - ${hobby}, и у вас ${experience} лет опыта. ${experienceMessage}`;
}

document.getElementById("submit")?.addEventListener("click", () => {

    UserName = (document.getElementById("name") as HTMLInputElement).value;
    UserAge = parseInt((document.getElementById("age") as HTMLInputElement).value);

    const UserHobby = (document.getElementById("hobby") as HTMLInputElement).value;
    const UserExperience = parseInt((document.getElementById("experience") as HTMLInputElement).value);

       const selectedColor = (document.getElementById("backgroundColor") as HTMLSelectElement).value;

    const result = greetUser(UserName, UserAge, UserHobby, UserExperience);

    const outputdiv = document.getElementById("result")!;

    outputdiv.innerHTML = `<p style="color: ${selectedColor}">${result}</p>`;

    outputdiv.innerHTML += "<ul>";
    for (let color in Colors) {
        const value = Colors[color as keyof typeof Colors];
        outputdiv.innerHTML += `<li style="color: ${value.toLowerCase()}">${value}</li>`;
    }
    outputdiv.innerHTML += "</ul>";

 outputdiv.innerHTML = `<p style="color: black">${result}</p>`;
    document.body.style.backgroundColor = selectedColor;
});