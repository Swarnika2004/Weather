const input = document.querySelector("input");
const output = document.querySelector("#output");

input.addEventListener("change",async () => {
    const inputValue = input.value.trim();
    const fetchData = await fetch(`https://api.weatherapi.com/v1/current.json?key=0c80b2b56f1943ada19100744230103&q=${inputValue}&aqi=no`)
    const res = await fetchData.json()
    console.log(res.current.temp_c);
    console.log(res.location.country);
})