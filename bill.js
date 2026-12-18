// bill.js: ანგარიშის ტექსტის რიცხვად გადაყვანა, გაყოფა, ნაშთი და შემოწმებები

const billText = "127.80";
const friends = 4;
const wallet = 50;

const bill = Number(billText);
const isValidBill = bill === bill; // ან Number.isNaN(bill) არ გვჭირდება, თუ პირდაპირ რიცხვს ვაკვირდებით

// მთელი წილი თითოეულზე (დამრგვალების გარეშე, მთელ რიცხვამდე)
const rawShare = bill / friends;
const remainder = bill % friends;
const wholeShare = (bill - remainder) / friends;

const isEvenFriends = friends % 2 === 0;
const canPayWithWallet = wallet >= bill && bill > 0;
const isLargeBillOrManyFriends = bill > 100 || friends >= 4;

console.log("Bill:", bill);
console.log("Whole share per friend:", wholeShare);
console.log("Remainder:", remainder);
console.log("Even friends count:", isEvenFriends);
console.log("Can pay with wallet:", canPayWithWallet);
console.log("Large bill or many friends:", isLargeBillOrManyFriends);

console.log(Number("ten"));
// კომენტარი: Number("ten") აბრუნებს NaN-ს (Not-a-Number), რადგან "ten" არ წარმოადგენს ვალიდურ რიცხვით ფორმატს.