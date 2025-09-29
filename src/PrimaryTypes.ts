export {}

let firstName = 'Mark';
let isAdmin = true; 
let age = 45; 
let duties = ['write code', 'fix bugs'];

let car = null; 
let bicycle = undefined; 

let work = () => {
    console.log('a function...');
}

let salary = 50n; 
let logo = Symbol('emeralds')

let all = [firstName, isAdmin, age, duties, car, bicycle, work, salary, logo];

for( let item of all){
    console.log(String(item) + ' is ' + typeof item);
}