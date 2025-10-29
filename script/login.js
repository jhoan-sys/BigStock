// Retrieve saved data from localStorage (if any)
const savedData = JSON.parse(localStorage.getItem("bigStockAuth") || "{}");

function handleLogin() {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!username || !password) {
        alert("Por favor ingresa usuario y contraseña");
        return;
    }

    // Save to localStorage
    localStorage.setItem(
        "bigStockAuth",
        JSON.stringify({ username, password })
    );

    // Redirect to main page
    window.location.href = "../";
}

// On login button click, store credentials and redirect to main page
document.getElementById("btn-login").addEventListener("click", handleLogin);
