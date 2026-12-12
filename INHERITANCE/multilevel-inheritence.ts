class Demo{
    title:string = "Demo super class";
    display():void{
        console.log("display function is super class method");
    }
}
class Test extends Demo{
    testMethod():void{
        console.log("this test method belongs to sub class");
    }
}
class Project extends Test{
    projectProperties():void{
        console.log("this is project class");

    }
}
let p1=new Project();
p1.display();
p1.testMethod();
p1.projectProperties();
console.log(p1.title);