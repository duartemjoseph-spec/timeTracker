// Import data from JSON
import data from './data.json' with { type: 'json' };

// Select the buttons
const dailyBtn = document.getElementById('daily');
const weeklyBtn = document.getElementById('weekly');
const monthlyBtn = document.getElementById('monthly');

// Function to reset the active class on buttons
function clearActive() {
  dailyBtn.classList.remove('active');
  weeklyBtn.classList.remove('active');
  monthlyBtn.classList.remove('active');
}

// Main function to update cards
function updateCards(timeframe) {
  let previousLabel = 'Last Week'; 

  if (timeframe === 'daily') {
    previousLabel = 'Yesterday';
  } else if (timeframe === 'monthly') {
    previousLabel = 'Last Month';
  }

  for (let i = 0; i < data.length; i++) {
    const item = data[i];
    const className = '.' + item.title.toLowerCase().replace(' ', '-');
    const card = document.querySelector(className);

    if (card) {
      const currentHours = item.timeframes[timeframe].current;
      const previousHours = item.timeframes[timeframe].previous;

      const currentElement = card.querySelector('.current-time');
      const previousElement = card.querySelector('.previous-time');

      currentElement.innerText = currentHours + 'hrs';
      previousElement.innerText = previousLabel + ' - ' + previousHours + 'hrs';
    }
  }
}

// Clickers
dailyBtn.addEventListener('click', function() {
  clearActive();
  dailyBtn.classList.add('active');
  updateCards('daily');
});

weeklyBtn.addEventListener('click', function() {
  clearActive();
  weeklyBtn.classList.add('active');
  updateCards('weekly');
});

monthlyBtn.addEventListener('click', function() {
  clearActive();
  monthlyBtn.classList.add('active');
  updateCards('monthly');
});

// put info on cards upon loading
updateCards('weekly');