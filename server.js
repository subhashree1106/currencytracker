const baseCurrency = document.getElementById("base-currency");
const targetCurrency = document.getElementById("target-currency");
const resultDiv = document.getElementById("result");
const refreshBtn = document.getElementById("refresh");

const currencies = ["USD", "EUR", "GBP", "INR", "JPY", "AUD", "CAD"];

// Populate dropdowns
currencies.forEach((cur) => {
    const option1 = document.createElement("option");
    option1.value = cur;
    option1.textContent = cur;
    baseCurrency.appendChild(option1);

    const option2 = document.createElement("option");
    option2.value = cur;
    option2.textContent = cur;
    targetCurrency.appendChild(option2);
});

// Default selections
baseCurrency.value = "USD";
targetCurrency.value = "EUR";

async function fetchRate() {
    const base = baseCurrency.value;
    const target = targetCurrency.value;

    resultDiv.textContent = "Fetching...";

    try {
        const response = await fetch(
            `https://api.apilayer.com/fixer/latest?base=${base}&symbols=${target}`,
            {
                headers: { apikey: "YOUR_API_KEY_HERE" } // 🔑 Replace with your Fixer API key
            }
        );

        if (!response.ok) throw new Error("API error");

        const data = await response.json();
        const rate = data.rates[target];
        resultDiv.textContent = `1 ${base} = ${rate.toFixed(2)} ${target}`;
    } catch (error) {
        resultDiv.textContent = "Failed to load rate";
        console.error(error);
    }
}

// Fetch when dropdown changes
baseCurrency.addEventListener("change", fetchRate);
targetCurrency.addEventListener("change", fetchRate);
refreshBtn.addEventListener("click", fetchRate);

// Initial fetch
fetchRate();
