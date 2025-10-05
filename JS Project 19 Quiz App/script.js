let data = [
  {
    Q: "Q: What is the full form of GCU?",
    a: "Giri CHow UNi",
    b: "Gir chow UNiersity",
    c: "Gira chow UNI",
    d: "Girijananda Chowdhury University",
    ans: "ans4",
  },
  {
    Q: "Full Form of BCA",
    a: "Bachlors of commerce App",
    b: "Bachlors of commerce Appli",
    c: "Bachlors of commerce Application",
    d: "Bachlors of computer Application",
    ans: "ans4",
  },
  {
    Q: "Favourite Programming Language of Sohail?",
    a: "JAVA",
    b: "JAVASCRIPT",
    c: "PYTHON",
    d: "C++",
    ans: "ans2",
  },
  {
    Q: "What Sohail is Learning?",
    a: "Web dev",
    b: "AI",
    c: "ML",
    d: "App dev",
    ans: "ans1",
  },
];
let score = 0;
const btn = document.querySelector(".next-btn");
let question = document.getElementById("qns");
let option1 = document.getElementById("opt1");
let option2 = document.getElementById("opt2");
let option3 = document.getElementById("opt3");
let option4 = document.getElementById("opt4");
let myScore = document.querySelector(".score");
let answers = document.querySelectorAll(".options");
let num = 0;
question.innerHTML = data[num].Q;
option1.innerHTML = data[num].a;
option2.innerHTML = data[num].b;
option3.innerHTML = data[num].c;
option4.innerHTML = data[num].d;
function checkans() {
  let ans;
  answers.forEach((curElement) => {
    if (curElement.checked) {
      ans = curElement.id;
    }
  });
  return ans;
}
function next() {
  let checkedans = checkans();
  if (checkedans == data[num].ans) {
    score++;
  }
  num++;
  if (num < data.length) {
    question.innerHTML = data[num].Q;
    option1.innerHTML = data[num].a;
    option2.innerHTML = data[num].b;
    option3.innerHTML = data[num].c;
    option4.innerHTML = data[num].d;
    answers.forEach((curElement) => {
      curElement.checked = false;
    });
  } else {
    myScore.innerHTML = `You scored ${score}/${data.length}<br/><br/>
    <button onclick="location.reload()">Play Again</button>`;
    btn.style.display = "none";
  }
    answers.forEach((curElement) => {
      curElement.checked = false;
    });
}
btn.addEventListener("click", next);
