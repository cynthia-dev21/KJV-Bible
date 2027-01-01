const oldTestament = [
  { name: "Genesis", chapters: 50 }, { name: "Exodus", chapters: 40 },
  { name: "Leviticus", chapters: 27 }, { name: "Numbers", chapters: 36 },
  { name: "Deuteronomy", chapters: 34 }, { name: "Joshua", chapters: 24 },
  { name: "Judges", chapters: 21 }, { name: "Ruth", chapters: 4 },
  { name: "1 Samuel", chapters: 31 }, { name: "2 Samuel", chapters: 24 },
  { name: "1 Kings", chapters: 22 }, { name: "2 Kings", chapters: 25 },
  { name: "1 Chronicles", chapters: 29 }, { name: "2 Chronicles", chapters: 36 },
  { name: "Ezra", chapters: 10 }, {name: "Nehemiah", chapters: 13 },
  { name: "Esther", chapters: 10 }, { name: "Job", chapters: 42 },
  { name: "Psalms", chapters: 150 }, { name: "Proverbs", chapters: 31 },
  { name: "Ecclesiastes", chapters: 12 }, { name: "Song of Solomon", chapters: 8 },
  { name: "Isaiah", chapters: 66 }, { name: "Jeremiah", chapters: 52 },
  { name:"Lamentations", chapters: 5 }, { name: "Ezekiel", chapters: 48 },
  { name: "Daniel", chapters: 12 }, { name: "Hosea", chapters: 14 },
  { name: "Joel", chapters: 3 }, { name: "Amos", chapters: 9 },
  { name: "Obadiah", chapters: 1 }, { name: "Jonah", chapters: 4 },
  { name: "Micah", chapters: 7 }, { name: "Nahum", chapters: 3 },
  { name: "Habakkuk", chapters: 3 }, {name: "Zephaniah", chapters: 3 },
  { name: "Haggai", chapters: 2 }, { name: "Zechariah", chapters: 14 },
  { name: "Malachi", chapters: 4 }
];

const newTestament = [
  { name: "Matthew", chapters: 28 }, { name: "Mark", chapters: 16 },
  { name: "Luke", chapters: 24 }, { name: "John", chapters: 21 },
  { name: "Acts", chapters: 28 }, { name: "Romans", chapters: 16 },
  { name: "1 Corinthians", chapters: 16 }, { name: "2 Corinthians", chapters: 13 },
  { name: "Galatians", chapters: 6 }, { name: "Ephesians", chapters: 6 },
  { name: "Philippians", chapters: 4 }, { name: "Colossians", chapters: 4 },
  { name: "1 Thessalonians", chapters: 5 }, { name: "2 Thessalonians", chapters: 3 },
  { name: "1 Timothy", chapters: 6 }, { name: "2 Timothy", chapters: 4 },
  { name: "Titus", chapters: 3 }, { name: "Philemon", chapters: 1 },
  { name: "Hebrews", chapters: 13 }, { name: "James", chapters: 5 },
  { name: "1 Peter", chapters: 5 }, { name: "2 Peter", chapters: 3 },
  { name: "1 John", chapters: 5 }, { name: "2 John", chapters: 1 },
  { name: "3 John", chapters: 1 }, { name: "Jude", chapters: 1 },
  { name: "Revelation", chapters: 22 }
];

const oldBtn = document.getElementById("oldBtn");
const newBtn = document.getElementById("newBtn");
const booklist = document.getElementById("booklist");
const homeScreen = document.getElementById("homeScreen");
const chapterScreen = document.getElementById("chapterScreen");
const chapterTitle = document.getElementById("chapterTitle");
const backBtn = document.getElementById("backBtn");
const chapterGrid = document.getElementById("chapterGrid");
const readerScreen = document.getElementById("readerScreen");
const readerTitle = document.getElementById("readerTitle");
const readerBackBtn = document.getElementById("readerBackBtn");
const verseList = document.getElementById("verseList");
const prevChapterBtn = document.getElementById("prevChapterBtn");
const nextChapterBtn = document.getElementById("nextChapterBtn");
const menuBtn = document.getElementById("menuBtn");
const sideMenu = document.getElementById("sideMenu");
const overlay = document.getElementById("overlay");
const menuHome = document.getElementById("menuHome");

let currentBook = null;
let currentChapter = 1;

const chapterToggle = document.getElementById("chapterToggle");
const chapterDropdown = document.getElementById("chapterDropdown");
const allBooks = oldTestament.concat(newTestament);

function showBooks(list) {
  booklist.innerHTML = "";
  list.forEach(function (book) {
    const box = document.createElement("div");
    box.className = "book";
    const word = book.chapters === 1 ? "chapter" : "chapters";
    box.innerHTML = `<h3>${book.name}</h3><p>${book.chapters} ${word}</p>`;
    box.addEventListener("click", function (){
      openBook(book);
    });
    booklist.appendChild(box);    
  });
}

oldBtn.addEventListener("click", function () {
  oldBtn.classList.add("active");
  newBtn.classList.remove("active");
  showBooks(oldTestament);
});

newBtn.addEventListener("click", function () {
  newBtn.classList.add("active");
  oldBtn.classList.remove("active");
  showBooks(newTestament);
});

function buildChapters(total) {
  chapterGrid.innerHTML="";
  for (let i = 1; i <= total; i++) {
    const cell = document.createElement("div");
    cell.className = "chapter";
    cell.textContent = i;
    cell.addEventListener("click", function () {
      openChapter(i);
    });
    chapterGrid.appendChild(cell);
  }
}

function openBook(book) {
  currentBook = book;
  chapterTitle.textContent = book.name;
  buildChapters(book.chapters);
  homeScreen.classList.add("hidden");
  chapterScreen.classList.remove("hidden");
}

backBtn.addEventListener("click", function () {
  chapterScreen.classList.add("hidden");
  homeScreen.classList.remove("hidden");
});

function showVerses(verses) {
  verseList.innerHTML = "";
  verses.forEach(function (text, index) {
    const key = currentBook.name + " " + currentChapter + ":" + (index + 1);
    const row = document.createElement("div");
    row.innerHTML = `<span class="verse-num">${index + 1}</span><p class="verse-text">${text}</p><span class="verse-marks"></span>`;
    paintVerse(row, key);
    row.addEventListener("click", function () {
      openSheet(row, key);
    });
    verseList.appendChild(row);
  });
}

function openChapter(number) {
  currentChapter = number;
  readerTitle.textContent = currentBook.name + " " + number;
  showVerses(KJV[currentBook.name][number - 1]);

  const position = allBooks.indexOf(currentBook);
  prevChapterBtn.disabled = position === 0;
  nextChapterBtn.disabled = position === allBooks.length - 1;

  chapterDropdown.classList.add("hidden");
  window.scrollTo(0, 0);
  chapterScreen.classList.add("hidden");
  readerScreen.classList.remove("hidden");
}

function goToBook(book, number) {
  currentBook = book;
  chapterTitle.textContent = book.name;
  buildChapters(book.chapters);
  openChapter(number);
}

nextChapterBtn.addEventListener("click", function () {
  const position = allBooks.indexOf(currentBook);
    goToBook(allBooks[position + 1], 1);
});

prevChapterBtn.addEventListener("click", function () {
    const position = allBooks.indexOf(currentBook);
    goToBook(allBooks[position - 1], 1);
});

function buildDropdown() {
  chapterDropdown.innerHTML = ""
  for (let i = 1; i <= currentBook.chapters; i++) {
    const cell = document.createElement("div");
    cell.className = i === currentChapter ? "chapter current" : "chapter";
    cell.textContent = i;
    cell.addEventListener("click", function () {
      openChapter(i);
    });
    chapterDropdown.appendChild(cell);
  }
}

chapterToggle.addEventListener("click", function () {
  buildDropdown();
  chapterDropdown.classList.toggle("hidden");
});

document.addEventListener("click", function (event) {
  if (!event.target.closest(".chapter-toggle, .chapter-dropdown")) {
    chapterDropdown.classList.add("hidden");
  }
});

readerBackBtn.addEventListener("click", function () {
  readerScreen.classList.add("hidden");
  chapterScreen.classList.remove("hidden");
});

function openMenu() {
  sideMenu.classList.add("open");
  overlay.classList.add("open");
}

function closeMenu() {
  sideMenu.classList.remove("open");
  overlay.classList.remove("open");
}

menuBtn.addEventListener("click", openMenu);
overlay.addEventListener("click", closeMenu);

menuHome.addEventListener("click", function () {
  closeMenu();
  readerScreen.classList.add("hidden");
  chapterScreen.classList.add("hidden");
  homeScreen.classList.remove("hidden");
});

const splash = document.getElementById("splash");

setTimeout(function () {
  splash.classList.add("fade-out");
}, 2000);

setTimeout(function () {
  splash.remove();
}, 2600);

document.querySelectorAll(".menu-open").forEach(function (btn) {
  btn.addEventListener("click", openMenu);
});

document.addEventListener("touchstart", function () {}, { passive: true });

const darkToggle = document.getElementById("darkToggle");

if (localStorage.getItem("darkMode") === "on") {
  document.body.classList.add("dark");
}

darkToggle.addEventListener("click", function () {
  const isDark = document.body.classList.toggle("dark");
  localStorage.setItem("darkMode", isDark ? "on" : "off");
});

const verseSheet = document.getElementById("verseSheet");
const sheetTitle = document.getElementById("sheetTitle");
const favBtn = document.getElementById("favBtn");
const markBtn = document.getElementById("markBtn");
const noteBox = document.getElementById("noteBox");
const noteSave = document.getElementById("noteSave");
const verseData = JSON.parse(localStorage.getItem("verseData")) || {};
const icons = {
  favourite: `<span class="fav-mark">${document.querySelector("#menuFav .menu-icon").outerHTML}</span>`,
  bookmark: document.querySelector("#menuMarks .menu-icon").outerHTML,
  note: document.querySelector("#menuNotes .menu-icon").outerHTML
};
let selectedRow = null;
let selectedKey = "";

function paintVerse(row, key) {
  const saved = verseData[key] || {};
  row.className = "verse";
  if (saved.colour) {
    row.classList.add("highlight", saved.colour);
  }
  row.querySelector(".verse-marks").innerHTML =
    (saved.favourite ? icons.favourite : "") + (saved.bookmark ? icons.bookmark : "") + (saved.note ? icons.note : "");
}

function openSheet(row, key) {
  closeSheet();
  selectedRow = row;
  selectedKey = key;
  row.classList.add("selected");
  sheetTitle.textContent = key;
  updateButtons();
  noteBox.value = (verseData[key] || {}).note || "";
  verseSheet.classList.add("open");
}

function closeSheet() {
  verseSheet.classList.remove("open");
  if (selectedRow) {
    selectedRow.classList.remove("selected");
  }
}

function updateButtons() {
  const saved = verseData[selectedKey] || {};
  favBtn.classList.toggle("on", Boolean(saved.favourite));
  markBtn.classList.toggle("on", Boolean(saved.bookmark));
}

function saveVerse(name, value) {
  const saved = verseData[selectedKey] || {};
  saved[name] = saved[name] === value ? "" : value;
  verseData[selectedKey] = saved;
  localStorage.setItem("verseData", JSON.stringify(verseData));
  paintVerse(selectedRow, selectedKey);
  selectedRow.classList.add("selected");
  updateButtons();
}

document.querySelectorAll(".colour").forEach(function (btn) {
  btn.addEventListener("click", function () {
    saveVerse("colour", btn.dataset.colour);
  });
});

favBtn.addEventListener("click", function () {
  saveVerse("favourite", true);
});

markBtn.addEventListener("click", function () {
  saveVerse("bookmark", true);
});

document.getElementById("sheetClose").addEventListener("click", closeSheet);

document.addEventListener("click", function (event) {
  if (!event.target.closest(".verse, .verse-sheet")) {
    closeSheet();
  }
});

noteSave.addEventListener("click", function () {
  const saved = verseData[selectedKey] || {};
  saved.note = noteBox.value.trim();
  verseData[selectedKey] = saved;
  localStorage.setItem("verseData", JSON.stringify(verseData));
  paintVerse(selectedRow, selectedKey);
  selectedRow.classList.add("selected");
  noteSave.textContent = "Saved ✓";
  setTimeout(function () {
    noteSave.textContent = "Save note";
  }, 1500);
});

document.getElementById("noteDelete").addEventListener("click", function () {
  noteBox.value = "";
  noteSave.click();
});

const savedScreen = document.getElementById("savedScreen");
const savedTitle = document.getElementById("savedTitle");
const savedList = document.getElementById("savedList");

function openSaved(title, name) {
  savedTitle.textContent = title;
  savedList.innerHTML = "";

  Object.keys(verseData).forEach(function (key) {
    if (!verseData[key][name]) {
      return;
    }
    const space = key.lastIndexOf(" ");
    const bookName = key.slice(0, space);
    const numbers = key.slice(space + 1).split(":");
    const chapter = Number(numbers[0]);
    const verse = Number(numbers[1]);

    const card = document.createElement("div");
    card.className = "saved-card";
    card.innerHTML = `<strong>${key}</strong><p>${KJV[bookName][chapter - 1][verse - 1]}</p>`;

    if (name === "note") {
      const note = document.createElement("p");
      note.className = "saved-note";
      note.textContent = verseData[key].note;
      note.insertAdjacentHTML("afterbegin", icons.note);
      card.appendChild(note);
    }

    card.addEventListener("click", function () {
      goToVerse(bookName, chapter, verse);
    });
    savedList.appendChild(card);
  });

  if (savedList.innerHTML === "") {
    savedList.innerHTML = `<div class="empty"><span class="empty-icon">${icons[name]}</span>Nothing saved here yet</div>`;
  }

  homeScreen.classList.add("hidden");
  chapterScreen.classList.add("hidden");
  readerScreen.classList.add("hidden");
  savedScreen.classList.remove("hidden");
  closeMenu();
  window.scrollTo(0, 0);
}

function goToVerse(bookName, chapter, verse) {
  const book = allBooks.find(function (item) {
    return item.name === bookName;
  });
  savedScreen.classList.add("hidden");
  goToBook(book, chapter);
  const row = verseList.children[verse - 1];
  row.scrollIntoView({ block: "center" });
  row.classList.add("flash");
}

document.getElementById("menuFav").addEventListener("click", function () {
  openSaved("Favourites", "favourite");
});

document.getElementById("menuMarks").addEventListener("click", function () {
  openSaved("Bookmarks", "bookmark");
});

document.getElementById("menuNotes").addEventListener("click", function () {
  openSaved("Notes", "note");
});

document.getElementById("savedBackBtn").addEventListener("click", function () {
  savedScreen.classList.add("hidden");
  homeScreen.classList.remove("hidden");
});

document.getElementById("menuHome").addEventListener("click", function () {
  savedScreen.classList.add("hidden");
});

const searchScreen = document.getElementById("searchScreen");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

function openSearch() {
  homeScreen.classList.add("hidden");
  chapterScreen.classList.add("hidden");
  readerScreen.classList.add("hidden");
  savedScreen.classList.add("hidden");
  searchScreen.classList.remove("hidden");
  closeMenu();
  searchInput.focus();
}

function addResult(title, text, action) {
  const card = document.createElement("div");
  card.className = "saved-card";
  card.innerHTML = `<strong>${title}</strong><p>${text}</p>`;
  card.addEventListener("click", function () {
    searchScreen.classList.add("hidden");
    action();
  });
  searchResults.appendChild(card);
}

function runSearch() {
  const words = searchInput.value.trim().toLowerCase();
  searchResults.innerHTML = "";
  if (words.length < 2) {
    return;
  }

  const count = document.createElement("p");
  count.className = "result-count";
  searchResults.appendChild(count);
  let found = 0;

  allBooks.forEach(function (book) {
    if (book.name.toLowerCase().includes(words)) {
      addResult(book.name, book.chapters + " chapters", function () {
        openBook(book);
      });
    }
  });

  allBooks.forEach(function (book) {
    KJV[book.name].forEach(function (verses, c) {
      verses.forEach(function (text, v) {
        const key = book.name + " " + (c + 1) + ":" + (v + 1);
        if (text.toLowerCase().includes(words) || key.toLowerCase() === words) {
          found = found + 1;
          if (found <= 100) {
            addResult(key, text, function () {
              goToVerse(book.name, c + 1, v + 1);
            });
          }
        }
      });
    });
  });

  count.textContent = found + (found === 1 ? " verse" : " verses") + " found" + (found > 100 ? ", showing the first 100" : "");
}

searchInput.addEventListener("input", runSearch);
document.getElementById("searchBtn").addEventListener("click", openSearch);
document.getElementById("menuSearch").addEventListener("click", openSearch);

document.getElementById("searchBackBtn").addEventListener("click", function () {
  searchScreen.classList.add("hidden");
  homeScreen.classList.remove("hidden");
});

["menuHome", "menuFav", "menuMarks", "menuNotes"].forEach(function (id) {
  document.getElementById(id).addEventListener("click", function () {
    searchScreen.classList.add("hidden");
  });
});

const settingScreen = document.getElementById("settingScreen");
const clearBtn = document.getElementById("clearBtn");

function setupChoice(boxId, variable, saveName, startValue) {
  const buttons = document.querySelectorAll("#" + boxId + " button");

  function apply(value) {
    document.documentElement.style.setProperty(variable, value);
    localStorage.setItem(saveName, value);
    buttons.forEach(function (btn) {
      btn.classList.toggle("on", btn.dataset.value === value);
    });
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      apply(btn.dataset.value);
    });
  });

  apply(localStorage.getItem(saveName) || startValue);
}

setupChoice("sizeChoices", "--verse-size", "verseSize", "18px");
setupChoice("fontChoices", "--verse-font", "verseFont", "Arial, sans-serif");

clearBtn.addEventListener("click", function () {
  if (confirm("Delete all your highlights, favourites, bookmarks and notes? This can't be undone.")) {
    Object.keys(verseData).forEach(function (key) {
      delete verseData[key];
    });
    localStorage.removeItem("verseData");
    clearBtn.textContent = "Cleared ✓";
    setTimeout(function () {
      clearBtn.textContent = "Clear my data";
    }, 1500);
  }
});

document.getElementById("menuSetting").addEventListener("click", function () {
  homeScreen.classList.add("hidden");
  chapterScreen.classList.add("hidden");
  readerScreen.classList.add("hidden");
  savedScreen.classList.add("hidden");
  searchScreen.classList.add("hidden");
  settingScreen.classList.remove("hidden");
  closeMenu();
  window.scrollTo(0, 0);
});

document.getElementById("settingBackBtn").addEventListener("click", function () {
  settingScreen.classList.add("hidden");
  homeScreen.classList.remove("hidden");
});

["menuHome", "menuFav", "menuMarks", "menuNotes", "menuSearch"].forEach(function (id) {
  document.getElementById(id).addEventListener("click", function () {
    settingScreen.classList.add("hidden");
  });
});

const privacyScreen = document.getElementById("privacyScreen");

document.getElementById("menuPrivacy").addEventListener("click", function () {
  homeScreen.classList.add("hidden");
  chapterScreen.classList.add("hidden");
  readerScreen.classList.add("hidden");
  savedScreen.classList.add("hidden");
  searchScreen.classList.add("hidden");
  settingScreen.classList.add("hidden");
  privacyScreen.classList.remove("hidden");
  closeMenu();
  window.scrollTo(0, 0);
});

document.getElementById("privacyBackBtn").addEventListener("click", function () {
  privacyScreen.classList.add("hidden");
  homeScreen.classList.remove("hidden");
});

["menuHome", "menuFav", "menuMarks", "menuNotes", "menuSearch", "menuSetting"].forEach(function (id) {
  document.getElementById(id).addEventListener("click", function () {
    privacyScreen.classList.add("hidden");
  });
});

showBooks(oldTestament);

if ("serviceWorker" in navigator && location.hostname !== "127.0.0.1") {
  navigator.serviceWorker.register("sw.js");
  navigator.serviceWorker.ready.then(function () {
    document.getElementById("offlineStatus").textContent = "Ready to use offline ✓";
  });
}