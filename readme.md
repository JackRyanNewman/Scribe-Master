# Egyptian Hieroglyph Flashcard Trainer (Vue.js)

This is an interactive **flashcard application** for learning Egyptian hieroglyphs. Built with **Vue.js**, it allows users to manage multiple decks of hieroglyphs, track progress, and navigate through flashcards efficiently. The app supports **multi-type decks** (uni-literal, bi-literal, and tri-literal hieroglyphs), custom file loading, and various keyboard and mouse shortcuts for fast learning.  

---

## Features

### Deck Management
- **Predefined decks:** Uni-Literal (`UNI`), Bi-Literal (`BI`), and Tri-literal (`TRI`) hieroglyphs.  
- **Custom decks:** Load decks from JSON files.  
- **Move symbols between decks:** Add individual symbols, add all, remove all, or filter by type.  
- **Shuffle and sort decks:** Shuffle the active deck randomly or sort by transliteration.  
- **Reset progress:** Reset all flashcards’ status for repeated practice.

### Flashcard Functionality
- **Reveal symbols:** Toggle visibility of the transliteration for each card.  
- **Mark as correct or wrong:** Track learning progress for each symbol.  
- **Navigate flashcards:** Move forward/backward, jump to first/last card.  
- **Deck status tracking:** Automatically updates correct/wrong counters.  

### Keyboard Shortcuts
- **Space / PageDown:** Reveal the symbol.  
- **Arrow Left / Right:** Navigate previous/next card.  
- **Arrow Up / Down:** Mark current card as correct or wrong.  
- **Ctrl + Click:** Mark as correct/wrong using mouse clicks.  
- **Shift + Click:** Jump to first or last card using mouse clicks.  
- **Tab:** Reset current card’s status.  

### Mouse Controls
- **Left Click:** Previous card  
- **Right Click:** Next card  
- **Middle Click:** Reveal symbol  
- **Ctrl + Click / Shift + Click:** Special combined actions for fast navigation and marking  

### File Management
- **Load JSON decks:** Import custom sets of hieroglyph symbols.  
- **Download current deck:** Export your current deck progress to a JSON file.  

### Tooltips & UI
- Tooltips are re-initialized on updates to provide user guidance.  
- Event handling ensures smooth keyboard and mouse interactions.

---

## How to Use & Future Improvements

### How to Use
- Open the app in a web browser.
- Select a deck type (UNI, BI, TRI) from the dropdown.
- Navigate through flashcards using keyboard or mouse.
- Mark symbols as correct/wrong to track learning.
- Shuffle, sort, or reset the deck as needed.
- Import or export decks using JSON files for custom content.

### Future Improvements
- Add support for spaced repetition algorithms.
- Include audio pronunciations for hieroglyphs.
- Enhance UI with responsive mobile support.
- Port to electron and packaged it for a future classs