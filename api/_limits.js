// Every limit on opening rooms and challenges, and on rematches, in one place. The server enforces them; the page only shows the wait.
// A person is their player id when they send a token, otherwise their IP address.
module.exports={
  room:{perMin:3,perHour:20,open:2,openMins:10}, // open: rooms waiting for a guest at once; one nobody joins stops counting after openMins
  challenge:{perHour:10,perDay:30},
  rematch:{secs:60,max:5}, // the Rematch button's time after a match, and how many rematches the same two players get in a row
};
