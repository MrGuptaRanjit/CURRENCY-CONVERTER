const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";
const dropDowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

for (let select of dropDowns) {
  for (let currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;
    if (select.name === "from" && currCode === "USD") {
      newOption.selected = "selected";
    } else if (select.name === "to" && currCode === "INR") {
      newOption.selected = "selected";
    }
    select.append(newOption);
  }

  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}

const updateFlag = (element) => {
  let currentCode = element.value;
  let countryCode = countryList[currentCode];
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newSrc;
};

btn.addEventListener("click", async (evt) => {
  evt.preventDefault();
  let amount = document.querySelector(".amount input");
  let amountVal = amount.value;
  if (amountVal === "" || isNaN(amountVal)) {
    amount.value = "";
    msg.innerText = "Please enter a valid amount!"
    return;
  }

  const from = fromCurr.value.toLowerCase();
  const to = toCurr.value.toLowerCase();


  const URL = `${BASE_URL}/${from}/${to}.json`;

  try {
    let response = await fetch(URL);
    if (!response.ok) throw new Error("Network response was not ok");

    let data = await response.json();

    // Sometimes the exchange rate might be inside a nested object, check the structure
    // let rate = data[to] || (typeof data === 'object' && data[to] !== undefined ? data[to] : null);
    let rate = data[from] ? data[from][to] : null;

    if(!rate) {
      msg.innerText = "Conversion rate not found for selected currencies";
      return;
    }

    let finalAmt = (amountVal * rate).toFixed(2);
    msg.innerText = `${amountVal} ${fromCurr.value} = ${finalAmt} ${toCurr.value}`;
  } catch(error) {
    msg.innerText = "Error fetching conversion data. Please try again later.";
  }
});
