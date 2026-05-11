function abbreviate(word) {

    if (word.length <= 10) {
        return word;
    }

    let middle = word.length - 2;

    return word[0] + middle + word[word.length - 1];
}

console.log(abbreviate("word"));
console.log(abbreviate("internationalization"));
console.log(abbreviate("pneumonoultramicroscopicsilicovolcanoconiosis"));