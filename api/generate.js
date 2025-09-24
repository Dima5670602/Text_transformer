const crypto = require("crypto");

const runes = ['█','▓','▒','░','▀','▄','▌','▐','▉','▊','▋','▍','▎','▏','▔','▕'];

function generateRune(text) {
  if (!text || text.trim() === "") return { error: "Texte vide" };
  const hash = crypto.createHash("md5").update(text).digest("hex");
  const hashint = parseInt(hash.substring(0, 8), 16);
  let rune = "";
  for (let i = 0; i < 9; i++) {
    const runesIndex = (Math.abs(hashint >> (i * 2))) % runes.length;
    rune += runes[runesIndex];
    if ((i+1) % 3 === 0 && i < 8) rune += "\n";
  }
  return { success: true, rune, text, hash: hash.substring(0, 8) };
}

export default function handler(req, res) {
  if (req.method === "POST") {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: "champ vide" });
    const result = generateRune(text);
    res.status(200).json(result);
  } else {
    res.status(200).json({ message: "POST /api/generate avec { text: '...' }" });
  }
}
