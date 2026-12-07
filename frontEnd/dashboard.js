
const token = localStorage.getItem("token");

const message = document.getElementById("message");
const logoutBtn = document.getElementById("logoutBtn");

// If token does not exist, return to login page
if (!token) {

    window.location.href = "index.html";

}
else {

    getProfile();

}


// Fetch protected profile
async function getProfile() {

    try {

        const response = await fetch("http://localhost:3000/api/auth/profile", {

            method: "GET",

            headers: {
                "Authorization": `Bearer ${token}`
            }

        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Authentication failed");
        }

        const user = data.user || data;

        document.getElementById("username").textContent = user.username;
        document.getElementById("email").textContent = user.email;

        document.getElementById("welcome").textContent =
            `Welcome, ${user.username}!`;

    }
    catch (error) {

        message.textContent = error.message;
        message.style.color = "red";

        localStorage.removeItem("token");

        setTimeout(() => {
            window.location.href = "index.html";
        }, 1500);

    }

}


// Logout functionality
logoutBtn.addEventListener("click", () => {

    localStorage.removeItem("token");

    window.location.href = "index.html";

});
