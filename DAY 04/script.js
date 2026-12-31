//TASK 1
{
    function greet(name) {
        return `Hello, ${name}!`;
    }

    console.log(greet("Aman"));
    console.log(greet("Riya"));
}

//TASK 2
{
    function add(a, b) {
        return a + b;
    }

    function multiply(a, b) {
        return a * b;
    }

    console.log(add(5, 3));
    console.log(multiply(4, 6));
}

//TASK 3
{
    function isEven(n) {
        return n % 2 === 0;
    }

    console.log(isEven(10));
    console.log(isEven(7));
}

//TASK 4
{
    const isEvenArrow = n => n % 2 === 0;
    const square = n => n * n;

    console.log(isEvenArrow(8));
    console.log(square(9));
}

//TASK 5
{
    function maxOfThree(a, b, c) {
        if (a >= b && a >= c) {
            return a;
        } else if (b >= a && b >= c) {
            return b;
        } else {
            return c;
        }
    }

    console.log(maxOfThree(10, 45, 23));
}

//TASK 6
{
    function area(width, height = width) {
        return width * height;
    }

    console.log(area(5));
    console.log(area(5, 3));
}

//TASK 7
{
    function isLeapYear(year) {
        return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
    }

    for (let year = 2000; year <= 2024; year++) {
        if (isLeapYear(year)) {
            console.log(year);
        }
    }
}

//TASK 8
{
    function factorial(n) {
        let result = 1;

        for (let i = 1; i <= n; i++) {
            result *= i;
        }

        return result;
    }

    function sumOfDigits(number) {
        let sum = 0;
        number = Math.abs(number);

        while (number > 0) {
            sum += number % 10;
            number = Math.floor(number / 10);
        }

        return sum;
    }

    console.log(factorial(5));
    console.log(factorial(0));
    console.log(sumOfDigits(4567));
}

//TASK 9
{
    let x = 10;

    function showX() {
        let x = 20;
        console.log(x);
    }

    showX();
    console.log(x);

    if (true) {
        let y = 5;
    }

    console.log(typeof y);
    console.log('typeof y is "undefined" because y is scoped to the if block.');
}

//BONUS
{
    function calculator(a, operator, b) {
        switch (operator) {
            case "+":
                return a + b;
            case "-":
                return a - b;
            case "*":
                return a * b;
            case "/":
                return b === 0 ? "Cannot divide by zero" : a / b;
            default:
                return "Unknown operator";
        }
    }

    console.log(calculator(10, "+", 5));
    console.log(calculator(10, "-", 5));
    console.log(calculator(10, "*", 5));
    console.log(calculator(10, "/", 0));
    console.log(calculator(10, "%", 3));
}
