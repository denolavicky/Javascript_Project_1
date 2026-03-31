function caesarCipher(s, k) {

    // All 26 lowercase letters used as a reference alphabet for index lookups
    let alpha = ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"]

    let pos          // stores the 0-based index (position) of the current letter in the alphabet
    let newValue = "" // accumulates the final encrypted string character by character

    // Loop through every character in the input string one at a time
    for (let i = 0; i < s.length; i++) {

        // Check if the current character is NOT a letter (e.g. space, hyphen, period)
        // indexOf returns -1 when the character isn't found in the alphabet array
        if (alpha.indexOf(s[i].toLowerCase()) == -1) {

            // Non-letter character — append it to the result unchanged
            newValue = newValue + s[i]

        } else {

            // The character IS a letter — now check its case

            // If indexOf(s[i]) returns -1, the character is NOT in the lowercase alpha array,
            // which means it must be UPPERCASE
            if (alpha.indexOf(s[i]) == -1) {

                // UPPERCASE branch:
                // Find the position using the lowercased version (since alpha only has lowercase)
                pos = alpha.indexOf(s[i].toLowerCase())

                // Shift the position forward by k, wrap around with % 26, then convert back to uppercase
                newValue = newValue + alpha[(pos + k) % alpha.length].toLocaleUpperCase()

            } else {

                // LOWERCASE branch:
                // Find the letter's position directly in the alphabet array
                pos = alpha.indexOf(s[i])

                // Shift the position forward by k and wrap around with % 26
                // e.g. 'x'(23) + 3 = 26 % 26 = 0 → 'a'
                newValue = newValue + alpha[(pos + k) % alpha.length]
            }
        }
    }

    // Return the fully encrypted string
    return newValue
}

// Test: shift each letter in "Apples are-good." forward by 3 positions
// Expected output: "Dssohv duh-jrrg."
console.log(caesarCipher("Apples are-good.", 3))
