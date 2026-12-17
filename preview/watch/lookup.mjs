const smallNumbers = [
  "", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine",
  "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen",
  "seventeen", "eighteen", "nineteen",
];
const tens = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
const numbers = new Map();
for (let i = 1; i < 200; i++) {
  const n = i % 100;
  const words = n < 20 ? smallNumbers[n] : tens[Math.floor(n / 10)] + " " + smallNumbers[n % 10];
  numbers.set(((i >= 100 ? "one hundred " : "") + words).trim(), i);
}

function numberOf(value) {
  const text = value.trim().replace(/^one hundred and /, "one hundred ");
  return /^\d{1,3}$/.test(text) ? Number(text) : numbers.get(text);
}

function normalizeBook(text) {
  return text.toLowerCase()
    .replace(/^(first|i|1st)\s+/, "1 ")
    .replace(/^(second|ii|2nd)\s+/, "2 ")
    .replace(/^(third|iii|3rd)\s+/, "3 ")
    .replace(/^([123])([a-z])/, "$1 $2")
    .replace(/^ps(?:alms?)?\b/, "psalms")
    .replace(/^(?:song of songs|solomon['’]?s song)\b/, "song of solomon");
}

// Speech engines can return either "John 3:16" or "John three sixteen".
// Only the caller's KJV catalog can supply a book name. Verse bounds are
// checked against the chapter at lookup time.
export function parseReference(input, books) {
  if (typeof input !== "string" || input.length > 200) return null;
  const text = normalizeBook(input.toLowerCase()
    .replace(/[,.]/g, " ").replace(/\s+/g, " ").trim()
    .replace(/^(?:please )?(?:(?:turn|go|open|take me) to |open |read |look up )?(?:the book of )?/, "")
    .replace(/([a-z])(\d)/g, "$1 $2"));
  const book = books.find(name => text.startsWith(normalizeBook(name) + " "));
  if (!book) return null;

  const reference = text.slice(normalizeBook(book).length).trim()
    .replace(/^chapter /, "")
    .replace(/\s+verses?\s+/, ":")
    .replace(/\s+(?:through|to)\s+(?:verse )?/, "-")
    .replace(/(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)-(?=[a-z])/g, "$1 ");
  const range = reference.split(/[-–—]/);
  const parts = range[0].trim().split(":");
  if (range.length > 2 || parts.length > 2) return null;

  let chapter = numberOf(parts[0]);
  let verse = parts.length === 2 ? numberOf(parts[1]) : 1;
  if (parts.length === 1) {
    if (chapter && range.length === 2) return null;
    if (!chapter) {
      // With no explicit divider, match two complete spoken numbers.
      const words = parts[0].split(" ");
      for (let i = 1; i < words.length; i++) {
        chapter = numberOf(words.slice(0, i).join(" "));
        verse = numberOf(words.slice(i).join(" "));
        if (chapter && verse) break;
      }
    }
  }
  const endVerse = range.length === 2 ? numberOf(range[1]) : verse;
  if (!chapter || !verse || !endVerse || endVerse < verse) return null;
  return { book, chapter, verse, endVerse };
}
