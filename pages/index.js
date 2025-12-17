import { useState } from "react";

export default function Home() {
  const [topic, setTopic] = useState("");
  const [essayType, setEssayType] = useState("Argumentative");
  const [schoolLevel, setSchoolLevel] = useState("High School");
  const [paragraphs, setParagraphs] = useState(5);
  const [wordCount, setWordCount] = useState(500);
  const [notes, setNotes] = useState("");
  const [essay, setEssay] = useState("");

  const generateEssay = () => {
    if (!topic) return;

    let text = `Essay Topic: ${topic}\nType: ${essayType}\nLevel: ${schoolLevel}\n\nIntroduction:\nThis ${essayType.toLowerCase()} essay is written at a ${schoolLevel} level and explains ${topic}. ${notes}\n`;

    for (let i = 1; i <= paragraphs - 2; i++) {
      text += `\nParagraph ${i}: This paragraph explains an important idea about ${topic} using clear and simple language.\n`;
    }

    text += `\nConclusion:\nIn conclusion, ${topic} is an important subject and the essay clearly explains why it matters.\n`;

    setEssay(text);
  };

  const exportPDF = () => {
    if (!essay) return;
    window.print();
  };

  return (
    <div style={{ maxWidth: 800, margin: "40px auto", fontFamily: "Arial" }}>
      <h1>AI Essay Writer Pro</h1>

      <input
        placeholder="Essay topic"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        style={{ width: "100%", marginBottom: 10 }}
      />

      <textarea
        placeholder="Extra notes or information"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        style={{ width: "100%", height: 80, marginBottom: 10 }}
      />

      <select value={essayType} onChange={(e) => setEssayType(e.target.value)}>
        <option>Argumentative</option>
        <option>Narrative</option>
        <option>Descriptive</option>
        <option>Expository</option>
      </select>

      <select value={schoolLevel} onChange={(e) => setSchoolLevel(e.target.value)}>
        <option>Middle School</option>
        <option>High School</option>
        <option>College</option>
      </select>

      <div>
        <input
          type="number"
          placeholder="Paragraphs"
          value={paragraphs}
          onChange={(e) => setParagraphs(Number(e.target.value))}
        />
        <input
          type="number"
          placeholder="Word Count"
          value={wordCount}
          onChange={(e) => setWordCount(Number(e.target.value))}
        />
      </div>

      <button onClick={generateEssay} style={{ marginTop: 10 }}>
        Generate Essay
      </button>

      <button onClick={exportPDF} style={{ marginLeft: 10 }}>
        Export PDF
      </button>

      <textarea
        value={essay}
        readOnly
        style={{ width: "100%", height: 300, marginTop: 20 }}
      />
    </div>
  );
}
