// ARROW FUNCTION
let nameee = () => {
    console.log("Hello world");
}

nameee();


// In one line
var student = ()  => console.log("Khansayy");

student();


let array = [
    {
        name : "Samiya",
        marks : 54
    },
    {
         name : "Khansa",
        marks : 66
    },
    {
        name : "Ubaid",
        marks : 25
    },
       
    {
         name : "Saib",
        marks : 75
    },
       
    {
         name : "Ebad",
         marks : 15

    }
        
]
let yz = array.map((item => console.log(item.marks / 10)))

array.forEach((item) => {console.log(item.marks);
});

let fruits=[{
    name:"apple",
    price:80,
    
},
{
    name:"orange",
    price:180,
    
},
]
fruits.forEach((item) => {console.log(item.price);
})

let num = [10,50,60]

num.forEach((item) => { console.log(item);})

let languages = ["Turkish","English","Korean"]
languages.forEach((lang) => {console.log(lang);
})

let Products = [
    {
        name:"Laptop",
        cost:10000
    },
    {
        name:"Washing machine",
        cost:25000
    },
    {
        name:"Toaster",
        cost:5000
    }
]
Products.forEach((item) => {console.log(`The price of ${item.name} is ${item.cost}`);
})

for (let i = 0;i < Products.length ; i++) {
    console.log(Products[i].cost);  

}


// function gretting(){
//     // Body
//     console.log(" hello world")
// }
// // ARROW FUNCTION

// () => console.log (" hello world")

// const arr = ["squirrel", "alpaca", "buddy"];
// arr.forEach(e => console.log(e))