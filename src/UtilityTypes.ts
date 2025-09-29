export {}

type Employee = {
    name: string,
    position: string,
    salary: {
        amount: number,
        currency: string,
        bonus?: 10 | 20 | 30
    }
    isAdmin: boolean,
    employedAt: string
    likesMeetings?: boolean
    team?: string
}

type RequiredEmployee =  Required<Employee>
type OptionalEmployee =  Partial<Employee>
type ReadonlyEmployee = Readonly<Employee>

const bob:OptionalEmployee = {};
const mark:ReadonlyEmployee = {
    isAdmin: false,
    salary: {
        amount: 1,
        currency: 'USD'
    },
    employedAt: 'LP',
    name: 'mark',
    position: 'programmer'
};

// Pick
type SalaryPick = Pick<Employee, 'salary'>
type Salary = Employee['salary']

const salaryOnlyObj:Salary = {
        amount: 1, 
        currency: 'USD'
}

const mySalary: SalaryPick = {
    salary: {
        amount: 1, 
        currency: 'USD'
    }
}

// Omit
type SanitizedEmployee = Omit<Employee, 'employedAt'> & {
    employedAt: Date
}

const mark2:SanitizedEmployee = {
    isAdmin: false,
    salary: {
        amount: 1,
        currency: 'USD'
    },
    employedAt: new Date(),
    name: 'mark',
    position: 'programmer'
};

function getSalaryHistory(id: string){
    return {
        formerEmployee: 'Google',
        formerPosition: 'CEO',
        formerSalary: 100000000,
        oldDuties: ['invent search engines', 'create Gmail']
    }
}

type oldPosition = ReturnType<typeof getSalaryHistory>