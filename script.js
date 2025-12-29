function showTip() {
    document.getElementById("tip").innerHTML =
    "Always apply sunscreen daily!";
}
function getAdvice() {
    fetch("https://api.adviceslip.com/advice")
    .then(response => response.json())
    .then(data => {
        document.getElementById("advice").innerHTML = data.slip.advice;
    });
}
function validateForm() {
    if (document.getElementById("name").value === "" ||
        document.getElementById("email").value === "" ||
        document.getElementById("skin").value === "") {
        alert("All fields are required");
        return false;
    }
    alert("Form Submitted Successfully");
    return true;
}
