const isPalindrome = (word) => {
    let j = word.length - 1;
    for (let i = 0; i < Math.floor(word.length/2); i++) {
        if (word[i] === word[j]) {
            j--
        } else return false;
    }
    return true;
}

console.log(isPalindrome('racecar'))
console.log(isPalindrome('топот'))
console.log(isPalindrome('programmer'))