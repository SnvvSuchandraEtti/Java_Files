<p align="center">
  <img src="assets/hero-banner.svg" alt="Java Practice Field Guide — 34 Interactive Coursework Programs" width="100%" />
</p>

# Java Practice Field Guide (`Java_Files`)

**Type:** Learning Series & Coursework Explorer · Java + HTML/CSS/JS

An interactive, zero-dependency offline browser for **34 Java practice programs** covering core syntax, classes, OOP & inheritance, strings, Swing GUIs (including chess piece sprites), console apps, and JDBC database connections.

## Screenshots

| Field Guide Desktop (1440px) | Mobile (375px) |
| :---: | :---: |
| ![Java Field Guide Desktop](screenshots/java-guide-1440.png) | ![Java Field Guide Mobile](screenshots/java-guide-375.png) |

## Topic Breakdown (Indexed from `java/`)

| Category | Count | Highlights |
| :--- | :---: | :--- |
| Core Syntax & Classes | 15 | Constructors, method overloading, jagged arrays, sample classes |
| Swing & GUI | 8 | `ChessGameDemo.java` (with 12 piece PNG sprites), `ComboBox.java`, `SimpleGUI.java` |
| OOP & Inheritance | 6 | `Abstract.java`, `inheritance.java`, `DetailsOfTheEmployees.java` |
| JDBC & Database | 2 | `DbConnection.java` (env-var sanitized), `StudentDatabaseApp.java` |
| Strings & Chars | 2 | `StringBufferExamples.java`, `StringComparision.java` |
| Console Apps | 1 | `BankAccount.java` |

## Security Note

`java/DbConnection.java` previously contained a hardcoded local MySQL sample password literal. On the `upgrade` branch, it now reads `DB_URL`, `DB_USER`, and `DB_PASSWORD` from environment variables (original file remains recoverable under tag `original-before-upgrade`).

## Features

- Search across filenames, paths, topics, and Java source code.
- Filter by category chips or toggle **Runnable `main()` only**.
- One-click source copy and exact `javac` / `java` compile command copy.
- Progress tracker marking reviewed exercises in `localStorage`.
- Dark / light theme toggle and gallery preview of the included Swing & Chess PNG assets.

## Project Structure

```text
Java_Files/
├── index.html          # Offline Java Practice Field Guide shell
├── styles.css          # Warm parchment / slate / copper design system
├── app.js              # Search, topic filter, review tracker & copy actions
├── programs.js         # Auto-indexed catalog of all 34 .java files
├── favicon.svg         # Custom Java cup favicon
├── screenshots/        # Browser QA captures (1440px & 375px)
└── java/               # Original 34 Java programs & GUI/Chess PNG assets
```

## Run Locally

Open `index.html` directly in any browser (zero build step), or compile any individual program with a JDK:

```bash
javac "java/BankAccount.java"
java -cp "java" BankAccount
```

## Known Notes

- Programs are standalone coursework exercises rather than a single unified application.
- `java/JFrame.java` shares a name with `javax.swing.JFrame`; compile files individually to avoid class shadowing.
