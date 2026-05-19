let form = document.querySelector("form");
let inputs = document.querySelectorAll("input");

let name = inputs[0]
let password = inputs[1]
let submit = inputs[2]


submit.addEventListener('click', (e) => {
    let data = {
        name: name.value,
        password: password.value,
    }
    e.preventDefault();
    localStorage.setItem(name.value, JSON.stringify(data))
    console.log(name.value, password.value)
    console.log(JSON.parse(localStorage.getItem(name.value)));
})












// const formData = new FormData(form);
//
// for (const formDatum of formData) {
//     console.log(formDatum);
// }