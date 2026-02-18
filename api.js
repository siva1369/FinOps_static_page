const API_URL = "https://your-api.execute-api.us-east-1.amazonaws.com/prod/cost";

async function fetchCostData() {

const response = await fetch(API_URL);

const data = await response.json();

return data;

}
