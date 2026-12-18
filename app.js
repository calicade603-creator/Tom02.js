// 1.questions
const student={
    name:"ali",
    age:19,
    mojar:"computer science",
    grade:"A"
};
    console.log(student);
// 2.questions
let car={
    brand:"Toyota",
    model:"Corolla",
    color:"blue",
    year:2023,
};
console.log(car.brand)
console.log(car.model)
// 3.questions
let book={
    title: "the great getsby",
    author: "f.scott fitzgerald",
    pages: 180,
    genre:"fiction"
}
console.log(book["title"])
console.log(book["author"])

// 4.questions
let student2={
    name:"asma",
    age:18,
    major:"computer science",
    garde:"B"
}
student2.age=21,
student2.grade="A",
console.log(student2)

// 5.questions
let customer1={
    name:"hodan",
    phone:613369301,
    city:"mogadishu"
}
customer1["city"] = "Hargeisa";
console.log(customer1);

// 6.questions
student3={
    name:"muna",
    major:"date science"
}
student3.nationality = "Somali";
student3["phoneNumber"] = "613369301";
console.log(student3);

// 7.questions
student4={
    name:"yasser",
    age:20,
    major:"information technology",
    greet: function() {
        console.log("Hello, my name is " + this.name);
    }
};
student4.greet();

// 8.questions
bankAccount={
    holderName:"muhsin",
    balance:2500,

    showBalance: function() {
console.log("Holder: " + this.holderName);
        console.log("Balance: " + this.balance);
    }
};
bankAccount.showBalance();
// 9.questions
product1={
    name:"laptop",
    price:750,
    quantity:10,

    calculateTotal: function(){
        return this.price*this.quantity;

    }
}
console.log(product1.calculateTotal());

// 10.questions
employee1={
    name:"khadijo",
    position:"developer",
    department:"it",
    salary:900
}
for (let key in employee1) {
    console.log(key + ": " + employee1[key]);
}
// 11.questions
student5={
    name:"hassan",
    age:21,
    major:"computer science",
    grade:"A"
}
console.log(Object.keys(student5));
 
// 12.questions
student6={
    name:"yakub",
    age:22,
    major:"data science",
    grade:"B"
}
console.log(Object.values(student6));
//  13.questions
product2={
    name:"phome",
    price:350,
    category:"electronics",
    stock:20
}
console.log(Object.entries(product2));

// 14.questions
student7={
    name:"naima",
    age:20,
    major:"computer science",
    courses:["javaScript","python","SQL"]
}
console.log(student7.name);
console.log(student7.courses);

// 15.questions
employee2={
    name:"hodan",
    position:"date analyst",
    skills:["Python","SQL","Excel","Power BI"]
}
console.log(employee2.name);
console.log(employee2.skills);

// 16.questions
restaurant={
    name:"hoda restaurant",
    location:"mogadishu",
    menu:["Rice","Pasta","Chicken","Fish"]
}

console.log(restaurant.name);
console.log(restaurant.menu[0]);
console.log(restaurant.menu[restaurant.menu.length - 1]);

// 17.questions
student8={
    name:"amina",
    courses:["Statistics","Python","achine Learning","Database"]
}
student8.courses.push("NLP");
student8.courses[3] = "SQL";
console.log(student8);

// 18.questions
student9={
    name:"abdullahi",
    address:{
        city:"mogadishu",
        district:"hodan",
        street:"makaar"
    }
};
console.log(student9.name);
console.log(student9.address.city);

// 19.questions
customer2={
    name:"anas",
    account:{
        accountNumber: "ACC5001",
        accountType: "Savings",
        balance: 3200

    }
}
console.log(customer2.name);
console.log(customer2.account.balance);

// 20.questions
employee3={
    name:"fartun",
    position:"it manager",
    contact:{
        phone:"613368290",
        email:"fartun2@gmail.com"

    }
}
employee3.contact.phone = "613368290";
console.log(employee3.contact);

// 21.questions
student10={
    name:"mohammed",
    studentId:"c1250344",
    courses:["JavaScript","Database","Networking"],
    address:{
        city:"mogadishu",
        district:"wadajir"
    }
}
console.log(student10.name);
console.log(student10.courses[1]);
console.log(student10.address.city);

// 22.questions
product3={
    name:"laptop",
    price:900,
    features:["8GB RAM","256GB SSD","Core i5"],
    supplier:{
        name:"somTech",
        country:"somalia"
    }
}
console.log(product3.name);
console.log(product3.features);
console.log(product3.supplier.name);

// 23.questions
function Student(name,age,major){
    this.name=name
    this.age=age
    this.major=major
}
let student11 = new Student("Ali", 20, "Computer Science");
let student12 = new Student("Amina", 22, "Data Science");
console.log(student11);
console.log(student12);

// 24.questions
class Car{
    constructor(brand,year){
        this.brand=brand;
        this.year=year;
    }
    showInfo() {
        console.log("brand:" + this.brand);
        console.log("year:" + this.year);
    }
}
let car2 = new Car("toyota", 2022)
let car3 = new Car("BMW",2024)

car.showInfo();
car.showInfo();

// 25.questions
jsonData ='{"name:"Ahmed","age",21,"major","computer science","courses:["javaScirpt","python","SQL"]}'

student13= JSON.parse(jsonData)
console.log(student13.name)
console.log(student13.courses)

student13.university="Jamhuriya University",

updatedJSON = JSON.stringify(student13)
console.log(updatedJSON)

    // END 25 QUESTIONS======
