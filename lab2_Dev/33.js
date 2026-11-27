function square()
{
    let x = 5;
    let s = gets(x);
    var ee = document.getElementById("btn");
    ee.innerText = s;
    return s;
    document.writeln(s);
}
function gets(y) {
    return y * y;
}
//square(); // بدون اي زر حق التربيع 
document.write("<hr><hr>");
function showMenu() 
{
    let menu = document.getElementById("sweetsContainer");
    menu.style.display = "block";
    menu.style.background= "red";
}
function hideMenu() 
{
    let menu = document.getElementById("sweetsContainer");
    menu.style.display = "none";
}
function showDate() 
{
    date = document.getElementById("btn2");
    let currentDate = new Date();
    date.innerText = currentDate.toString();
}
document.write("<hr><hr>");
function addNewElement() 
{
    let box = document.getElementById("myBox");
    let newP = document.createElement("p");
    let result= square();
    newP.textContent = "مربع العدد هو " +result;
    newP.style.color = "#433a04";
    newP.style.border = "3px solid #3122a2";
    newP.style.boxShadow = "0 10px 15px rgb(7, 33, 35)";
    box.appendChild(newP);
}
var student = new Array("AL_QASSAM", "Omar", "Mohammed");
for (var k = 0; k < student.length; k++) 
{
    document.write(student[k] + "<br/>");
}
document.write("<br/>");
var info = [1, "Ali ", 24, " Yemen "];
for (let i = 0; i < info.length; i++) 
{
    document.write(info[i] + "\t");
}
document.write("<br/>");
var names = [];
names[0] = "Mostafa";
names[1] = "Nagy";
names[2] = "Khomady";
document.write("<br/>");
for (i = 0; i < names.length; i++) 
{
    document.write(names[i] + "\t");
}
document.write("<br/>");
names.pop();// للحذف من آخر المصفوفة 
document.write("<br/>");
names.push("Sami", "Hassan");
for (i = 0; i < names.length; i++) 
{
    document.write(names[i] + "\t");
}
document.write("<br/>");
names.shift();// للحذف من أول المصفوفة 
document.write("<br/>");
names.unshift(" Obady ");
for (i = 0; i < names.length; i++) 
{
    document.write(names[i] + "\t");
}
document.write("<br/>");
for (i = 0; i < names.length; i++) 
{
    document.write(names[i] + "\t");
}
document.write("<br/>");
names.reverse();
for (i = 0; i < names.length; i++) 
{
    document.write(names[i] + "\t");
}
document.write("<br/>");
document.write("<br/>");
let arr = [[22, 33, 44, 55], [15, 25, 35, 45], [17, 27, 37, 47]];
for (i = 0; i < arr.length; i++) 
{
    for (let j = 0; j < arr[i].length; j++) 
    {
        document.write(arr[i][j] + " ");
    }
document.write("<br/>");
}