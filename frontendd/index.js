//alert("hello");
var users =[
{
    "name": "Jagan",
    "gender": "male",
    "image": "john.png"
},
{
    "name": "Harshitha ",
    "gender": "Others",
    "image": "jane.png"
}
];
var curId=0;
function toggleUser(){
    curId = 1 - curId;
    var userImage=document.getElementById("user-Image");
    var userName=document.getElementById("user-Name");
    var userGender=document.getElementById("user-Gender");

    userImage.src=users[curId].image;
    userName.innerHTML=users[curId].name;
    userGender.innerHTML=users[curId].gender;
}

function randomUser(){
    fetch("https://randomuser.me/api/")
    .then(function(response){
        return response.json();
    })
    .then(function(data){
    
        var userImage=document.getElementById("user-Image");
        var userName=document.getElementById("user-Name");
        var userGender=document.getElementById("user-Gender");
        userImage.src=data.results[0].picture.large;
        userName.innerHTML=data.results[0].name.first + " " + data.results[0].name.last;
        userGender.innerHTML=data.results[0].gender;
    })
    .catch(function(error){
        console.log("Error occurred:", error);
    })
}