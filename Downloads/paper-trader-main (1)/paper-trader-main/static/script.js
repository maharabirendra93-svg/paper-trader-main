const stocks = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: Math.floor(Math.random() * 1000) + 1000 },
  { symbol: 'MSFT', name: 'Microsoft Corporation', price: Math.floor(Math.random() * 1000) + 200 },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', price: Math.floor(Math.random() * 1000) + 1500 },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: Math.floor(Math.random() * 1000) + 500 },
  { symbol: 'NFLX', name: 'Netflix Inc.', price: Math.floor(Math.random() * 1000) + 300 },
  { symbol: 'FB', name: 'Meta Platforms Inc.', price: Math.floor(Math.random() * 1000) + 150 },
  { symbol: 'NVDA', name: 'NVIDIA Corporation', price: Math.floor(Math.random() * 1000) + 400 },
  { symbol: 'INTC', name: 'Intel Corporation', price: Math.floor(Math.random() * 1000) + 50 },
  { symbol: 'AMD', name: 'Advanced Micro Devices Inc.', price: Math.floor(Math.random() * 1000) + 80 },
  { symbol: 'DIS', name: 'The Walt Disney Company', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'BA', name: 'The Boeing Company', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'BABA', name: 'Alibaba Group Holding Ltd.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'JNJ', name: 'Johnson & Johnson', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'JPM', name: 'JPMorgan Chase & Co.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'V', name: 'Visa Inc.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'WMT', name: 'Walmart Inc.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'PG', name: 'Procter & Gamble Co.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'MA', name: 'Mastercard Incorporated', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'PFE', name: 'Pfizer Inc.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'KO', name: 'The Coca-Cola Company', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'XOM', name: 'Exxon Mobil Corporation', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'PEP', name: 'PepsiCo Inc.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'CSCO', name: 'Cisco Systems Inc.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'MRK', name: 'Merck & Co., Inc.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'T', name: 'AT&T Inc.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'VZ', name: 'Verizon Communications Inc.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'ABT', name: 'Abbott Laboratories', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'MDT', name: 'Medtronic plc', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'UNH', name: 'UnitedHealth Group Incorporated', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'LLY', name: 'Eli Lilly and Company', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'CVX', name: 'Chevron Corporation', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'MMM', name: '3M Company', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'IBM', name: 'International Business Machines Corporation', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'GE', name: 'General Electric Company', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'NKE', name: 'NIKE, Inc.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'MCD', name: 'McDonald\'s Corporation', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'COST', name: 'Costco Wholesale Corporation', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'TGT', name: 'Target Corporation', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'ORCL', name: 'Oracle Corporation', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'SAP', name: 'SAP SE', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'TM', name: 'Toyota Motor Corporation', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'SNE', name: 'Sony Group Corporation', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'ADBE', name: 'Adobe Inc.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'PYPL', name: 'PayPal Holdings, Inc.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'QCOM', name: 'QUALCOMM Incorporated', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'AVGO', name: 'Broadcom Inc.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'TXN', name: 'Texas Instruments Incorporated', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'HON', name: 'Honeywell International Inc.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'BMY', name: 'Bristol-Myers Squibb Company', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'SBUX', name: 'Starbucks Corporation', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'GS', name: 'The Goldman Sachs Group, Inc.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'MS', name: 'Morgan Stanley', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'BKNG', name: 'Booking Holdings Inc.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'NOW', name: 'ServiceNow, Inc.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'ISRG', name: 'Intuitive Surgical, Inc.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'LRCX', name: 'Lam Research Corporation', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'AMAT', name: 'Applied Materials, Inc.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'ADP', name: 'Automatic Data Processing, Inc.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'SPGI', name: 'S&P Global Inc.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'PLD', name: 'Prologis, Inc.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'MO', name: 'Altria Group, Inc.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'CL', name: 'Colgate-Palmolive Company', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'KMB', name: 'Kimberly-Clark Corporation', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'GIS', name: 'General Mills, Inc.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'EL', name: 'The EstÃ©e Lauder Companies Inc.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'ZTS', name: 'Zoetis Inc.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'C', name: 'Citigroup Inc.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'SYY', name: 'Sysco Corporation', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'EMR', name: 'Emerson Electric Co.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'DHR', name: 'Danaher Corporation', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'LMT', name: 'Lockheed Martin Corporation', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'RTN', name: 'Raytheon Technologies Corporation', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'UTX', name: 'United Technologies Corporation', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'CAT', name: 'Caterpillar Inc.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'UPS', name: 'United Parcel Service, Inc.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'FDX', name: 'FedEx Corporation', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'DE', name: 'Deere & Company', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'NEE', name: 'NextEra Energy, Inc.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'DUK', name: 'Duke Energy Corporation', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'SO', name: 'The Southern Company', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'D', name: 'Dominion Energy, Inc.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'EXC', name: 'Exelon Corporation', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'SRE', name: 'Sempra Energy', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'AEP', name: 'American Electric Power Company, Inc.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'PPL', name: 'PPL Corporation', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'PEG', name: 'Public Service Enterprise Group Incorporated', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'XEL', name: 'Xcel Energy Inc.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'ED', name: 'Consolidated Edison, Inc.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'FE', name: 'FirstEnergy Corp.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'PCG', name: 'PG&E Corporation', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'EIX', name: 'Edison International', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'AWK', name: 'American Water Works Company, Inc.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'AES', name: 'The AES Corporation', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'CERN', name: 'Cerner Corporation', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'HCA', name: 'HCA Healthcare, Inc.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'ANTM', name: 'Anthem, Inc.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'HUM', name: 'Humana Inc.', price: Math.floor(Math.random() * 1000) + 100 },
  { symbol: 'CI', name: 'Cigna Corporation', price: Math.floor(Math.random() * 1000) + 100 }
];

let balance = parseFloat(localStorage.getItem('balance')) || 10000;
const myList = JSON.parse(localStorage.getItem('myList')) || [];

const stockList = document.querySelector('.stock-list');
const balanceElement = document.getElementById('balance');
const myListElement = document.getElementById('myList');
const holdingCountElement = document.getElementById('holding-count');
const portfolioValueElement = document.getElementById('portfolio-value');
const searchInput = document.getElementById('search-input');
const sortSelect = document.getElementById('stock-sort');

if (stockList) {
  populateStockList();
  stockList.addEventListener('click', (event) => {
    const clickedItem = event.target.closest('li');
    if (clickedItem) {
      const stockSymbol = clickedItem.dataset.stock;
      openStockPopup(stockSymbol);
    }
  });
  stockList.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      const clickedItem = event.target.closest('li[data-stock]');
      if (clickedItem) {
        event.preventDefault();
        openStockPopup(clickedItem.dataset.stock);
      }
    }
  });

  displayStockPrices();
}

if (balanceElement || myListElement) {
  updatePortfolio();
}

function populateStockList() {
  renderStockList(stocks);
}

function renderStockList(stockItems) {
  stockList.replaceChildren();
  if (stockItems.length === 0) {
    const emptyState = document.createElement('li');
    emptyState.className = 'empty-state';
    emptyState.textContent = 'No companies match that search. Try another name or symbol.';
    stockList.appendChild(emptyState);
    return;
  }

  const sortOrder = sortSelect ? sortSelect.value : 'price-desc';
  const sortedItems = [...stockItems].sort((left, right) => {
    if (sortOrder === 'price-asc') {
      return left.price - right.price || left.name.localeCompare(right.name);
    }
    if (sortOrder === 'name-asc') {
      return left.name.localeCompare(right.name);
    }
    if (sortOrder === 'name-desc') {
      return right.name.localeCompare(left.name);
    }
    return right.price - left.price || left.name.localeCompare(right.name);
  });

  sortedItems.forEach(stock => {
    const item = document.createElement('li');
    item.dataset.stock = stock.symbol;
    item.tabIndex = 0;
    item.setAttribute('role', 'button');
    item.setAttribute('aria-label', `View ${stock.name}, ${stock.symbol}`);

    const monogram = document.createElement('span');
    monogram.className = 'stock-monogram';
    monogram.textContent = stock.symbol.charAt(0);
    monogram.setAttribute('aria-hidden', 'true');

    const identity = document.createElement('span');
    identity.className = 'stock-identity';

    const name = document.createElement('span');
    name.className = 'stock-name';
    name.textContent = stock.name;
    const symbol = document.createElement('span');
    symbol.className = 'stock-symbol';
    symbol.textContent = stock.symbol;
    identity.append(name, symbol);

    const price = document.createElement('span');
    price.className = 'stock-price';
    price.id = `price-${stock.symbol}`;

    const arrow = document.createElement('span');
    arrow.className = 'row-arrow';
    arrow.textContent = 'â€º';
    arrow.setAttribute('aria-hidden', 'true');

    item.append(monogram, identity, price, arrow);
    stockList.appendChild(item);
  });
}

function openStockPopup(stockSymbol) {
  const popup = document.createElement('div');
  popup.classList.add('stock-popup');
  popup.setAttribute('role', 'dialog');
  popup.setAttribute('aria-modal', 'true');
  popup.setAttribute('aria-labelledby', 'stock-popup-title');

  const title = document.createElement('h2');
  title.id = 'stock-popup-title';
  title.textContent = `Stock Details for ${stockSymbol}`;
  popup.appendChild(title);

  const stock = stocks.find(s => s.symbol === stockSymbol);
  const price = document.createElement('p');
  price.className = 'page-description';
  price.textContent = `${stock ? stock.name : stockSymbol} Â· ${formatCurrency(getStockPrice(stockSymbol))} simulated price`;
  popup.appendChild(price);

  const buyButton = document.createElement('button');
  buyButton.textContent = 'Buy Shares';
  buyButton.addEventListener('click', () => {
    buyShares(stockSymbol);
    popup.remove();
  });

  const sellButton = document.createElement('button');
  sellButton.textContent = 'Sell Shares';
  sellButton.addEventListener('click', () => {
    sellShares(stockSymbol);
    popup.remove();
  });

  const moreInfoButton = document.createElement('button');
  moreInfoButton.textContent = 'More Info';
  moreInfoButton.addEventListener('click', () => {
    const stock = stocks.find(s => s.symbol === stockSymbol);
    const stockName = stock ? stock.name : stockSymbol;
    popup.remove();
    const url = `https://www.google.com/search?q=${encodeURIComponent(stockName)} stock`;
    window.open(url, '_blank');
  });

  const closeButton = document.createElement('button');
  closeButton.textContent = 'Close';
  closeButton.addEventListener('click', () => {
    popup.remove();
  });

  popup.appendChild(buyButton);
  popup.appendChild(sellButton);
  popup.appendChild(moreInfoButton);
  popup.appendChild(closeButton);

  document.body.appendChild(popup);

  document.addEventListener('keydown', function escKeyListener(event) {
    if (event.key === 'Escape') {
      popup.remove();
      document.removeEventListener('keydown', escKeyListener);
    }
  });
}

function buyShares(stockSymbol) {
  const price = getStockPrice(stockSymbol); 
  if (balance >= price) {
    balance -= price;
    myList.push(stockSymbol);
    localStorage.setItem('balance', balance);
    localStorage.setItem('myList', JSON.stringify(myList));
    updatePortfolio();
    console.log(`Bought ${stockSymbol} for $${price}`);
  } else {
    console.log('Insufficient balance');
  }
}

function sellShares(stockSymbol) {
  const price = getStockPrice(stockSymbol);
  const index = myList.indexOf(stockSymbol);
  if (index !== -1) {
    balance += price;
    myList.splice(index, 1);
    localStorage.setItem('balance', balance);
    localStorage.setItem('myList', JSON.stringify(myList));
    updatePortfolio();
    console.log(`Sold ${stockSymbol} for $${price}`);
  } else {
    console.log('Stock not in portfolio');
  }
}

function updatePortfolio() {
  if (balanceElement) {
    balanceElement.textContent = formatCurrencyNumber(balance);
  }
  if (!myListElement) {
    return;
  }

  myListElement.replaceChildren();
  if (holdingCountElement) {
    holdingCountElement.textContent = myList.length.toString();
  }
  if (portfolioValueElement) {
    const value = myList.reduce((total, symbol) => total + getStockPrice(symbol), 0);
    portfolioValueElement.textContent = formatCurrency(value);
  }

  if (myList.length === 0) {
    const emptyState = document.createElement('li');
    emptyState.className = 'empty-state';
    emptyState.textContent = 'Your portfolio is ready when you are. Explore the market to make your first virtual trade.';
    myListElement.appendChild(emptyState);
    return;
  }

  myList.forEach(symbol => {
    const stock = stocks.find(item => item.symbol === symbol);
    const row = document.createElement('li');
    row.className = 'holding-row';

    const monogram = document.createElement('span');
    monogram.className = 'stock-monogram';
    monogram.textContent = symbol.charAt(0);
    monogram.setAttribute('aria-hidden', 'true');

    const identity = document.createElement('span');
    identity.className = 'stock-identity';
    const name = document.createElement('span');
    name.className = 'stock-name';
    name.textContent = stock ? stock.name : symbol;
    const ticker = document.createElement('span');
    ticker.className = 'stock-symbol';
    ticker.textContent = symbol;
    identity.append(name, ticker);

    const price = document.createElement('span');
    price.className = 'stock-price';
    price.textContent = formatCurrency(getStockPrice(symbol));
    row.append(monogram, identity, price);
    myListElement.appendChild(row);
  });
}

function formatCurrencyNumber(value) {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function formatCurrency(value) {
  return `$${formatCurrencyNumber(value)}`;
}

function toggleSearch() {
  if (searchInput.style.display === 'none') {
    searchInput.style.display = 'block';
    searchInput.focus();
  } else {
    searchInput.style.display = 'none';
  }
}

function getStockPrice(stockSymbol) {
  const stock = stocks.find(s => s.symbol === stockSymbol);
  return stock ? stock.price : 0;
}

function displayStockPrices() {
  stocks.forEach(stock => {
    const priceElement = document.getElementById(`price-${stock.symbol}`);
    if (priceElement) {
      priceElement.textContent = formatCurrency(stock.price);
    }
  });
}

function filterStocks() {
  const query = searchInput.value.toLowerCase();
  const filteredStocks = stocks.filter(stock => 
    stock.name.toLowerCase().includes(query) || stock.symbol.toLowerCase().includes(query)
  );

  renderStockList(filteredStocks);
  displayStockPrices();
}

