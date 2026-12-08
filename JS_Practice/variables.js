var x = 10;
function test() {
    var y = 20;
}
console.log(x);
//console.log(y); //Gives Error => RefrrenceError: y is not defined

var pop = "hi js";
function rel(){
    var top = "hello js";
    console.log(top);
}
rel();
console.log(pop);
//console.log(top); //Gives Error => RefrrenceError: top is not defined

var browser = "chrome";
var browser = "firefox";
browser = "edge";
console.log(browser);
