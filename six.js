const count = document.getElementById("count");

let n = 0;
const cont = () => {
  n++;
  count.textContent = n;
};
const workingstop = setInterval(cont, 1000);

const yamero = () => {
  clearInterval(workingstop);
};

setTimeout(() => {
  alert("Tsag Duuslaa!!!!");
}, 3000);

const count2 = document.getElementById("count2");

let i = 0;
const working = () => {
  i++;
  count2.textContent = i;
  if (i === 10) {
    clearInterval(stopInteval);
  }
};
const stopInteval = setInterval(working, 1000);


