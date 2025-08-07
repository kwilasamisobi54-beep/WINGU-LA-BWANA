document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault(); // Zuia ku-reload

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    // Orodha ya passwords na pages zinazohusiana nazo
    const passwordRoutes = {
        "excom2025": "excom.html",
        "casfeta123": "login.html",
        "taarifa456": "taarifa.html"
        // ongeza zingine hapa...
    };

    // Angalia kama password iko kwenye orodha
    if (password in passwordRoutes) {
        window.location.href = passwordRoutes[password]; // Nenda kwenye page husika
    } else {
        alert("Invalid password! Please try again.");
    }
});
