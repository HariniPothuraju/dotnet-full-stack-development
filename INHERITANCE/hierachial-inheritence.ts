abstract class Person {
    name: string;
    email: string;
    age: number;

    constructor(name: string, email: string, age: number) {
        this.name = name;
        this.email = email;
        this.age = age;
    }

    abstract displayDetails(): void;
}

// Child class 1
class Student extends Person {

    displayDetails(): void {
        console.log("Student Name:", this.name);
        console.log("Email:", this.email);
        console.log("Age:", this.age);
    }

    Study(): void {
        console.log(`${this.name} is studying...`);
    }

    writeExam(): void {
        console.log(`${this.name} is writing the exam...`);
    }
}

// Child class 2
class Staff extends Person {

    displayDetails(): void {
        console.log("Staff Name:", this.name);
        console.log("Email:", this.email);
        console.log("Age:", this.age);
    }

    teach(): void {
        console.log(`${this.name} is teaching...`);
    }

    evaluate(): void {
        console.log(`${this.name} is evaluating papers...`);
    }
}

// Child class 3
class Principle extends Person {

    displayDetails(): void {
        console.log("Principle Name:", this.name);
        console.log("Email:", this.email);
        console.log("Age:", this.age);
    }

    manageCollege(): void {
        console.log(`${this.name} is managing the college...`);
    }
}

// Student object
let std1 = new Student("Sai", "sai@gmail.com", 22);

std1.displayDetails();
std1.Study();
std1.writeExam();

console.log("--------------------");

// Staff object
let staff1 = new Staff("Ravi", "ravi@gmail.com", 35);

staff1.displayDetails();
staff1.teach();
staff1.evaluate();

console.log("--------------------");

// Principle object
let p2 = new Principle("Kiran", "kiran@gmail.com", 45);

p2.displayDetails();
p2.manageCollege();