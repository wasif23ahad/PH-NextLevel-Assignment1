# Blog Post - TypeScript প্রশ্নের উত্তর

## প্রশ্ন ২: TypeScript-এ `keyof` keyword এর ব্যবহার কী? একটি উদাহরণ দিন।

### উত্তর:

TypeScript-এ `keyof` একটি বিশেষ অপারেটর যা কোনো টাইপ বা ইন্টারফেসের সকল প্রপার্টি কী (property key)-গুলোকে একটি union type হিসেবে প্রদান করে। এটি মূলত কোনো অবজেক্টের সকল প্রপার্টির নাম নিয়ে একটি টাইপ তৈরি করে।

### ব্যবহার:

`keyof` অপারেটর টাইপ-সেফ কোড লেখার জন্য অত্যন্ত কার্যকর, বিশেষত যখন আমরা নিশ্চিত করতে চাই যে কোনো ফাংশন শুধুমাত্র valid বা বৈধ প্রপার্টি নাম গ্রহণ করছে।

### উদাহরণ:

```typescript
// একটি User ইন্টারফেস তৈরি করি
interface User {
    name: string;
    age: number;
    email: string;
    isActive: boolean;
}

// keyof ব্যবহার করে User এর সকল key-গুলো নিয়ে একটি টাইপ তৈরি
type UserKeys = keyof User; // "name" | "age" | "email" | "isActive"

// একটি ফাংশন যা User অবজেক্ট এবং একটি বৈধ key গ্রহণ করে
function getUserProperty(user: User, key: keyof User) {
    return user[key];
}

// এপ্লিকেশন
const user: User = {
    name: "রহিম",
    age: 25,
    email: "rahim@example.com",
    isActive: true
};

console.log(getUserProperty(user, "name"));  // "রহিম" - সঠিক
console.log(getUserProperty(user, "age"));   // 25 - সঠিক

// console.log(getUserProperty(user, "address")); // Error! কারণ "address" User এর key নয়
```

### আরও একটি উদাহরণ (Generic সহ):

```typescript
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
}

const person = {
    name: "করিম",
    age: 30,
    city: "ঢাকা"
};

const personName = getProperty(person, "name");  // টাইপ: string
const personAge = getProperty(person, "age");    // টাইপ: number
// const invalid = getProperty(person, "country"); // Error!
```

### সুবিধা:
- টাইপ সেফটি নিশ্চিত করে
- অটো-কমপ্লিশন সাপোর্ট পাওয়া যায়
- রানটাইম এরর এড়ানো যায়
- কোড রিফ্যাক্টরিং সহজ হয়

---

## প্রশ্ন ৫: TypeScript-এ `union` এবং `intersection` টাইপের উদাহরণ দিন।

### উত্তর:

TypeScript-এ `union` এবং `intersection` দুটি শক্তিশালী টাইপ অপারেটর যা বিভিন্ন টাইপ একত্রিত করতে ব্যবহৃত হয়।

### Union Types (`|`):

Union type ব্যবহার করে একটি ভ্যারিয়েবল একাধিক টাইপের যেকোনো একটি হতে পারে নির্ধারণ করা হয়। এটি "অথবা" (OR) লজিকের মতো কাজ করে।

### Union Type এর উদাহরণ:

```typescript
// সাধারণ union type
type StringOrNumber = string | number;

let value: StringOrNumber;
value = "হ্যালো";     // সঠিক
value = 42;          // সঠিক
// value = true;     // Error! boolean অনুমোদিত নয়

// ফাংশনে union type ব্যবহার
function printId(id: string | number) {
    console.log("আইডি:", id);
}

printId(101);        // সঠিক
printId("BD-202");   // সঠিক

// অবজেক্ট union type
interface Teacher {
    name: string;
    subject: string;
    teacherId: string;
}

interface Student {
    name: string;
    grade: number;
    studentId: string;
}

type Person = Teacher | Student;

function printPersonInfo(person: Person) {
    console.log("নাম:", person.name);
    
    // Type guard ব্যবহার করে নির্দিষ্ট প্রপার্টি চেক করা
    if ("subject" in person) {
        console.log("বিষয়:", person.subject);
    } else {
        console.log("গ্রেড:", person.grade);
    }
}
```

### Intersection Types (`&`):

Intersection type ব্যবহার করে একাধিক টাইপের সকল প্রপার্টি একসাথে যুক্ত করা হয়। এটি "এবং" (AND) লজিকের মতো কাজ করে।

### Intersection Type এর উদাহরণ:

```typescript
// দুটি আলাদা ইন্টারফেস
interface PersonalInfo {
    name: string;
    age: number;
    address: string;
}

interface ProfessionalInfo {
    jobTitle: string;
    company: string;
    salary: number;
}

// Intersection type ব্যবহার করে দুটি টাইপ একত্রিত
type Employee = PersonalInfo & ProfessionalInfo;

// Employee টাইপের অবজেক্টে উভয় ইন্টারফেসের সকল প্রপার্টি থাকতে হবে
const employee: Employee = {
    // PersonalInfo থেকে
    name: "সালমা আক্তার",
    age: 28,
    address: "চট্টগ্রাম",
    
    // ProfessionalInfo থেকে
    jobTitle: "সফটওয়্যার ইঞ্জিনিয়ার",
    company: "টেক সলিউশনস লিমিটেড",
    salary: 50000
};

// আরও একটি উদাহরণ
interface Drivable {
    drive(): void;
    speed: number;
}

interface Electric {
    battery: number;
    charge(): void;
}

// Electric car এ উভয় বৈশিষ্ট্য আছে
type ElectricCar = Drivable & Electric;

const tesla: ElectricCar = {
    speed: 200,
    battery: 100,
    drive() {
        console.log("গাড়ি চলছে...");
    },
    charge() {
        console.log("চার্জ হচ্ছে...");
    }
};
```

### Union vs Intersection এর পার্থক্য:

```typescript
// Union (|) - যেকোনো একটি টাইপ
type A = { name: string };
type B = { age: number };

type UnionType = A | B;

// এগুলো সবই valid
const obj1: UnionType = { name: "রহিম" };           // শুধু A
const obj2: UnionType = { age: 25 };                // শুধু B
const obj3: UnionType = { name: "করিম", age: 30 }; // উভয়ই

// Intersection (&) - সব টাইপ একসাথে
type IntersectionType = A & B;

// এটি valid
const obj4: IntersectionType = { name: "সাকিব", age: 27 }; // উভয়ই থাকতে হবে

// এগুলো invalid
// const obj5: IntersectionType = { name: "রহিম" };  // Error! age নেই
// const obj6: IntersectionType = { age: 25 };       // Error! name নেই
```

### সারসংক্ষেপ:
- **Union (`|`)**: একাধিক টাইপের মধ্যে যেকোনো একটি হতে পারে
- **Intersection (`&`)**: একাধিক টাইপের সকল প্রপার্টি একসাথে থাকতে হবে

---

**লেখক:** মোহাম্মাদ ওয়াসিফ আহাদ  
**তারিখ:** নভেম্বর ১৮, ২০২৫
