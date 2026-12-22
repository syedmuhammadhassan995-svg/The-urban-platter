
// Select the reservation form
const reservationForm = document.getElementById("reservationForm");

// Select the message area
const formMessage = document.getElementById("formMessage");

// Handle form submission
reservationForm.addEventListener("submit", function(event) {

    // Prevent page from refreshing
    event.preventDefault();

    // Get values entered by the user
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const date = document.getElementById("date").value;
    const guests = document.getElementById("guests").value;

    // Check whether fields are empty
    if (name === "" || email === "" || date === "" || guests === "") {

        formMessage.textContent = "Please fill in all the fields.";
        formMessage.style.color = "red";

    } else {

        // Display confirmation message
        formMessage.textContent =
            "Thank you, " + name +
            "! Your reservation request has been received for " +
            guests + " guest(s).";

        formMessage.style.color = "green";

        // Clear the form
        reservationForm.reset();
    }

});
