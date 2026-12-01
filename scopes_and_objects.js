// TODO: Create a global variable called globalCount
var globalCount = 0;
console.log(globalCount)

// TODO: Create a function that demonstrates local scope
function showLocalScope(){
    let localCount = 10;
    return localCount
}
console.log("Inside function, localCount is:", showLocalScope());

// TODO: Create a function that tries to modify both variables
function modifyVariables() {
    globalCount = 10
    let newLocal = 24;
    return [globalCount, newLocal]
}
console.log(modifyVariables())
// TODO: Create a Student constructor function
function Student(name, grade) {
  this.name = name;
  this.grade = grade;
}

// TODO: Create several student instances
const student1 = new Student("Maya", 10);
const student2 = new Student("Liam", 11);
const student3 = new Student("Zoe", 9);

console.log(student1, student2, student3)
// TODO: Create an object literal with nested properties
const schoolClass = {
  className: "Intro to JavaScript",
  room: 204,
  teacher: {
    name: "Mr. Patel",
    email: "patel@school.edu"
  },
  schedule: {
    day: "Tuesday",
    time: "09:00"
  },
  describe() {
    console.log(this.className + " is taught by " + this.teacher.name + " in room " + this.room + ".");
  }
};

schoolClass.describe();
console.log(schoolClass.teacher.name);
console.log(schoolClass.schedule.day);

schoolClass.schedule.time = "10:30";
console.log(schoolClass.schedule.time);