export default async function handler(req, res) {
  const word = req.query.word;

  if (!word) {
    return res.status(400).send("Please provide a word.");
  }

  try {
    const response = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
    );

    const data = await response.json();

    const definition = data[0].meanings[0].definitions[0].definition;
    const part = data[0].meanings[0].partOfSpeech;

    res.status(200).send(`📖 ${word} (${part}): ${definition}`);

  } catch {
    res.status(200).send("Word not found.");
  }
}
