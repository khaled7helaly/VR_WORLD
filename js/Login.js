let email = document.querySelector("#exampleInputEmail1")
let Password = document.querySelector("#exampleInputPassword1")

let Loginbtn = document.querySelector("#Login")

let getemail = localStorage.getItem("email")
let getPassword = localStorage.getItem("Password")


  Loginbtn.addEventListener("click" , function(e) {
    e.preventDefault()

    if( email.value ===""  || Password.value ===""  ){
        alert("Please fill in all fields")
    }else{
        if( getemail && getemail.trim() === email.value.trim()  &&  getPassword  && getPassword.trim() === Password.value ){

            setTimeout(() => {
                window.location = "index.html"
            });
        }else{
            alert("Invalid email or password. Please try again")
        }
    }

  })