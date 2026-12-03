
// Function to display welcome message

function showMessage() {

    // Get the user's name
    let name = document.getElementById("username").value;

    // Check whether input is empty
    if (name === "") {
        alert("Please enter your name!");
    } else {
        // Display welcome message
        document.getElementById("message").innerHTML =
            "Hello " + name + "! Welcome to my website.";
    }
}
