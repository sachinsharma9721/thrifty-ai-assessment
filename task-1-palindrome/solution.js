
const longestPalindrome = function(s) {
    if (s.length < 2) {
        return s;
    }

    let start = 0;
    let maxLength = 1;


    function expandAroundCenter(left, right) {
        while (left >= 0 && right < s.length && s[left] === s[right]) {
            const currentLength = right - left + 1;

            if (currentLength > maxLength) {
                maxLength = currentLength;
                start = left;
            }

            left--;
            right++;
        }
    }

    for (let i = 0; i < s.length; i++) {
        expandAroundCenter(i, i);

        expandAroundCenter(i, i + 1);
    }

    return s.substring(start, start + maxLength);
};

const inputStr1 = "babad";
const output1 = longestPalindrome(inputStr1);
console.log(`Input: '${inputStr1}'`);
console.log(`Output: '${output1}'`); // Expected: "bab" or "aba"

console.log("--------------------");

// Example 2 with an even length palindrome
const inputStr2 = "cbbd";
const output2 = longestPalindrome(inputStr2);
console.log(`Input: '${inputStr2}'`);
console.log(`Output: '${output2}'`); // Expected: "bb"

console.log("--------------------");

// Example 3 with a single character
const inputStr3 = "a";
const output3 = longestPalindrome(inputStr3);
console.log(`Input: '${inputStr3}'`);
console.log(`Output: '${output3}'`); // Expected: "a"
