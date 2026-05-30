// // problem 1
// let studentNames =[];


// // problem 2
// let studentNames1 =new Array();


// //problem 3
// let strindsArray =["ali","sara","ahmed"];


// //problem 4
// let numbersArray =[20, 30, 40, 50, 60];


// //problem 5
// let booleanArray=[true, false, true, false];


// //problem 6
// let mixedArray =["ali", 10, "karachi", true];


// //problem 7
// let qulification=["SSC","HCS","BCS","BS","BCOM","MS","M.Phil","PhD"];

// document.write("<h3> Qulification: </h3>");
// document.write("1)"+qulification[0]+"<br>");
// document.write("2)"+qulification[1]+"<br>");
// document.write("3)"+qulification[2]+"<br>");
// document.write("4)"+qulification[3]+"<br>");
// document.write("4)"+qulification[3]+"<br>");
// document.write("5)"+qulification[4]+"<br>");
// document.write("6)"+qulification[5]+"<br>");
// document.write("7)"+qulification[6]+"<br>");
// document.write("8)"+qulification[7]+"<br>");


// //problem 8
// let studentNames2 = ["Nihal", "Maryam", "anumta"]
// let scores = [320, 230, 480];
// let totalmarks = [500];

// document.write(" scores of " + studentNames2[0] + " is " + scores[0] + ".percntage " + (scores[0] / totalmarks * 100) + "%<br>");
// document.write(" scores of " + studentNames2[1] + " is " + scores[1] + ".percntage " + (scores[1] / totalmarks * 100) + "%<br>");
// document.write(" scores of " + studentNames2[2] + " is " + scores[2] + ".percntage " + (scores[2] / totalmarks * 100) + "%<br>");


// // problem 9
// let colour = [" Red ", " Yellow ", " Orange "];
// document.write(colour + "<br>");

// let addStart = prompt("Enter colur for start");
// colour.unshift(addStart);
// document.write(" a) " + colour + "<br>");

// let addEnd = prompt("Enter colur for end");
// colour.push(addEnd);
// document.write(" b) " + colour + "<br>");

// colour.push(" light pink ", " seagreen ");
// document.write(" b) " + colour + "<br>");

// colour.shift();
// document.write(" d) "+ colour + "<br>");

// colour.pop();
// document.write(" e) " + colour + "<br>");

// let index = prompt("Enter the number where you want to add the colour. Index starts from 0 ");
// let colourName = prompt ("Enter the colour name to add");

// colour.splice(index, 0, colourName);
// document.write(" f) " + index + ": " + colour + "<br>");

// let deleteIndex = prompt ("Enter the index to delete from. Index start from 0");
// let deleteCount = prompt ("How many colours do you want to delete?");

// colour.splice(deleteIndex, deleteCount);
// document.write(" g) " + deleteColours + deleteIndex +": " + colour + "<br>");


// // problem 10
let studentScores =[320, 230, 480, 120];
studentScores.sort ();
document.write(studentScores + "<br>");


// // problem 11
let cities =["Karachi", "Lahore", "Islamabad","Quetta", "Peshawar"];
document.write("list cities : <br>" + cities + "<br>");

let selectedCities =cities.slice(2,4);
document.write("selected cities list : <br>" + selectedCities +"<br>");


// problem 12
var arr = ["This ", " is " ," my ", " cat "];
document.write("Array <br>" + arr + "<br>");

let newArray =arr.join(" ");
document.write("string:<br>" + newArray + "<br>");


// // problem 13
let computerDevices =[];
computerDevices.push(" Keyboard ");
computerDevices.push(" Mouse ");
computerDevices.push(" Printer");
computerDevices.push(" Moniter ");
document.write(" Devices: " + computerDevices + "<br><br>");

document.write("Out: <br>" + computerDevices.shift() + "<br>");
document.write("Out: <br>" + computerDevices.shift() + "<br>");
document.write("Out: <br>" + computerDevices.shift() + "<br>");
document.write("Out: <br>" + computerDevices.shift() + "<br>");



// // problem 14

let computerDevices1 =[];
computerDevices1.push(" Keyboard ");
computerDevices1.push(" Mouse ");
computerDevices1.push(" Printer");
computerDevices1.push(" Moniter ");
document.write(" Devices: " + computerDevices1 + "<br><br>");

document.write("Out: <br>" + computerDevices1.pop() + "<br>");
document.write("Out: <br>" + computerDevices1.pop() + "<br>");
document.write("Out: <br>" + computerDevices1.pop() + "<br>");
document.write("Out: <br>" + computerDevices1.pop() + "<br>");


// // problem 15 

let phoneManufacturers =["apple", "samsung", "motorola","nokia", "spny ","haier"];
document.write("<Select>");

document.write("<option>" + phoneManufacturers[0] + "</option>");
document.write("<option>" + phoneManufacturers[1] + "</option>");
document.write("<option>" + phoneManufacturers[2] + "</option>");
document.write("<option>" + phoneManufacturers[3] + "</option>");
document.write("<option>" + phoneManufacturers[4] + "</option>");
document.write("<option>" + phoneManufacturers[5] + "</option>");

document.write("</Select>");











