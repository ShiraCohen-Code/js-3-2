// ב
// המערך הוגדר קונסט במקום לט
let fruits = ["בננה", "תפוח", "ענבים"];
fruits = fruits.concat(["תות"]);
// הייתה שגיאת כתיב במילה length
console.log("יש " + fruits.length + " פירות");
// הפעולה של המיון לא הייתה מדוייקת
const sortedFruits = fruits.toSorted();
console.log(sortedFruits);
console.log(fruits);
// העתקת המערך לא נעשתה בצורה נכונה
const backup = [...fruits];
backup.push("אפרסק");
console.log("במקור יש " + fruits.length + " פירות");
// גבולות הלולאה יצאו מטווח המערך
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}