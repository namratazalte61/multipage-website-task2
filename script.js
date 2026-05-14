document.getElementById("contactForm").addEventListener("submit", function(e){

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;

  let error = document.getElementById("error");

  if(name === "" || email === "" || message === ""){

    e.preventDefault();

    error.innerText = "Please fill all fields!";

  }
  else{

    alert("Form Submitted Successfully!");

  }

});