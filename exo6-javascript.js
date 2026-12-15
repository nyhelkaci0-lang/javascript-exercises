function countVowels(str) {
    let count = 0;
    let vowels = "aeiou";
    for (let char of str.toLowerCase()) {
        if (vowels.includes(char)) {
            count++;
        }
    }
    return count;
}
let word = prompt("Enter a word or sentence: ");
console.log("Number of vowels: " + countVowels(word));
