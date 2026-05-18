





function sendemail(e){
    e.preventDefault(); 

    const FormsData = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        message: document.getElementById("message").value
    };

    emailjs.send("service_0ltjkl4", "template_y8gn1rq", FormsData)
    .then(function(response){
        alert("Email sent successfully!");
        console.log(response);
        document.getElementById("contact-form").reset();
    }, function(error){


        alert("Failed to send email");
        console.log(error);
    });
}

document.getElementById("contact-form")
.addEventListener("submit", sendemail);




