const form = document.getElementById("bookingForm");

form.addEventListener("submit", async function (e) {

    e.preventDefault();

    const data = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        message: document.getElementById("message").value
    };

    try {

        const response = await fetch("http://localhost:5678/webhook-test/408d8244-71f9-49f2-8665-efa4f5a0ec83", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        alert("Appointment Request Sent!");

        console.log(result);

    } catch (error) {

        console.error(error);

        alert("Something went wrong!");

    }

});