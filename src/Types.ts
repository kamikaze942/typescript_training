// Type aliases: define the shape of an object 

type StringOrNumber = string | number; 
type Position = 'Senior IT Engineer' | 'Programmer';
type Colleague = {
    name: string, 
    age: number,
    position: Position,
    greetBack?: Function
}

const myColleague: Colleague = {
    name: 'Mark',
    age: 45,
    position: 'Senior IT Engineer'
}

const myOtherColleague: Colleague = {
    name: 'Bill',
    age: 23,
    position: "Programmer",
    greetBack: ()=> {
        console.log('hello')
    }
}

function greetColleague(colleague: Colleague){
    console.log('Hi ' + colleague.name);
    if (colleague.greetBack) {
        colleague.greetBack();
    }
}

greetColleague(myColleague)
greetColleague(myOtherColleague)


