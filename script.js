function generatePassword(par) {
  let characters =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()';
  let result = '';

  for (let i = 0; i < par; i++) {
    // 1. Pick a random index based on the TOTAL number of available characters
    let randomIndex = Math.floor(Math.random() * characters.length);

    // 2. Add that single character to our password string
    result += characters[randomIndex];
  }

  return result;
}

const password = generatePassword(12); // Now generates exactly 12 characters
console.log(`Generated password: ${password}`);
