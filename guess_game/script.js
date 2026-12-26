var num=3
var a= Math.random()
var generated = (Math.floor(a*10)+1)
var score= document.getElementById("score")
var hint=document.getElementById("hint")
var entered;
var playagain=document.getElementById("playagain")

const img = document.createElement('img');
img.width = 150;

function check()
{
hint.textContent=""

var got= document.getElementById("guess") 
entered=Number(got.value)
if(generated==entered)
{
    score.textContent="YOU WON  score:"+num
    img.src='media/happywon.jpeg';
    img.alt='you won';
    score.appendChild(img);
    playagain.style.display = "block"; 
    return;
}
else
{
    num-=1
    if(num>0)
    {
    score.textContent="try again , you still got :"+num+" chances"
    img.src='media/sad1.jpeg';
    img.alt = 'Score icon';
    }
    else
    {
    score.textContent="YOU LOSE"
    img.src='media/lostdance.gif';
    img.alt='game over';
    playagain.style.display = "block";
    }
    score.appendChild(img);
}
}

function clue()
{
    if(generated<entered)
    {
        hint.textContent="try lesser"
    }
    else if(generated>entered)
    {
        hint.textContent="try greater"
    }
    else
    {
        hint.textContent="you got it "
    }
}

function resetgame()
{
    num=3
    generated = (Math.floor(Math.random()*10)+1)
    entered=undefined;
    score.textContent=""
    hint.textContent=""
    document.getElementById("guess").value=""
    playagain.style.display = "none";
    score.textContent="Best Of Luck"
    img.src='media/luckduck.jpeg';
    img.alt='you won';
    score.appendChild(img);
}