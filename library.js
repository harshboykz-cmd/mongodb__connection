const connectDB = require('./db');
const Book = require('./models/Book');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const ask = (q) => new Promise(resolve => rl.question(q, resolve));

async function addBook() {
  const title    = await ask('Title: ');
  const author   = await ask('Author: ');
  const price    = Number(await ask('Price: '));
  const quantity = Number(await ask('Quantity: '));

  try {
    const book = await Book.create({ title, author, price, quantity });
    console.log('Saved:', book.title);
  } catch (err) {
    console.log('✗ Error:', err.message);
  }
}

async function listBooks() {
  const books = await Book.find();

  if (books.length === 0) {
    console.log('No books yet.');
    return;
  }

  books.forEach(b => {
    console.log(`[${b._id}] ${b.title} by ${b.author} — $${b.price} (qty: ${b.quantity})`);
  });
}

async function main() {
  await connectDB();

  let running = true;

  while (running) {
    console.log('\n1. Add Book   2. List Books   3. Exit');

    const choice = await ask('Choose: ');

    switch (choice) {
      case '1':
        await addBook();
        break;
      case '2':
        await listBooks();
        break;
      case '3':
        running = false;
        rl.close();
        break;
      default:
        console.log('Invalid choice.');
    }
  }
}

main();