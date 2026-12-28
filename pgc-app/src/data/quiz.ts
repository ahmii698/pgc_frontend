const q = (text: string, options: string[], answer: number) => ({ q: text, options, answer });

export const quizzes = {
  "Web Development": [
    q("HTML ka full form kya hai?", ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyper Transfer Main Language"], 0),
    q("Styling ke liye kya use hota hai?", ["HTML", "CSS", "SQL", "PHP"], 1),
    q("Sab se bara heading tag?", ["<h6>", "<head>", "<h1>", "<big>"], 2),
    q("Link banane ka tag?", ["<link>", "<href>", "<url>", "<a>"], 3),
    q("JavaScript mein constant?", ["var", "const", "let", "fix"], 1),
    q("React ka state hook?", ["useState", "useData", "useValue", "useStore"], 0),
    q("Data lene ki SQL command?", ["GET", "OPEN", "SELECT", "FETCH"], 2),
    q("Laravel kis language ka framework hai?", ["Python", "PHP", "Java", "Ruby"], 1),
    q("Page not found ka status code?", ["200", "500", "301", "404"], 3),
    q("Text ka rang kis property se badalta hai?", ["color", "font-color", "text-style", "background"], 0),
  ],
  "Cyber Security": [
    q("Phishing kya hai?", ["Dhoke se info lena", "Network tez karna", "Data backup", "Virus scan"], 0),
    q("Sab se mazboot password?", ["123456", "ahmed123", "T9#vq!Lm2$x", "password"], 2),
    q("HTTPS mein S ka matlab?", ["Server", "Secure", "System", "Simple"], 1),
    q("Firewall ka kaam?", ["Traffic filter karna", "Files delete karna", "Screen saaf karna", "Battery bachana"], 0),
    q("2FA kya hai?", ["Do passwords save karna", "Do emails banana", "Do qadam ki verification", "Do devices band karna"], 2),
    q("Ransomware kya karta hai?", ["Speed barhata hai", "Files lock karke paise maangta hai", "Update karta hai", "Backup banata hai"], 1),
    q("SQL injection se bachne ka tareeqa?", ["Prepared statements", "Bara font", "Zyada images", "Dark theme"], 0),
    q("VPN kya karta hai?", ["Virus banata hai", "RAM barhata hai", "Connection encrypt karta hai", "Screen record karta hai"], 2),
    q("Passwords database mein kaise rakhte hain?", ["Plain text", "Hashed", "Screenshot", "Excel"], 1),
    q("DDoS attack ka maqsad?", ["Service band karna", "Password yaad rakhna", "Data compress karna", "Design banana"], 0),
  ],
  "Graphic Design": [
    q("Print ke liye color mode?", ["RGB", "CMYK", "HEX", "HSL"], 1),
    q("Screen ke liye color mode?", ["RGB", "CMYK", "Pantone", "Grayscale"], 0),
    q("Logo ke liye behtar format?", ["JPG", "GIF", "SVG", "BMP"], 2),
    q("Transparent background wala format?", ["JPG", "PNG", "MP4", "TXT"], 1),
    q("Vector design ka software?", ["Illustrator", "Excel", "Notepad", "VLC"], 0),
    q("Typography kis ke baare mein hai?", ["Videos", "Sound", "Fonts aur text", "Database"], 2),
    q("Kerning kya hai?", ["Rang badalna", "Do letters ke darmiyan fasla", "Image kaatna", "File save karna"], 1),
    q("Print ki aam resolution?", ["300 DPI", "10 DPI", "30 DPI", "5 DPI"], 0),
    q("Primary light colors?", ["Red, Yellow, White", "Black, White, Grey", "Red, Green, Blue", "Pink, Brown, Cyan"], 2),
    q("White space ka faida?", ["File bari hoti hai", "Design saaf aur readable hota hai", "Rang mit jate hain", "Koi faida nahi"], 1),
  ],
};

export type Skill = keyof typeof quizzes;