"use strict";
class Demo {
    title = "Demo super class";
    display() {
        console.log("display function is super class method");
    }
}
class Test extends Demo {
    testMethod() {
        console.log("this test method belongs to sub class");
    }
}
let t1 = new Test();
t1.display();
t1.testMethod();
console.log(t1.title);