// Profile variables
const firstName = "Tamuna";
const lastName = "Natobishvili";
const birthPlace = "Mtskheta";
let age = 26;
let completedLectures = 1;
let isLearningJavaScript = true;
let isGivingUp = false;
completedLectures = completedLectures + 1;

// Profile information
console.log(`My name is ${firstName} ${lastName}.`);
console.log(`I was born in ${birthPlace}.`);
console.log(`I'm currently ${age} years old.`);
console.log(`I have completed ${completedLectures} lectures so far.`);
console.log(`Am I learning JavaScript? ${isLearningJavaScript}`);
console.log(`Am I giving up? ${isGivingUp}`);

// Profile card
console.log(`
    ---------- My Profile ----------
    Name: ${firstName} ${lastName}
    Age:  ${age}
    City: ${birthPlace}
    --------------------------------`);

// Checking variable types
console.log(typeof firstName);
console.log(typeof age);
console.log(typeof completedLectures);
console.log(typeof isLearningJavaScript);
console.log(typeof isGivingUp);