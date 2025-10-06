let firstname = document.querySelector("#First_Name")
let lastname = document.querySelector("#Last_Name")
let email = document.querySelector("#exampleInputEmail1")
let Password = document.querySelector("#exampleInputPassword1")

let Registerbtn = document.querySelector("#Register")


Registerbtn.addEventListener("click"  , function(e){
    e.preventDefault()

    if ( firstname.value ==="" || lastname.value ===""  || email.value ===""  || Password.value ==="" ){
            
            alert("Please fill in all fields");
        }else{
            localStorage.setItem("firstname" , firstname.value )
            localStorage.setItem("lastname" ,  lastname.value )
            localStorage.setItem("email" , email.value )
            localStorage.setItem("Password" , Password.value )

            alert("Account created successfully!");

            setTimeout(() => {
                window.location = "Login.html"
            });

         }


})