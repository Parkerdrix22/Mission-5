// Run this code after the page finishes loading
$(function () {

    // When the calculate button is clicked
    $("#calculateBtn").on("click", function () {

        // Clear previous error messages and total
        $("#hoursError").text("");
        $("#total").val("");

        // Get the values from the input fields
        const hours = parseFloat($("#hours").val());
        const rate = parseFloat($("#rate").val());

        // Validate that the user entered a positive number
        if (isNaN(hours) || hours <= 0) {
            $("#hoursError").text("Enter a positive number of hours.");
            return;
        }

        // Calculate total tutoring cost
        const total = hours * rate;

        // Display the formatted total
        $("#total").val("$" + total.toFixed(2));
    });
});

