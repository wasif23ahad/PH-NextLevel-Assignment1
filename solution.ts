

function formatValue(value: string | number | boolean): string | number | boolean {
    if (typeof value === "string") {
        return value.toUpperCase();
    } else if (typeof value === "number") {
        return value * 10;
    } else {
        return !value;
    }
}




function getLength(value: string | any[]): number {
    if (typeof value === "string") {
        return value.length;
    } else if (Array.isArray(value)) {
        return value.length;
    }
    return 0; 
}




class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    getDetails(): string {
        return `Name: ${this.name}, Age: ${this.age}`;
    }
}




type Item = {
    title: string;
    rating: number;
};

function filterByRating(items: Item[]): Item[] {
    return items.filter(item => item.rating >= 4);
}




type User = {
    id: number;
    name: string;
    email: string;
    isActive: boolean;
};

function filterActiveUsers(users: User[]): User[] {
    return users.filter(user => user.isActive === true);
}




interface Book {
    title: string;
    author: string;
    publishedYear: number;
    isAvailable: boolean;
}

function printBookDetails(book: Book): void {
    console.log(`Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${book.isAvailable ? 'Yes' : 'No'}`);
}





function getUniqueValues(array1: (string | number)[], array2: (string | number)[]): (string | number)[] {
    const result: (string | number)[] = [];
    
    // Add unique values from array1
    for (let i = 0; i < array1.length; i++) {
        let isUnique = true;
        for (let j = 0; j < result.length; j++) {
            if (array1[i] === result[j]) {
                isUnique = false;
                break;
            }
        }
        if (isUnique) {
            result[result.length] = array1[i];
        }
    }
    
    // Add unique values from array2
    for (let i = 0; i < array2.length; i++) {
        let isUnique = true;
        for (let j = 0; j < result.length; j++) {
            if (array2[i] === result[j]) {
                isUnique = false;
                break;
            }
        }
        if (isUnique) {
            result[result.length] = array2[i];
        }
    }
    
    return result;
}





interface Product {
    name: string;
    price: number;
    quantity: number;
    discount?: number;
}

function calculateTotalPrice(products: Product[]): number {
    if (products.length === 0) {
        return 0;
    }
    return products
        .map(product => {
            const subtotal = product.price * product.quantity;
            
            if (product.discount !== undefined) {
                const discountAmount = subtotal * (product.discount / 100);
                return subtotal - discountAmount;
            }
            
            return subtotal;
        })
        .reduce((total, price) => total + price, 0);
}



