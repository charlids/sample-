
function explore() {
    document.getElementById("about")
        .scrollIntoView({ behavior: "smooth" });
}

function greet() {
    document.getElementById("message").innerHTML =
        "Thank you for visiting my website!";
}
