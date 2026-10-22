/* ========== EXTRA TOPICS ==========
   QX(question, [4 options], correct index, explanation, hint, code snippet)
   hint and code are optional. Add  img: "images/pic.png"  to a question to use your own image. */
const QX = (q, options, answer, explain, hint, code) => ({ q, options, answer, explain, hint, code });

QUIZ_BANK.push(
  {
    id: "python",
    title: "Python",
    description: "Syntax, data types and loops",
    questions: [
      QX("Which function prints text to the screen?", ["echo()", "print()", "console.log()", "printf()"], 1, "print() outputs values to the console.", "It is the simplest name you can think of."),
      QX("What does this code print?", ["<class 'list'>", "<class 'array'>", "list", "[]"], 0, "type() returns the class of an object. [] is a list.", "Square brackets make this type.", "print(type([]))"),
      QX("Which keyword defines a function?", ["func", "function", "def", "fn"], 2, "Python uses def to define functions.", "It is short for 'define'."),
      QX("What is the output?", ["5", "6", "7", "Error"], 1, "len() counts characters. 'Python' has 6.", "Count the letters.", "print(len(\"Python\"))"),
      QX("Which collection type is immutable (cannot be changed)?", ["list", "dict", "tuple", "set"], 2, "A tuple cannot be modified after it is created.", "It uses round brackets ( )."),
      QX("What does this loop print?", ["1 2 3", "0 1 2", "0 1 2 3", "1 2"], 1, "range(3) gives 0, 1, 2. Counting starts at 0.", "Python counts from zero.", "for i in range(3):\n    print(i)"),
    ],
  },
  {
    id: "csharp",
    title: "C#",
    description: ".NET basics and object-oriented code",
    questions: [
      QX("Which method is the entry point of a C# console program?", ["Start()", "Main()", "Run()", "Init()"], 1, "Execution begins at Main().", "It is the 'main' thing."),
      QX("Which type stores whole numbers?", ["string", "bool", "int", "double"], 2, "int holds 32-bit whole numbers.", "Short for 'integer'."),
      QX("Which statement writes a line to the console?", ["print(\"Hi\");", "Console.WriteLine(\"Hi\");", "System.out.println(\"Hi\");", "echo \"Hi\";"], 1, "Console.WriteLine() prints text and a new line.", "It belongs to the Console class."),
      QX("What is the file extension of a C# source file?", [".cpp", ".net", ".cs", ".csharp"], 2, "C# files end with .cs.", "Two letters."),
      QX("Which keyword creates a new object?", ["make", "new", "create", "init"], 1, "new allocates and constructs an object.", "A 3-letter word meaning 'fresh'."),
      QX("What does this code print?", ["1", "2", "3", "Error"], 1, "Length returns the number of characters. \"Hi\" has 2.", "Count the characters.", "string s = \"Hi\";\nConsole.WriteLine(s.Length);"),
    ],
  },
  {
    id: "sql",
    title: "SQL",
    description: "Querying and managing databases",
    questions: [
      QX("Which statement retrieves data from a table?", ["GET", "SELECT", "FETCH", "OPEN"], 1, "SELECT reads rows from a table.", "It 'picks' the data you want."),
      QX("Which clause filters rows?", ["WHERE", "ORDER BY", "GROUP", "FROM"], 0, "WHERE keeps only rows that match a condition.", "Think: 'where is the data that...'"),
      QX("What does this query return?", ["All columns", "The number of rows", "The first row", "The table name"], 1, "COUNT(*) counts rows.", "It counts something.", "SELECT COUNT(*) FROM Students;"),
      QX("Which command removes a whole table?", ["DELETE", "TRUNCATE", "DROP TABLE", "REMOVE"], 2, "DROP TABLE deletes the table and its data. DELETE only removes rows.", "It makes the table fall away completely."),
      QX("Which JOIN returns only rows that match in both tables?", ["INNER JOIN", "LEFT JOIN", "CROSS JOIN", "UNION"], 0, "INNER JOIN keeps matching rows only.", "Think 'inside' the overlap."),
      QX("Which clause sorts the result?", ["SORT", "ORDER BY", "GROUP BY", "ARRANGE"], 1, "ORDER BY sorts results ascending (ASC) or descending (DESC).", "Two words, starts with O."),
    ],
  },
  {
    id: "cyber",
    title: "Cyber Security",
    description: "Attacks, defences and safe habits",
    questions: [
      QX("What does two-factor authentication (2FA) add?", ["A second proof of identity", "A faster login", "A bigger password", "Free antivirus"], 0, "2FA asks for something extra, like a code from your phone.", "Two proofs, not one."),
      QX("Which attack uses input like this in a login box?", ["Phishing", "SQL injection", "DDoS", "Ransomware"], 1, "SQL injection tricks the database into running attacker-written SQL.", "It abuses a database language.", "' OR '1'='1"),
      QX("Which malware locks your files and demands payment?", ["Spyware", "Adware", "Ransomware", "Worm"], 2, "Ransomware encrypts files until a ransom is paid.", "The name says what they ask for."),
      QX("What does HTTPS add compared with HTTP?", ["Faster speed", "Encryption (TLS)", "More images", "Free hosting"], 1, "HTTPS encrypts traffic between browser and server.", "The extra 'S' means secure."),
      QX("What is a brute-force attack?", ["Guessing many passwords until one works", "Sending fake emails", "Stealing a laptop", "Overloading a server"], 0, "Brute force tries combinations repeatedly.", "Strength through repetition, not cleverness."),
      QX("What is the best way to handle many accounts?", ["Reuse one password", "Unique passwords in a password manager", "Write them on a sticky note", "Use your birthday"], 1, "A password manager makes unique strong passwords easy.", "One tool remembers everything for you."),
    ],
  }
);
