function validateForm() {
    let password = document.getElementById("password").value;

    let regex =
        /^(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{8,}$/;

    if (!regex.test(password)) {
        alert(
            "Password must contain:\n- Minimum 8 characters\n- One number\n- One special character"
        );
        return false;
    }

    return true;
}