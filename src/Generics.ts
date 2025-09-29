export {}


type WithItems<T, G> = {
    items: T[]
    moreItems: G[]
}

const myNumberList: WithItems<number, string> = {
    items: [1,2,3,4],
    moreItems: ['hi']
}

const myStringList: WithItems<string, number> = {
    items: ['str'],
    moreItems: [1]
}

const names: string[] = [];
const names2: Array<string> = [];

type Employee = {
    name: string,
    role: string
}

async function getEmployees<T>(url:string):Promise<T[]> {
    const result = await fetch(url);
    const parsedResult = await result.json(); 
    return parsedResult;
}

async function wrapper() {
    const employees = await getEmployees<Employee>('companyService.com');
    const firstEmployee = employees[0];
}

class MemoryDataBase<T> {
    protected items = new Array<T>();

    public addItem(item: T){
        this.items.push(item);
    }

    public getItemByIndex(index: number): T | undefined {
        return this.items[index];
    }

    public listItems(){
        this.items.forEach(item => {
            console.log(item);
        })
    }
}

const namesDataBase = new MemoryDataBase<string>();

namesDataBase.addItem('something')

const first = namesDataBase.getItemByIndex(0);