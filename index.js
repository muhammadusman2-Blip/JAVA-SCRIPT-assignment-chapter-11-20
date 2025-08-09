
// question 1


// example = 1
let number=prompt("pleas give me first number")
let number1=prompt("pleas give me second number")

if(number==number1){
    alert("good number 1s equal" +number+ "number " +number1 +"equal")
}
else{
    alert("soory this number is not equal")
}


// example=2
let age=prompt("what is your age")

if(age <=18){
    alert("your are allowed ")
}
else{
    alert("your are not allowed")
}


// question2

// example 1

let marks=prompt("what is your marks")

if(marks >=80 && marks <=100){
    alert("GRADE A")
}
else if(marks >=60 && marks <=79){
    alert("GRADE B")
}
else{
    alert("you are fail")
}

// example 2
let score=prompt("what is your score")

if(score >=90){
    alert("EXCELLENT")
}
else if(score >70){
    alert("GOOD")
}
else if(score <=70){
    alert("NEED IMPROVEMENT")
}


// question 3

// example 1

let fruits=["apple","banana","grape","mango","pine apple"]


console.log(fruits[0],fruits[4])



// question 4

// example 1

let names=["awais","bilal","talha","mubeen",]

names.push("talha")

console.log(names)


// example 2

names.pop()

console.log(names)

// example 3

names.unshift("mubeen")

console.log(names)


// example 4

names.shift

console.log(names)


// example5

let fruits1=["apple","mango","graps","banana","pine apple"]


fruits1.slice(0,3)

console.log(fruits1)


// example 6

let fruits2=["apple","mango","graps","banana","pine apple"]

console.log(fruits2[3])



// question 5

// example =1

let reversetable=Number(prompt("pleas select one number i am convert reverse table"))


for(var i=reversetable; i<=reversetable; i++){
    for(var j=5; j>=1; j--){

    }
    console.log(i*j)
}

// example=2

var numbers=[1,2,3,4,5]

var newnumbers=Number(prompt("what is you numbers"))

var numberfound=false

for(let i=0; i<numbers.length; i++){
    if(numbers[i]==newnumbers){
        console.log("This number is access")
        numberfound=true
    }
}
if(numberfound==false){
    console.log("This number is not access")
}


// example=3

let alls=[1,2,3,4,5,6];
var subnumber=Number(prompt("what is your numbers"))

for(let i=0; i<alls.length ; i++){
    if(alls[i]==subnumber){
        // console.log("thsi numbers is access")
       
    }
    console.log("thsi numbers is access")
    break;
    

}

