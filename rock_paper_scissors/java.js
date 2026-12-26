var set = ["rock","paper","scissors"];
var u_score =0;
var c_score =0;

const img = document.createElement('img');
img.width=420;
img.height=420;
const fun = document.getElementById('fun');
const startImg = fun.querySelector('img');

function play(user)
{
    if (startImg)
    {
        startImg.remove();
    }

    var random = Math.floor(Math.random() * 3);
    var computer = set[random];

    if (user == computer)
    {
        console.log("Draw");
    }

    else if (
        (user == "rock" && computer == "scissors") ||
        (user == "paper" && computer == "rock") ||
        (user == "scissors" && computer == "paper")
    )
    {
        console.log("User wins");
        u_score++;
        img.src='media/youwon.jpeg';
        img.alt='you won';
        fun.appendChild(img);
    }

    else
    {
        console.log("Computer wins");
        c_score++;
        img.src='media/youlost.jpeg';
        img.alt='system won';
        fun.appendChild(img);
    }

    document.getElementById("user").textContent = u_score;
    document.getElementById("system").textContent = c_score;
    document.getElementById("vs").textContent = user+"  VS  "+computer;
}
