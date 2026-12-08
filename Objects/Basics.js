// let  obj = {
//     name:"Harsh",
//     city : "Patna"
// }
// console.log(obj.name)
// console.log(obj["city"])
// console.log(obj)

// for(let key in obj){
//     console.log(key)
//     console.log(obj[key])
// }


// obj.age =25 //Adding a new property to the object;
// obj.city = "Delhi" //Updates the value of key;
// delete obj.age //Delete a key;
// console.log(obj)
// console.log(obj.hasOwnProperty("city"));

// console.log("city" in obj) //Check the key availablity and gives boolean value;


// for(let key in obj){
//     console.log(key)
//     console.log(obj[key])
// }



// ______Destructing Assiognment______________ 
let obj2  = {
    name : "Quad",
    city : "Patna",
    pincode : 800004

}
let {name:Id,city,pincode} = obj2
console.log(Id);
