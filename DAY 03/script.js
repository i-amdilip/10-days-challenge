//TASK 1
{
    for (let i = 1; i <= 10; i++) {
        console.log(i);
    }

    let i = 10;
    while (i >= 1) {
        console.log(i);
        i--;
    }
}

//TASK 2
{
    for (let i = 2; i <= 20; i += 2) {
        console.log(i);
    }

    for (let i = 1; i <= 20; i++) {
        if (i % 2 === 0) {
            console.log(i);
        }
    }
}

//TASK 3
{
    let sum = 0;

    for (let i = 1; i <= 100; i++) {
        sum += i;
    }

    console.log(`Sum: ${sum}`);
}

//TASK 4
{
    for (let i = 1; i <= 10; i++) {
        console.log(`7 x ${i} = ${7 * i}`);
    }
}

//TASK 5
{
    let factorial = 1;

    for (let i = 1; i <= 5; i++) {
        factorial *= i;
    }

    console.log(`5! = ${factorial}`);
}

//TASK 6
{
    let number = 4567;
    let sum = 0;

    while (number > 0) {
        sum += number % 10;
        number = Math.floor(number / 10);
    }

    console.log(`Sum of digits: ${sum}`);
}

//TASK 7
{
    for (let i = 1; i <= 15; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            console.log("FizzBuzz");
        } else if (i % 3 === 0) {
            console.log("Fizz");
        } else if (i % 5 === 0) {
            console.log("Buzz");
        } else {
            console.log(i);
        }
    }
}

//TASK 8
{
    for (let row = 1; row <= 5; row++) {
        let line = "";

        for (let col = 1; col <= row; col++) {
            line += "*";
        }

        console.log(line);
    }
}

//BONUS A
{
    for (let i = 1; i <= 10; i++) {
        if (i === 5) {
            continue;
        }

        if (i === 9) {
            break;
        }

        console.log(i);
    }
}
