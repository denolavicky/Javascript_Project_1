# Caesar Cipher

A JavaScript solution to the [Caesar Cipher](https://www.hackerrank.com/challenges/caesar-cipher-1/problem) challenge on HackerRank.

## Problem Description

Julius Caesar protected his confidential information by encrypting it using a cipher. The Caesar cipher shifts each letter in a string by a fixed number of positions down the alphabet, wrapping around if necessary. Non-alphabetic characters (spaces, punctuation, digits) are left unchanged, and the case of each letter is preserved.

**Example:**

```
Input:  "Apples are-good."  k = 3
Output: "Dssohv duh-jrrg."
```

## Function Signature

```js
function caesarCipher(s, k)
```

### Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `s` | string | The original message to encrypt |
| `k` | number | The number of positions to shift each letter |

### Returns

`string` — the encrypted message with letters shifted by `k` positions.

## How It Works

1. Loop through every character in the string.
2. If the character is **not** a letter (e.g. space, `-`, `.`), keep it as-is.
3. If the character **is** a letter:
   - Find its position in the alphabet (0–25).
   - Add `k` to the position, wrapping around with `% 26`.
   - Return the new letter, preserving the original case (upper or lower).

## Solution

```js
function caesarCipher(s, k) {
    let alpha = ["a","b","c","d","e","f","g","h","i","j","k","l","m",
                 "n","o","p","q","r","s","t","u","v","w","x","y","z"];
    let pos;
    let newValue = "";

    for (let i = 0; i < s.length; i++) {
        if (alpha.indexOf(s[i].toLowerCase()) == -1) {
            // Not a letter — keep it unchanged
            newValue = newValue + s[i];
        } else {
            if (alpha.indexOf(s[i]) == -1) {
                // Uppercase letter
                pos = alpha.indexOf(s[i].toLowerCase());
                newValue = newValue + alpha[(pos + k) % alpha.length].toLocaleUpperCase();
            } else {
                // Lowercase letter
                pos = alpha.indexOf(s[i]);
                newValue = newValue + alpha[(pos + k) % alpha.length];
            }
        }
    }

    return newValue;
}
```

## Example Usage

```js
console.log(caesarCipher("Apples are-good.", 3));
// → "Dssohv duh-jrrg."

console.log(caesarCipher("Hello, World!", 13));
// → "Uryyb, Jbeyq!"

console.log(caesarCipher("xyz", 3));
// → "abc"  (wraps around the alphabet)
```

## Edge Cases Handled

- **Non-letter characters** — spaces, hyphens, punctuation, and digits pass through unchanged.
- **Mixed case** — uppercase letters encrypt to uppercase; lowercase to lowercase.
- **Wrap-around** — letters near the end of the alphabet (e.g. `x`, `y`, `z`) correctly wrap back to the beginning using modulo `% 26`.

## Complexity

| | |
|---|---|
| Time | O(n) — one pass through the string |
| Space | O(n) — building the result string |

## License

MIT
