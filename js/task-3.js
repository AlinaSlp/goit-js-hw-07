const input = document.querySelector("#name-input");
const output = document.querySelector("#name-output");

input.addEventListener("input", event => {
    input.textContent = input.value.trim();
    output.textContent = event.currentTarget.value;
    
    if (input.textContent === '') {
        output.textContent = "Anonymous";
    } 

});

