function login()
{
    let id = document.getElementById("sId").value;
    let pass = document.getElementById("sPass").value;
    if(id === "128003315" && pass === "abcd")
    {
        window.location.href = "dashboard.html";
    }
    else
    {
        alert("Invalid Credentials");
    }
}