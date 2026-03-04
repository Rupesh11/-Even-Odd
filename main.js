let count = 0;

const currentEl = document.getElementById("current");
const btnNext = document.getElementById("btn-next");
const colOdd = document.getElementById("col-odd");
const colEven = document.getElementById("col-even");
const col3 = document.getElementById("col-3");
const col5 = document.getElementById("col-5");
const col15 = document.getElementById("col-15");

function createBox(num, className) {
  // TODO: create a div with class "box" + the given className
  // set its text to num
  // clicking it should remove it from the DOM
  // return the box element
  const box = document.createElement("div");
  box.className = `box ${className}`;
  box.textContent = num;
  box.addEventListener("click", () => box.remove());
  return box;
}

function getColumn(num) {
  // TODO: return the correct column element based on num
  // divisible by 15 takes priority over 3 and 5
  // then check div by 3, div by 5
  // then odd/even
  if (num % 15 === 0) return { col: col15, className: "div15" };
  if (num % 3 === 0) return { col: col3, className: "div3" };
  if (num % 5 === 0) return { col: col5, className: "div5" };
  if (num % 2 === 0) return { col: colEven, className: "even" };
  return { col: colOdd, className: "odd" };
}

btnNext.addEventListener("click", () => {
  // TODO: increment count, update currentEl
  // determine the correct column and className
  // create the box and append it to the column
  count++;
  currentEl.textContent = count;
  const { col, className } = getColumn(count);
  const box = createBox(count, className);
  col.appendChild(box);
});
