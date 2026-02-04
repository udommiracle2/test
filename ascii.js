function getAsciiValue(ascii) {
    if (ascii.length !== 1) {
        return "Input must be one character.";
    }
    return ascii.codePointAt(0);
}
console.log(getAsciiValue('a'));