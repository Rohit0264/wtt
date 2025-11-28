function selectEvent(eventName) {
    document.getElementById("eventName").value = eventName;
    window.location = "#register";
}

function submitForm(e) {
    e.preventDefault();

    const eventName = document.getElementById("eventName").value;
    const name = document.getElementById("name").value;

    document.getElementById("successMsg").innerText = 
        `Hello ${name}, your registration for "${eventName}" is successful!`;

    document.getElementById("regForm").reset();
}
