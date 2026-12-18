/*
Variables
===================================
Variable is name of storage locationwherewe can store data

In JS we use 3 keywords to declare variable
----------------------------------------------
var (Older/ Not recommended)
let (Mutable data)
const (Immutable data)

Syntax
--------------------
let variable_name = value;

let id = 101;
let fname = "Ave";

DataTypes
==========================================
Datatype defines wha type of data we can store into variables
As JS is dynamically typed language we do not need any datatype while declaration of any variable

Types of Datatype
-----------------------------------------
Primitive (7)(value based)
    -number
    -string
    -boolean
    -undefined
    -null

    Added in ES6
    -bigInt (NA in automation)
    -symbol (NA in automation)

Non-Primitive (address bassed)
    In JS all objects are dynamic eg.: object, array, class

   typeof operator
   ==================================
   To check what type of datatype we have stored in the variable 
*/


 
let num1 = 90;
console.log("Number 1 is :"+num1);
console.log(typeof num1);

let num2 = -90;
console.log("Number 2 is :"+num2);
console.log(typeof num2);

let num3 = 89.30;
console.log("Number 3 is :",num3);
console.log(typeof num3);

let num4 = 'Steffi';
console.log("Number 4 is :",num4);
console.log(typeof num4); 