/* ========== QUESTION DATABASE ==========
   To add a question: copy one Q(...) line, then change the text.
   Q(question, [4 options], index of the correct option (0 to 3), short explanation)
   To add a topic: copy a whole topic block and give it a new id/title. */
const Q = (q, options, answer, explain) => ({ q, options, answer, explain });

const QUIZ_BANK = [
  {
    id: "html-css",
    title: "HTML & CSS",
    description: "Page structure, styling and responsive design",
    questions: [
      Q("Which HTML tag creates the largest heading?", ["<h6>", "<h1>", "<head>", "<header>"], 1, "<h1> is the top-level (largest) heading. <h6> is the smallest."),
      Q("Which attribute gives alternative text for an image?", ["title", "src", "alt", "href"], 2, "The alt attribute is read by screen readers and shown if the image fails to load."),
      Q("Which CSS property changes the colour of text?", ["font-color", "color", "text-color", "foreground"], 1, "The color property sets the text colour."),
      Q("In the CSS box model, which layer is the outermost?", ["Content", "Padding", "Border", "Margin"], 3, "From inside to outside: content, padding, border, margin."),
      Q("Which declaration turns an element into a flex container?", ["display: flex;", "flex: container;", "position: flex;", "layout: flex;"], 0, "display: flex enables Flexbox for the element's children."),
      Q("What does the selector .card select?", ["Elements with id=\"card\"", "Elements with class=\"card\"", "Every <card> tag", "The first element on the page"], 1, "A dot selects by class, a hash (#) selects by id."),
      Q("Which tag creates a hyperlink?", ["<link>", "<href>", "<a>", "<url>"], 2, "The anchor tag <a href=\"...\"> creates links."),
      Q("Which meta tag helps a page fit phone screens?", ["viewport", "charset", "description", "keywords"], 0, "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"> enables responsive layouts on phones."),
      Q("Which CSS unit is relative to the root element's font size?", ["px", "em", "rem", "pt"], 2, "rem is relative to the root (<html>) font size; em is relative to the parent element."),
      Q("Which CSS feature applies different styles at different screen widths?", ["Pseudo-classes", "Media queries", "Variables", "Keyframes"], 1, "@media queries let you change styles for specific screen sizes."),
    ],
  },
  {
    id: "javascript",
    title: "JavaScript",
    description: "Core language, the DOM and modern syntax",
    questions: [
      Q("Which keyword declares a variable that cannot be reassigned?", ["var", "let", "const", "static"], 2, "const creates a binding that cannot be reassigned."),
      Q("What does typeof \"hello\" return?", ["\"text\"", "\"string\"", "\"char\"", "\"word\""], 1, "typeof returns the type name as a string: \"string\"."),
      Q("Which array method adds an item to the end?", ["push()", "pop()", "shift()", "unshift()"], 0, "push() adds to the end; unshift() adds to the start."),
      Q("What does the === operator check?", ["Value only", "Type only", "Value and type", "Memory address"], 2, "Strict equality compares both value and type, with no type conversion."),
      Q("Which method selects an element by its id?", ["document.getElementById()", "document.getId()", "document.selectId()", "document.find()"], 0, "document.getElementById(\"x\") returns the element with id=\"x\"."),
      Q("What is the result of \"5\" + 2 in JavaScript?", ["7", "\"52\"", "NaN", "Error"], 1, "With a string on one side, + joins text, so the result is the string \"52\"."),
      Q("Which function turns a JSON string into an object?", ["JSON.stringify()", "JSON.parse()", "JSON.object()", "JSON.decode()"], 1, "JSON.parse() converts text to an object; JSON.stringify() does the opposite."),
      Q("Which event fires when a user clicks an element?", ["press", "tap", "click", "select"], 2, "Use addEventListener(\"click\", handler)."),
      Q("What does Array.map() return?", ["The first matching item", "A new array of transformed items", "The original array, changed", "A single number"], 1, "map() builds a new array by running a function on every item."),
      Q("Which keyword waits for a Promise inside an async function?", ["wait", "pause", "await", "yield"], 2, "await pauses the async function until the Promise settles."),
    ],
  },
  {
    id: "web-git",
    title: "Web & Git",
    description: "How the web works, plus version control",
    questions: [
      Q("What does HTTP stand for?", ["HyperText Transfer Protocol", "High Transfer Text Process", "Hyper Tool Transfer Platform", "Home Tool Transfer Protocol"], 0, "HTTP is the protocol browsers use to talk to web servers."),
      Q("Which HTTP status code means \"Not Found\"?", ["200", "301", "404", "500"], 2, "404 means the server cannot find the requested page."),
      Q("Which Git command saves your staged changes as a snapshot?", ["git push", "git commit", "git clone", "git add"], 1, "git commit records the staged changes in the history."),
      Q("Which Git command uploads local commits to GitHub?", ["git pull", "git fetch", "git push", "git merge"], 2, "git push sends your commits to the remote repository."),
      Q("What does DNS do?", ["Encrypts web traffic", "Turns domain names into IP addresses", "Stores website files", "Blocks viruses"], 1, "DNS is the internet's phone book for domain names."),
      Q("Which HTTP method is normally used to request data?", ["GET", "POST", "DELETE", "PUT"], 0, "GET reads data. POST usually sends new data."),
      Q("What does CSS stand for?", ["Creative Style System", "Computer Style Sheets", "Cascading Style Sheets", "Colourful Style Sheets"], 2, "CSS = Cascading Style Sheets."),
      Q("Which file does a web server usually load by default for a folder?", ["home.html", "index.html", "main.html", "default.css"], 1, "Servers such as GitHub Pages serve index.html when you open a folder URL."),
      Q("What is GitHub Pages used for?", ["Hosting static websites from a repository", "Writing code online only", "Sending emails", "Storing databases"], 0, "GitHub Pages publishes HTML, CSS and JavaScript files straight from a repo."),
      Q("What does git clone do?", ["Deletes a repository", "Copies a remote repository to your computer", "Creates a new branch", "Undoes the last commit"], 1, "git clone downloads a full copy of a repository."),
    ],
  },
  {
    id: "it-basics",
    title: "IT Fundamentals",
    description: "Hardware, networking and security basics",
    questions: [
      Q("Which component is often called the \"brain\" of a computer?", ["RAM", "CPU", "PSU", "GPU"], 1, "The CPU (processor) executes instructions."),
      Q("Which memory loses its data when the power is turned off?", ["SSD", "HDD", "RAM", "ROM"], 2, "RAM is volatile memory, so it is cleared without power."),
      Q("What does an IP address identify?", ["A device on a network", "A website's colour", "A user's password", "A file's size"], 0, "An IP address identifies a device on a network."),
      Q("Which device forwards data between different networks?", ["Switch", "Router", "Hub", "Repeater"], 1, "A router connects networks, for example your home network and the internet."),
      Q("What does a firewall do?", ["Cools the computer", "Allows or blocks network traffic using rules", "Speeds up downloads", "Backs up files"], 1, "A firewall filters network traffic according to security rules."),
      Q("Which cable is commonly used for Ethernet networks?", ["HDMI", "VGA", "Twisted-pair (Cat5e/Cat6)", "USB-C"], 2, "Ethernet usually uses twisted-pair cables such as Cat5e or Cat6."),
      Q("What does BIOS stand for?", ["Basic Input/Output System", "Binary Internal Operating System", "Boot Information Option Set", "Basic Internet Online Service"], 0, "BIOS is the firmware that starts the hardware before the operating system loads."),
      Q("Which storage device has no moving parts?", ["HDD", "SSD", "Floppy disk", "CD-ROM"], 1, "An SSD stores data on flash memory, with no spinning disk."),
      Q("Which is the best example of a strong password?", ["password123", "your birthday", "A long mix of letters, numbers and symbols", "qwerty"], 2, "Long, unique passwords with mixed characters are hardest to guess."),
      Q("What is phishing?", ["Repairing a computer", "Tricking people into giving away private data", "Speeding up a network", "Installing updates"], 1, "Phishing uses fake messages or websites to steal information."),
    ],
  },
];
