//TASK 1
{
    const ages = [17, 18, 25];

    for (const age of ages) {
        if (age >= 18) {
            console.log("Eligible to vote");
        } else {
            console.log("Not eligible to vote");
        }
    }
}

//TASK 2
{
    const numbers = [-5, 0, 8];

    for (const number of numbers) {
        if (number > 0) {
            console.log("Positive");
        } else if (number < 0) {
            console.log("Negative");
        } else {
            console.log("Zero");
        }
    }
}

//TASK 3
{
    const marksList = [92, 82, 55, 30];

    for (const marks of marksList) {
        if (marks >= 90) {
            console.log("Grade: A");
        } else if (marks >= 75) {
            console.log("Grade: B");
        } else if (marks >= 50) {
            console.log("Grade: C");
        } else {
            console.log("Grade: Fail");
        }
    }
}

//TASK 4
{
    const years = [2024, 1900, 2000];

    for (const year of years) {
        if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
            console.log(`${year} is a leap year`);
        } else {
            console.log(`${year} is not a leap year`);
        }
    }
}

//TASK 5
{
    const a = 15;
    const b = 42;
    const c = 27;

    if (a >= b && a >= c) {
        console.log(`Largest: ${a}`);
    } else if (b >= a && b >= c) {
        console.log(`Largest: ${b}`);
    } else {
        console.log(`Largest: ${c}`);
    }
}

//TASK 6
{
    const days = [1, 3, 7, 9];

    for (const day of days) {
        switch (day) {
            case 1:
                console.log("Monday");
                break;
            case 2:
                console.log("Tuesday");
                break;
            case 3:
                console.log("Wednesday");
                break;
            case 4:
                console.log("Thursday");
                break;
            case 5:
                console.log("Friday");
                break;
            case 6:
                console.log("Saturday");
                break;
            case 7:
                console.log("Sunday");
                break;
            default:
                console.log("Invalid day");
        }
    }
}

//TASK 7
{
    const n = 7;
    console.log(`${n} is ${n % 2 === 0 ? "Even" : "Odd"}`);
}

//TASK 8
{
    console.log(5 == "5");
    console.log(5 === "5");
    console.log(0 == false);
    console.log(null == undefined);
    console.log(null === undefined);
    console.log(NaN === NaN);
    console.log(Boolean(0), Boolean(""), Boolean("hello"), Boolean([]), Boolean(null), Boolean(undefined), Boolean("0"));
}

//BONUS A
{
    const enteredUser = "admin";
    const enteredPass = "1234";

    if (enteredUser === "admin" && enteredPass === "1234") {
        console.log("Welcome, admin!");
    } else {
        console.log("Wrong username or password");
    }
}

//BONUS B
{
    const ages = [8, 30, 65];

    for (const age of ages) {
        if (age < 12 || age > 60) {
            console.log("50% discount");
        } else {
            console.log("No discount");
        }
    }
}