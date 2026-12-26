/* BIT Semester 1. B(unit, question, CORRECT, wrong1, wrong2, wrong3, explanation, code)
   The app shuffles the options, so always write the correct one first. */
const B = (unit, q, a, b, c, d, explain, code) => ({ unit, q, options: [a, b, c, d], answer: 0, explain, code });
const bit = (id, title, paper, questions) => QUIZ_BANK.push({ id, title, paper, bit: true, description: "BIT Semester 1", questions });

bit("it1206", "IT1206 Computer Systems", 40, [
  B("Introduction", "In the Von Neumann model, where are instructions and data kept?", "In the same memory", "In two separate memories", "Only in registers", "Only on disk", "Instructions and data share one memory."),
  B("Data representation", "What is decimal 25 in binary?", "11001", "10011", "11010", "10101", "16 + 8 + 1 = 25."),
  B("Data representation", "What is -5 in 8-bit two's complement?", "11111011", "10000101", "11111010", "00000101", "Invert 00000101 and add 1."),
  B("Data representation", "What is hexadecimal 2F in decimal?", "47", "32", "215", "45", "2 × 16 + 15 = 47."),
  B("Boolean algebra", "Which is a universal gate?", "NAND", "AND", "OR", "XOR", "Any circuit can be built using only NAND (or only NOR)."),
  B("Boolean algebra", "Simplify A + A·B", "A", "B", "A·B", "A + B", "Absorption law."),
  B("Logic circuits", "Which circuit selects one of several inputs as its output?", "Multiplexer", "Decoder", "Adder", "Flip-flop", "Select lines choose the input."),
  B("Logic circuits", "How many select lines does an 8-to-1 multiplexer need?", "3", "2", "4", "8", "2³ = 8."),
  B("CPU organization", "Which register holds the address of the next instruction?", "Program counter", "Instruction register", "Accumulator", "Memory data register", "The PC points to the next instruction."),
  B("Storage", "Which of these is volatile?", "SRAM", "ROM", "Flash memory", "SSD", "SRAM loses its data without power."),
  B("Networks", "Which device forwards packets between different networks?", "Router", "Switch", "Bridge", "Network interface card", "Routers work between networks."),
  B("Troubleshooting", "When does POST run?", "When the computer is powered on", "When it shuts down", "When a driver is installed", "During a backup", "Power-On Self-Test checks hardware at start-up."),
]);

bit("it1406", "IT1406 Programming (Java)", 40, [
  B("Java basics", "What does the Java compiler produce?", "Bytecode", "Native machine code", "Source code", "Assembly code", "The JVM runs the bytecode."),
  B("Data types", "How many bits is a Java int?", "32", "8", "16", "64", "int is always 32-bit."),
  B("Operators", "What is printed?", "3", "3.5", "4", "Compile error", "Integer division drops the fraction.", "int x = 7 / 2;\nSystem.out.println(x);"),
  B("Operators", "What is printed?", "12", "11", "10", "13", "i++ gives 5 (i becomes 6), ++i gives 7.", "int i = 5;\nSystem.out.println(i++ + ++i);"),
  B("Control statements", "What is printed?", "7", "10", "6", "3", "1 + 2 + 4, since 3 is skipped.", "int s = 0;\nfor (int i = 1; i < 5; i++) {\n  if (i == 3) continue;\n  s += i;\n}\nSystem.out.println(s);"),
  B("Arrays", "What is printed?", "0", "null", "1", "Compile error", "int array elements default to 0.", "int[] a = new int[3];\nSystem.out.println(a[1]);"),
  B("Object orientation", "Which keyword makes a class inherit another class?", "extends", "implements", "inherits", "super", "implements is for interfaces."),
  B("Object orientation", "Which modifier limits a member to its own class?", "private", "protected", "public", "static", "private is visible only inside the class."),
  B("Object orientation", "A static method belongs to:", "The class itself", "Each object", "The package only", "The interface only", "It can be called without creating an object."),
  B("Strings", "What is printed?", "false true", "true true", "false false", "true false", "== compares references, equals compares content.", "String a = new String(\"x\");\nString b = new String(\"x\");\nSystem.out.println((a == b) + \" \" + a.equals(b));"),
  B("Exceptions", "Which block runs whether or not an exception occurs?", "finally", "catch", "throw", "throws", "finally is used for clean-up."),
  B("Exceptions", "What does reading a[3] throw when a has length 3?", "ArrayIndexOutOfBoundsException", "NullPointerException", "ArithmeticException", "ClassCastException", "Valid indexes are 0 to 2."),
]);

bit("it1506", "IT1506 Fundamentals of Maths", 20, [
  B("Arithmetic", "2 + 3 × 4² − 10 ÷ 2 = ?", "45", "35", "75", "20", "2 + 48 − 5."),
  B("Arithmetic", "2/3 + 1/4 = ?", "11/12", "3/7", "3/12", "5/6", "8/12 + 3/12."),
  B("Arithmetic", "HCF of 36 and 48?", "12", "6", "18", "144", "12 is the largest common factor."),
  B("Arithmetic", "LCM of 12 and 18?", "36", "6", "72", "216", "36 is the smallest common multiple."),
  B("Algebra", "Factorise x² − 5x + 6", "(x − 2)(x − 3)", "(x + 2)(x + 3)", "(x − 1)(x − 6)", "(x + 1)(x − 6)", "−2 and −3 add to −5, multiply to 6."),
  B("Equations", "Solve 3x − 7 = 11", "6", "4/3", "18", "5", "3x = 18."),
  B("Equations", "Solve x + y = 10, x − y = 4", "x = 7, y = 3", "x = 3, y = 7", "x = 6, y = 4", "x = 8, y = 2", "Add the equations: 2x = 14."),
  B("Inequalities", "Solve −2x > 6", "x < −3", "x > −3", "x > 3", "x < 3", "Dividing by a negative flips the sign."),
  B("Graphs", "Gradient of the line through (1, 2) and (3, 8)?", "3", "2", "6", "1/3", "(8 − 2) / (3 − 1)."),
  B("Measurement", "π/3 radians in degrees?", "60°", "30°", "90°", "120°", "π = 180°."),
  B("Trigonometry", "A right triangle has shorter sides 5 and 12. The hypotenuse is:", "13", "17", "15", "√119", "√(25 + 144)."),
  B("Percentages", "Rs. 800 increased by 15% is:", "Rs. 920", "Rs. 815", "Rs. 900", "Rs. 1200", "800 × 1.15."),
]);
