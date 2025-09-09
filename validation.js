// Username validation
function UnameValidation() {
    var fname = regform.fname.value;
    var splchar = "!@#$%^&*()+=-[]\\\';,./{}|\":<>?~";
    if (fname.length < 6) {
        alert("first name must have atleast 6 characters");
    }
    if (fname != "" && fname.length >= 6) {
        for (var i = 0; i < fname.length; i++) {
            if (splchar.indexOf(fname.charAt(i)) != -1) {
                alert("Userid should not have any special characters");
            }
        }
    }
}

// Password validation
function pwdvalidation() {
    var pw = regform.pwd.value;
    var cpw = regform.cpwd.value;
    if (pw.length < 6) {
        alert("PASSWORD MUST CONTAIN 6 CHARACTERS");
    }
    if (pw != cpw) {
        alert("PASSWORD DOES NOT  MATCH");
    } else if (pw.length >= 6) {
        alert("PASSWORD VALIDATION HAS BEEN SUCCESSFUL");
    }
}

// Email validation
function emailvalidation() {
    var emailid = regform.email.value;
    if (emailid.indexOf('@') == -1) {
        alert("invalid");
    } else if ((emailid.indexOf('@') == 0) || (emailid.indexOf('.') == 0) || (emailid.indexOf('@') > emailid.indexOf('.'))) {
        alert("Given email id is invalid");
    } else {
        alert("Given email id is valid");
    }
}

// Phone number validation
function phnovalidation() {
    var ph = regform.phno.value;
    if (ph.length == 10) {
        if (isNaN(ph)) {
            alert("It is not a valid Phone number");
        } else {
            alert("It is a valid Phone number");
        }
    } else {
        alert("Please enter a valid phone number");
    }
}