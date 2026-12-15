function reverseString(string) {
    return string.split("").reverse().join("");
}
let word = prompt("Enter a word: ");
console.log("Original word: " + word);
console.log("Reversed word: " + reverseString(word));