
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    const message = document.getElementById("message");
    const loginBtn = document.getElementById("loginBtn");

    try {

        loginBtn.disabled = true;
        message.textContent = "Logging in...";

        const response = await fetch("http://localhost:3000/api/auth/login", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                email,
                password
            })

        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Login failed");
        }

        if (!data.token) {
            throw new Error("Server did not return an authentication token");
        }

        // Store JWT token
        localStorage.setItem("token", data.token);

        message.textContent = "Login successful!";
        message.style.color = "green";

        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 1000);

    }
    catch (error) {

        message.textContent = error.message;
        message.style.color = "red";

    }
    finally {

        loginBtn.disabled = false;

    }

});
