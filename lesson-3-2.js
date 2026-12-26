// א1
// const months = ["ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני", "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"];
// const days = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];
// function formatHebrewDate(date) {   // הפונקציה שכתבנו בכיתה
//   return `${days[date.getDay()]}, ${date.getDate()} ב${months[date.getMonth()]} ${date.getFullYear()}`;
// }
// function addDays(date, count) {
//   // להחזיר תאריך חדש: count ימים אחרי date. התאריך המקורי לא ישתנה
//     const d = new Date(date);
//     d.setDate(d.getDate()+count);
//     return d;
// }


// function isWeekend(date) {
//   // להחזיר true אם התאריך הוא שישי או שבת
//     const day = date.getDay();
//     return day===5||day===6;
// }

// //בדיקה של הפונקצייה
// const today = new Date();
// const future = addDays(today, 30);
// console.log(formatHebrewDate(today));
// console.log(formatHebrewDate(future), isWeekend(future));
// console.log(formatHebrewDate(today));


// א2
// 1
// יודפס מים, חלב, לחם, ביצים, גבינה
const list = ["חלב", "לחם", "ביצים"];
console.log(list);
list.push("גבינה");
list.unshift("מים");
console.log(list.join(", "));

// 2
// יצאו גבינה ומים, ויישארו חלב, לחם, ביצים
const last = list.pop();
const first = list.shift();
console.log("הוצאתי: ", last, first);
console.log(list.join(", "));


// 3
// לחם יימחק ושוקולד ייכנס אחרי ביצים: חלב, ביצים, שוקולד
const breadIndex = list.indexOf("לחם");
if (breadIndex !== -1) {
    list.splice(breadIndex, 1);
}
list.splice(list.indexOf("ביצים") + 1, 0, "שוקולד");
console.log(list.join(", "));

// 4
// list לא תשתנה. אורך list יהיה 3 ואורך copy יהיה 4
const sortedList = list.toSorted();
const reversedList = list.toReversed();
const copy = [...list];
copy.push("שמן");
console.log("list length: ", list.length);
console.log("copy length: ", copy.length);

// 5
// list תישאר כמו שהיא, ובמערך החדש גבינה תהיה במקום חלב
const changedList = list.with(0,"גבינה");
console.log(list);
console.log(changedList);

// 6
// יודפס קמח, ואחר כך קמח, גבינה
function addItem(items, item) {
    return [...items, item];
}
let shopping = [];
shopping = addItem(shopping, "קמח");
console.log(shopping.join(", "));
shopping = addItem(shopping, "גבינה");
console.log(shopping.join(", "));