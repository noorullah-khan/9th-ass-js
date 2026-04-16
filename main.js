alert("Password Generator Welcome!");

var nam = prompt("Enter your name");

var small = "abcdefghijklmnopqrstuvwxyz";
var capital = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
var number = "0123456789";
var symbol = "!@#$";

var length = prompt("Write password length (4 to 10)");

if (length < 4 || length > 10) {
    alert("Incorrect length! Default length set to 6");
    length = 6;
}

var all = small + capital + number + symbol;

var password = "";

for (var i = 0; i < length; i++) {
    var random = Math.floor(Math.random() * all.length);
    var ch = all.charAt(random);
    password = password + ch;
}

alert("Hello " + nam + ", your password is: " + password);
