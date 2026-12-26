var box1= document.getElementById("num1")
var box2= document.getElementById("num2")
var result1= document.getElementById("result1")
var result2= document.getElementById("result2")
var result3= document.getElementById("result3")
function add()
{
    var box1value=Number(box1.value)
    var box2value=Number(box2.value)
    var num = box1value + box2value
   result1.textContent= num  
}
function sub()
{
    var box1value=Number(box1.value)
    var box2value=Number(box2.value)
    var num = box1value - box2value
    result2.textContent= num  
}
function mul()
{
    var box1value=Number(box1.value)
    var box2value=Number(box2.value)
    var num = box1value * box2value
    result3.textContent= num
}