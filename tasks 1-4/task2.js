console.log(isEqualSymbols('адрес', 'среда')) // true
console.log(isEqualSymbols('ноутбук', 'программист')) // false

function isEqualSymbols(str1, str2) {
    const setString1 = new Set(str1);
    const setString2 = new Set(str2);
    if (setString1.size === setString2.size) {
        if (![...setString1].every((char) => setString2.has(char))) return false;
    } else {
        return false;
    }
    return true;
}