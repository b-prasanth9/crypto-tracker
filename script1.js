// const container =document.getElementById('CryptoContainer');
// const themeToggle =document.getElementById('themeToggle');
// const searchInput =document.getElementById('searchInput');

// themeToggle.addEventListener('click',()=>{
//     document.body.classList.toggle('dark-theme');


// })
// searchInput.addEventListener('input',()=>{
//     const value = searchInput.value.toLowercase();
//     const cards=document.querySelectorAll('.card');
//     cards.forEach(card=>{
//         card.style.display = card.textContent.toLocaleLowerCase().includes(value)? 'block':none;


//     })

// })
// async function fetchData(){
//     try{
//         const res =await
//         fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd`');
//         const data=await res.json();
//         displayData(data);

//     }catch(err){
//         container.innerHTML='<p>error loading data</p>';

//     }
//     function displayData(coins){
//         container.innerHTML=' ',
//         coins.forEach(coin => {
//             const card=document.createElement('div');
//      card.innerHTML = `
//     <h3>${coin.name} (${coin.symbol.toUpperCase()})</h3>
//     <p>💰 Price: $${coin.current_price}</p>
//     <p>Change: ${change_percentage_24h.toFixed(2)}%</p>
// `;
// Container.appendChild(card);



// });
// fetchData();


// const container = document.getElementById('CryptoContainer');
// const themeToggle = document.getElementById('themeToggle');
// const searchInput = document.getElementById('searchInput');

// themeToggle.addEventListener('click', () => {
//   document.body.classList.toggle('dark-theme');
// });

// searchInput.addEventListener('input', () => {
//   const value = searchInput.value.toLowerCase();
//   const cards = document.querySelectorAll('.card');
//   cards.forEach(card => {
//     card.style.display = card.textContent.toLowerCase().includes(value) ? 'block' : 'none';
//   });
// });

// async function fetchData() {
//   try {
//     const res = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd');
//     const data = await res.json();
//     displayData(data);
//   } catch (err) {
//     container.innerHTML = '<p>Error loading data</p>';
//   }
// }

// function displayData(coins) {
//   container.innerHTML = '';
//   Object.entries(coins).forEach(([coinId, coinData]) => {
//     const card = document.createElement('div');
//     card.classList.add('card');
//     card.innerHTML = `
//       <h3>${coinId.toUpperCase()}</h3>
//       <p>💰 Price: $${coinData.usd}</p>
//       <img src="${coin.image}"  alt="${coin.name}"  width="40"/> 
//     `;
//     container.appendChild(card);
//   });
// }

// fetchData();


// const container = document.getElementById('CryptoContainer');
// const themeToggle = document.getElementById('themeToggle');
// const searchInput = document.getElementById('searchInput');

// // Toggle dark theme
// themeToggle.addEventListener('click',()=>{
//     document.body.classList.toggle('dark-theme');

// // Search filter
// searchInput.addEventListener('input', () => {
//   const value = searchInput.value.toLowerCase();
//   const cards = document.querySelectorAll('.card');
//   cards.forEach(card => {
//     card.style.display = card.textContent.toLowerCase().includes(value) ? 'block' : 'none';
//   });
// });

// // Fetch and display data
// async function fetchData() {
//   try {
//     const res = await fetch(
//       'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=bitcoin,ethereum,solana'
//     );
//     const data = await res.json();
//     displayData(data);
//   } catch (err) {
//     container.innerHTML = '<p>Error loading data</p>';
//   }
// }

// function displayData(coins) {
//   container.innerHTML = '';
//   coins.forEach(coin => {
//     const card = document.createElement('div');
//     card.classList.add('card');
//     card.innerHTML = `
//       <h3>${coin.name} (${coin.symbol.toUpperCase()})</h3>
//       <p>💰 Price: $${coin.current_price}</p>
//       <p>📉 Change (24h): ${coin.price_change_percentage_24h?.toFixed(2) ?? 'N/A'}%</p>

//       <img src="${coin.image}" alt="${coin.name}" width="40"/>
//     `;
//     container.appendChild(card);
//   });
// }
// })
// fetchData();


// const container = document.getElementById('CryptoContainer');
// const themeToggle = document.getElementById('themeToggle');
// const searchInput = document.getElementById('searchInput');

// // Toggle dark theme
// themeToggle.addEventListener('click', () => {
//   document.body.classList.toggle('dark-theme');
// });

// // Search filter
// searchInput.addEventListener('input', () => {
//   const value = searchInput.value.toLowerCase();
//   const cards = document.querySelectorAll('.card');
//   cards.forEach(card => {
//     card.style.display = card.textContent.toLowerCase().includes(value) ? 'block' : 'none';
//   });
// });


// // Fetch and display data
// async function fetchData() {
//   try {
//     const res = await fetch(
//       'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=bitcoin,ethereum,solana'
//     );
//     const data = await res.json();
//     displayData(data);
//   } catch (err) {
//     container.innerHTML = '<p>Error loading data</p>';
//   }
// }

// // Display data
// function displayData(coins) {
//   container.innerHTML = '';
//   coins.forEach(coin => {
//     const card = document.createElement('div');
//     card.classList.add('card');
//     card.innerHTML = `
//       <h3>${coin.name} (${coin.symbol.toUpperCase()})</h3>
//       <p>💰 Price: $${coin.current_price}</p>
//       <p>📉 Change (24h): ${coin.price_change_percentage_24h?.toFixed(2) ?? 'N/A'}%</p>
//       <img src="${coin.image}" alt="${coin.name}" width="40"/>
//     `;
//     container.appendChild(card);
//   });
// }

// // ✅ This is outside all functions
// fetchData();



// const container = document.getElementById('CryptoContainer');
// const themeToggle = document.getElementById('themeToggle');

// // Toggle dark theme
// themeToggle.addEventListener('click', () => {
//   document.body.classList.toggle('dark-theme');
// });

// // Search filter
// (document.getElementById('searchInput')).addEventListener('input', () => {
//   const value = (document.getElementById('searchInput')).value.toLowerCase();
//   const cards = document.querySelectorAll('.card');
//   cards.forEach(card => {
//     card.style.display = card.textContent.toLowerCase().includes(value) ? 'block' : 'none';
//   });
// });

// // Fetch and display data
// async function fetchData() {
//   try {
//     const res = await fetch(
//       'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=bitcoin,ethereum,solana'
//     );
//     const data = await res.json();
//     displayData(data);
//   } catch (err) {
//     console.error("Error fetching data:", err);
//     container.innerHTML = '<p>Error loading data</p>';
//   }
// }

// // Display data
// function displayData(coins) {
//   container.innerHTML = '';
//   coins.forEach(coin => {
//     const card = document.createElement('div');
//     card.classList.add('card');
//     card.innerHTML = `
//       <h3>${coin.name} (${coin.symbol.toUpperCase()})</h3>
//       <p>💰 Price: $${coin.current_price}</p>
//       <p>📉 Change (24h): ${coin.price_change_percentage_24h?.toFixed(2) ?? 'N/A'}%</p>
//       <img src="${coin.image}" alt="${coin.name}" width="40"/>
//     `;
//     container.appendChild(card);
//   });
// }

// // Load data on page load
// fetchData();
const container = document.getElementById('CryptoContainer');
const themeToggle = document.getElementById('themeToggle');
const searchInput = document.getElementById('searchInput');

// Toggle dark theme
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-theme');
});

// Search filter
(document.getElementById('searchInput')).addEventListener('input', () => {
  const value = (document.getElementById('searchInput')).value.toLowerCase();
  const cards = document.querySelectorAll('.card');
  cards.forEach(card => {
    card.style.display = card.textContent.toLowerCase().includes(value) ? 'block' : 'none';
  });
});

// Fetch and display data
async function fetchData() {
  try {
    const res = await fetch(
      'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1'
    );
    const data = await res.json();
    displayData(data);
  } catch (err) {
    console.error("Error fetching data:", err);
    container.innerHTML = '<p>Error loading data</p>';
  }
}

// Display data
function displayData(coins) {
  container.innerHTML = '';
  coins.forEach(coin => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.innerHTML = `
      <h3>${coin.name} (${coin.symbol.toUpperCase()})</h3>
      <p>💰 Price: $${coin.current_price}</p>
      <p>📉 Change (24h): ${coin.price_change_percentage_24h?.toFixed(2) ?? 'N/A'}%</p>
      <img src="${coin.image}" alt="${coin.name}" width="40"/>
    `;
    container.appendChild(card);
  });
}

// Load data on page load
fetchData();
