const locateBtn = document.getElementById('locate');


async function getData() {
    const location = document.getElementById('location').value;
    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/?key=PEFXHT58PNAK9TV5798WHUP73`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        
        const result = await response.json();
        console.log(result);
        displayData(result);
    } catch (error) {
        console.log(error.message);
    }
}

function displayData(data) {
    const city = document.querySelector('#city');
    const datetime = document.querySelector('#datetime');
    const feelsLike = document.querySelector('#feelslike');
    const humidity = document.querySelector('#humidity');
    const sunrise = document.querySelector('#sunrise');
    const sunset = document.querySelector('#sunset');
    const temp = document.querySelector('#temp');

    city.textContent = `Location: ${data.resolvedAddress}`;
    datetime.textContent = `Time: ${data.currentConditions.datetime}`;
    feelsLike.textContent = `Feels like: ${data.currentConditions.feelslike}°`;
    humidity.textContent = `The humidity is ${data.currentConditions.humidity}%`;
    sunrise.textContent = `Sunrise today at: ${data.currentConditions.sunrise}`;
    sunset.textContent = `Sunset today at: ${data.currentConditions.sunset}`;
    temp.textContent = `The current temperature is ${data.currentConditions.temp}°`;
}

locateBtn.addEventListener('click', getData);