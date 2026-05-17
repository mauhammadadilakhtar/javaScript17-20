//  Q No. 1


// var arr=[

//     ["Nadeem", "Waseem", "Asim"],
//     ["Grapes", "Banana","Apple"],
//     ["Teacher","Doctor","Carpenter"]
// ]

// for(var i=0;i<arr.length;i++){

//     for(var j=0;j<arr[i].length;j++){

//      document.write((arr[i][j])+" &emsp; &emsp;")

//     }
//     document.write("<br>")
    
// }


//  Q No. 2


// var arr=[

//     [0,1,2,3],
//     [1,0,1,2],
//     [2,1,0,1]
// ]

// for(var i=0;i<arr.length;i++){

//     for(var j=0;j<arr[i].length;j++){

//      document.write((arr[i][j])+" ")

//     }
//     document.write("<br>")
    
// } 


// // Q No. 3


// for(i=1;i<=10;i++){

//     document.write(i+"<br>")
// }


// //  Q No. 4


// var tableNumber=+prompt("Enter a number to show its multiplication table :")

// var tableLength=+prompt("Enter length of multiplication table: ")

// if(!tableNumber|| !tableLength){

// document.write("Please Enter number first :")
// }else{

//     document.write("Multiplication table of "+tableNumber+"<br>")
//     document.write("Length "+tableLength+"<br>")
//       for(var i=1;i<=tableLength;i++){


//         document.write(i+" * "+tableNumber+" = "+(i*tableNumber)+"<br>")
//       }

// }


// //  Q No. 5


// var fruits = ["apple", "banana", "mango", "orange", "strawberry"]
// for(var i=0;i<fruits.length;i++){

// document.write("Element at index "+i+" is "+fruits[i]+"<br>")

// }


// //  Q No. 6 part-a


// document.write("<h1> Counting: </h1>")
// for(i=1;i<=15;i++){

//     document.write(i+",")
// }


// //  Q No. 6 part-b


// document.write("<h1> Reverse counting: </h1>")
// for(i=10;i>0;i--){

//     document.write(i+",")
// }


// //  Q No. 6 part-c


// document.write("<h1> Even: </h1>")
// for(i=0;i<=20;i=i+2){

//     document.write(i+",")
// }


// // Q No. 6 part-d


// document.write("<h1> Odd: </h1>")
// for(i=1;i<20;i=i+2){

//     document.write(i+",")
// }


// //  Q No. 6 part-e


// document.write("<h1> Series: </h1>")
// for(i=2;i<=20;i=i+2){

//     document.write(i+"k,")
// }


// //  Q No. 7


// var Arr =  ["cake", "apple pie", "cookie", "chips", "patties"]

// var userInput = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?")

// var foundItem = false;
// var foundIndex = 0;



// for (var i = 0; i < Arr.length; i++) {

//     if (userInput == Arr[i]) {


//         foundItem = true;
//         foundIndex = i;
//         break;
//     }

// }

// if (foundItem == true) {

//     document.write(Arr[i]+" is <strong> available </strong> at index " +foundIndex+" in our bakery" )
// } else {

//     document.write("We are sorry. "+userInput+" is <strong> not available </strong> in our bakery")
// }


// //  Q No. 8


// var arr = [24, 53, 78, 91, 12]

// var largestNumber = arr[0]

// for (var i = 0; i < arr.length; i++) {

//     if (largestNumber < arr[i]) {

//         largestNumber = arr[i]
//     }

// }

// document.write("Array items :"+arr+"<br>")

// document.write("The largest number is : " + largestNumber)



// // Q No. 9


// var arr = [24, 53, 78, 91, 12]

// var smallestNumber = arr[0]

// for (var i = 0; i < arr.length; i++) {

//     if (smallestNumber > arr[i]) {

//         smallestNumber = arr[i]
//     }

// }

// document.write("Array items :"+arr+"<br>")

// document.write("The smallest number is : " + smallestNumber)



// //  Q No. 10


 for(i=5;i<=80;i=i+5){

     document.write("<h1>"+i+"<br></h1>")
 }