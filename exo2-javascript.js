let number = Number(prompt("Enter a number: "));
if (number < 2 || number > 9) {
    console.log("Invalid number");
} else {
    for (let i = 1; i <= 10; i++) {
        console.log(number + " x " + i + " = " + (number * i));
    }
}