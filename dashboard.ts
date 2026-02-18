async function loadDashboard() {

const data = await fetchCostData();

document.getElementById("totalCost").innerText =
"$" + data.total_cost;

document.getElementById("monthCost").innerText =
"$" + data.month_cost;

document.getElementById("accounts").innerText =
data.account_count;

createAccountChart(data.accounts);

createServiceChart(data.services);

createTrendChart(data.trend);

}

function createAccountChart(accounts) {

const ctx =
document.getElementById("accountChart");

new Chart(ctx, {

type: "bar",

data: {

labels: accounts.map(a => a.account),

datasets: [{
label: "Cost",
data: accounts.map(a => a.cost)
}]
}
});
}

function createServiceChart(services) {

const ctx =
document.getElementById("serviceChart");

new Chart(ctx, {

type: "pie",

data: {

labels: services.map(s => s.service),

datasets: [{
data: services.map(s => s.cost)
}]
}
});
}

function createTrendChart(trend) {

const ctx =
document.getElementById("trendChart");

new Chart(ctx, {

type: "line",

data: {

labels: trend.map(t => t.month),

datasets: [{
label: "Monthly Cost",
data: trend.map(t => t.cost)
}]
}
});
}

loadDashboard();
