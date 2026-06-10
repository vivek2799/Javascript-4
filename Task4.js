// Task 4(1)

let age = Number(prompt("Enter Your Age"));

if (age >= 0 && age <= 12) {
    console.log("Child");
}
else if (age >= 13 && age <= 19) {
    console.log("Teenager");
}
else if (age >= 20 && age <= 59) {
    console.log("Adult");
}
else {
    console.log("Senior Citizen");
}



// Task 4(2)


let Salary = Number(prompt("Enter Your Salary"));

let Hike = 0;

if (Salary < 20000) {
    Hike = 20 * Salary / 100;
}
else if (Salary < 50000) {
    Hike = 10 * Salary / 100;
}
else {
    Hike = 5 * Salary / 100;
}

let NewSalary = Salary + Hike;

console.log("old Salary", Salary);
console.log("Hike", Hike);
console.log("NewSalary", NewSalary);



// Task 4(3)


let Units = Number(prompt("Enter Units Consumed"));

let Bill = 0;

if (Units <= 100) {
    Bill = 5 * Units;
}
else if (Units <= 200) {
    Bill = 7 * Units;
}

else {
    Bill = 10 * Units;
}

console.log("Units consumed", Units);
console.log("total Bill : ₹" + Bill);


// Task 4(4)

let WithdrawAmount = Number(prompt("Enter Witdrawal Amount"));

let Balance = 10000;

if (WithdrawAmount <= Balance) {
    let remainingBalance = Balance - WithdrawAmount

    console.log("Withdrawal Successful");
    console.log("Remaining Balance : ₹" + remainingBalance);
}

else {
    console.log("Insufficient Funds");
}

// Task 4(5)

let Username = "admin";
let Password = "12345";

let UserNameInput = prompt("Enter UserName");
let passwordInput = prompt("Enter Password");

if (UserNameInput === "admin" && passwordInput === "12345") {
    console.log("Login successful ");

}

else {
    console.log("Invalid Credentials");

}


// Task 4(6)


let Recharge = Number(prompt("Enter Recharge Amount"));

if (Recharge >= 499) {
    console.log("Netflix Offer");
}
else if (Recharge >= 299) {
    console.log("Extra 2GB Data");
}
else {
    console.log("No Offer");
}


// Task 4(7)

let Color = prompt("Enter Signal Color");

switch (Color) {

    case "red":
        console.log("Stop");
        break;

    case "Yellow":
        console.log("ready");
        break;

    case "Green":
        console.log("GO");
        break;


    default:
        console.log("Invalid Signal");
}


// Task 4(8)



let WorkingDays = Number(prompt("Enter Working Days"));

let PresentDays = Number(prompt("Enter Present Days"));

let Attendance = (PresentDays / WorkingDays) * 100;

if (Attendance >= 75) {
    console.log("Eligible");

}
else {
    console.log("Not Eligible");

}



// Task 4(9)


let TicketPrice = 500;

let Tickets = Number(prompt("Enter Number Of Tickets"));

let TotalAmount = TicketPrice * Tickets;

let GST = TotalAmount * 5 / 100;

let FinalAmount = TotalAmount + GST

console.log("Total Amount: ₹" + TotalAmount);
console.log("GST (5%): ₹" + GST);
console.log("Final Amount: ₹" + FinalAmount);




// Task 4(10)


let bill = Number(prompt("Enter Food Cost:"));

let discount = 0;

if (bill > 2000) {
    discount = bill * 10 / 100;
}

let finalBill = bill - discount;

console.log("Food Cost: ₹" + bill);
console.log("Discount: ₹" + discount);
console.log("Final Bill: ₹" + finalBill);


// Task 4(11)


let Age = Number(prompt("Enter Age"));
let Height = Number(prompt("Enter Height"));
let Weight = Number(prompt("Enter Weight"));

if (Age >= 18) {
    if (Height >= 160) {
        if (Weight >= 55) {
            console.log("Eligible");

        } else {
            console.log("Rejected: Weight Should be at least 55kg");

        }
    } else {
        console.log("Rejected: Height should be atleast 160 cm");

    }
} else {
    console.log("Rejected: Age should be 18 or above");

}



// Task 4(12)




let sub1 = Number(prompt("Enter English Marks"));
let sub2 = Number(prompt("Enter Maths Marks"));
let sub3 = Number(prompt("Enter Science Marks"));
let sub4 = Number(prompt("Enter Social Marks"));
let sub5 = Number(prompt("Enter Computer Marks"));

let total = sub1 + sub2 + sub3 + sub4 + sub5;

let percentage = (total / 500) * 100;

let grade;

if (percentage >= 90) {
    grade = "A+";
}
else if (percentage >= 80) {
    grade = "A";
}
else if (percentage >= 70) {
    grade = "B";
}
else if (percentage >= 60) {
    grade = "C";
}
else {
    grade = "Fail";
}

console.log("Total Marks: " + total);
console.log("Percentage: " + percentage + "%");
console.log("Grade: " + grade);



// Task 4(13)



let time = Number(prompt("Enter Time (0-23):"));

if (time >= 6 && time < 14) {
    console.log("Morning Shift");
}
else if (time >= 14 && time < 22) {
    console.log("Afternoon Shift");
}
else {
    console.log("Night Shift");
}



// Task 4(14)



let ages = Number(prompt("Enter Ages"));

let salary = Number(prompt("Enter Salary"));

let experience = Number(prompt("Enter Experience in Years"));

if (
    ages >= 21 &&
    salary >= 25000 &&
    experience >= 2
) {
    console.log("Eligible");
}
else {
    console.log("Not Eligible");
}



// Task 4(15)


let distance = Number(prompt("Enter Distance in KM"));

let fare;

if (distance <= 5) {
    fare = distance * 20;
}
else {
    let firstFiveFare = 5 * 20;

    let remainingDistance = distance - 5;

    let remainingFare = remainingDistance * 15;

    fare = firstFiveFare + remainingFare;
}

console.log("Total Fare: ₹" + fare);



// Task 4(16)


let num = Number(prompt("Enter a Number"));

for (let i = 1; i <= 10; i++) {
    console.log(num + " x " + i + " = " + (num * i));
}



// Task 4(17)


let length = Number(prompt("Enter Password Length"));

if (length < 6) {
    console.log("Weak");
}
else if (length >= 6 && length <= 10) {
    console.log("Medium");
}
else {
    console.log("Strong");
}



// Task 4(18)


let employeeSalary = Number(prompt("Enter Employee Salary"));

let employeeExperience = Number(prompt("Enter Experience Years"));

let bonus = 0;

if (employeeExperience >= 0 && employeeExperience <= 2) {
    bonus = employeeSalary * 5 / 100;
}
else if (employeeExperience >= 3 && employeeExperience <= 5) {
    bonus = employeeSalary * 10 / 100;
}
else {
    bonus = employeeSalary * 20 / 100;
}

let finalSalary = employeeSalary + bonus;

console.log("Employee Salary: ₹" + employeeSalary);
console.log("Bonus: ₹" + bonus);
console.log("Final Salary: ₹" + finalSalary);




// Task 4(19)



let count = 10;

while (count >= 1) {
    console.log(count);
    count--;
}

console.log("Happy New Year");



// Task 4(20)


let degreeCompleted = prompt("Degree Completed? (yes/no)");

let communication = prompt("Communication Skill (good/poor)");

let technicalScore = Number(prompt("Enter Technical Score"));

if (degreeCompleted === "yes") {

    if (communication === "good") {

        if (technicalScore >= 70) {
            console.log("Eligible");
        } else {
            console.log("Rejected: Technical score should be at least 70");
        }

    } else {
        console.log("Rejected: Communication skills are not good");
    }

} else {
    console.log("Rejected: Degree not completed");
}