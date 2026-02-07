
// Assuming you have an array of trades objects

var trades = [
  {id: 1, symbol: 'AAPL', profit: 150, date: '2026-01-15'}, 
  {id: 2, symbol: 'GOOGL', profit: -50, date: '2026-01-20'},
  {id: 3, symbol: 'MSFT', profit: 200, date: '2026-01-25'},
  {id: 4, symbol: 'TSLA', profit: -100, date: '2026-02-15'},
  {id: 5, symbol: 'AMZN', profit: 75, date: '2026-01-27'}
];

function getProfitableTradesLastMonth(trades) {
  var now = new Date();
  var oneMonthAgo = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());
  
  var profitableTrades = [];
  
  for (var i = 0; i < trades.length; i++) {
    var trade = trades[i];
    var tradeDate = new Date(trade.date);
    var isProfitable = trade.profit > 0;
    var isWithinLastMonth = tradeDate >= oneMonthAgo && tradeDate <= now;
    
    if (isProfitable && isWithinLastMonth) {
      profitableTrades.push(trade);
    }
  }
  
  return profitableTrades;
}

// Usage 
var profitableTrades = getProfitableTradesLastMonth(trades);

console.log('Profitable trades in the last month: ');
for (var i = 0; i < profitableTrades.length; i++) {
  var trade = profitableTrades[i];
  console.log(trade.symbol + ': $' + trade.profit + ' on ' + trade.date);
}
