
        const container = document.querySelector(".container");
        const pwshowhide = document.querySelectorAll(".showHidepw");
        const pwfields = document.querySelectorAll(".password");
        const signup = document.querySelector(".signup-link");
        const login = document.querySelector(".login-link");

        // show/hide password
        pwshowhide.forEach(eyeicon => {
            eyeicon.addEventListener("click", () => {
                pwfields.forEach(pwfield => {
                    if (pwfield.type === "password") {
                        pwfield.type = "text";
                        pwshowhide.forEach(icon => {
                            icon.classList.replace("fa-eye-slash", "fa-eye");
                        })
                    } else {
                        pwfield.type = "password";
                        pwshowhide.forEach(icon => {
                            icon.classList.replace("fa-eye", "fa-eye-slash");
                        })
                    }
                })
            })
        })

        // switch forms
        signup.addEventListener("click", () => {
            container.classList.add("active");
        })
        login.addEventListener("click", () => {
            container.classList.remove("active");
        })
   