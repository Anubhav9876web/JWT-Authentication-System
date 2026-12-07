const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit",async (e)=>{
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const confirmPassword =document.getElementById("confirmPassword").value;

    const message = document.getElementById("message");
    const registerBtn = document.getElementById("registerBtn");

    if(password !== confirmPassword){
        message.textContent = "password do not match";
        message.style.color = "red";
        return;
    }
    try{
        registerBtn.disabled = true;
        message.textContent = "registering..."

        const response = await fetch("http://localhost:3000/api/auth/register",{
            method: "POST",

            headers:{
                "Content-Type": "application/json"
            },

            body:JSON.stringify({
                username,
                email,
                password
            })

        });

        const data = await response.json();

        if(!response.ok){
            throw new Error(data.message || "Registration failed");
        }

        message.textContent = "Registration successful ! Redirecting to login ...";
        message.style.color = "green";

        setTimeout(()=>{
            window.location.href = "index.html";
        },1500);

    }
    catch(error){
        message.textContent = error.message;
        message.style.color = "red";
    }
    finally{
        registerBtn.disabled = false;
    }
});