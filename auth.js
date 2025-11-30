import supabase from "./config.js";
   const fullName = document.querySelector('#name')
    const email = document.querySelector('#email')
    const password = document.querySelector('#password');
    const confirmPassword = document.querySelector('#cpasssword')

// Signup Code
document.querySelector("form").addEventListener("submit", async function (e) {
    e.preventDefault();

  console.log(fullName,email);
  

    // if (password.value !== confirmPassword.value) {
    //     alert("Passwords do not match!");
    //     return;
    // }

    // Create User in Supabase
    const { data, error } = await supabase.auth.signUp({
        email: email.value,
        password: password.value,
        options: {
            data: { full_name: fullName.value }
        }
    });

    if (error) {
        alert("Error: " + error.message);
        return;
    }

    alert("Account Created! Check your email to verify.");
});