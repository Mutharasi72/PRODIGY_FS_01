// Register

function register(){

    let username =
    document.getElementById("regUser").value;

    let email =
    document.getElementById("regEmail").value;

    let password =
    document.getElementById("regPass").value;

    if(username==="" || email==="" || password===""){
        alert("Please fill all fields");
        return;
    }

    let user={
        username:username,
        email:email,
        password:password
    };

    localStorage.setItem(
        "user",
        JSON.stringify(user)
    );

    alert("Registration Successful");

    window.location.href="index.html";
}


// Login

function login(){

    let username =
    document.getElementById("loginUser").value;

    let password =
    document.getElementById("loginPass").value;

    let user =
    JSON.parse(localStorage.getItem("user"));

    if(!user){
        alert("No account found");
        return;
    }

    if(
        username===user.username &&
        password===user.password
    ){

        localStorage.setItem(
            "loggedIn",
            "true"
        );

        window.location.href=
        "dashboard.html";
    }
    else{
        alert("Invalid Credentials");
    }
}


// Dashboard

if(window.location.pathname.includes("dashboard.html")){

    if(
        localStorage.getItem("loggedIn")
        !== "true"
    ){
        window.location.href="index.html";
    }

    let user =
    JSON.parse(localStorage.getItem("user"));

    if(user){
        document.getElementById("welcome")
        .innerText =
        "Hello, " + user.username;
    }
}


// Logout

function logout(){

    localStorage.removeItem("loggedIn");

    window.location.href="index.html";
}