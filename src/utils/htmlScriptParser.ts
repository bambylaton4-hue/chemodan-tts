import { ProjectScript, TakeItem } from "../types/voiceover";

export function parseVoiceoverHtml(htmlSource: string): ProjectScript | null {
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlSource, "text/html");
  const articles = Array.from(doc.querySelectorAll("article"));

  if (articles.length === 0) {
    return null;
  }

  const title =
    doc.querySelector("h1")?.textContent?.trim() || "Imported Voiceover Script";
  const subtitle =
    doc.querySelector("body > p")?.textContent?.trim() ||
    `${articles.length} takes`;

  const asideParagraphs = Array.from(doc.querySelectorAll("aside p")).map(
    (p) => p.textContent?.trim() || ""
  );
  const setupInstructions = asideParagraphs[0] || "";
  const editingNotes = asideParagraphs.slice(1).join(" ");

  let globalDirections = "";
  const takes: TakeItem[] = [];

  articles.forEach((article, idx) => {
    const heading =
      article.querySelector("h2")?.textContent?.trim() ||
      `Take ${String(idx + 1).padStart(2, "0")}`;
    const metaText = article.querySelector("small")?.textContent?.trim() || "";
    const sceneMatch = metaText.match(/Scene\s*\d+/i);
    const scene = sceneMatch ? sceneMatch[0] : `Scene ${idx + 1}`;

    const textareas = Array.from(article.querySelectorAll("textarea"));
    const fullPrompt = textareas[0]?.value || textareas[0]?.textContent || "";
    const transcriptOnly =
      textareas[1]?.value || textareas[1]?.textContent || "";

    let parsedGlobal = "";
    let takeDirection = "";
    let transcript = transcriptOnly.trim();

    if (fullPrompt.includes("TRANSCRIPT")) {
      const [beforeTranscript, afterTranscript] =
        fullPrompt.split(/\nTRANSCRIPT\n/);
      if (!transcript && afterTranscript) {
        transcript = afterTranscript.trim();
      }
      if (beforeTranscript.includes("THIS TAKE")) {
        const [globalPart, thisTakePart] =
          beforeTranscript.split(/\nTHIS TAKE\n/);
        parsedGlobal = globalPart.trim();
        takeDirection = thisTakePart.trim();
      } else {
        parsedGlobal = beforeTranscript.trim();
      }
    } else if (!transcript) {
      transcript = fullPrompt.trim();
    }

    if (!globalDirections && parsedGlobal) {
      globalDirections = parsedGlobal;
    }

    takes.push({
      id: `custom-take-${String(idx + 1).padStart(2, "0")}`,
      number: idx + 1,
      label: heading,
      scene,
      takeDirection,
      transcript,
    });
  });

  return {
    title,
    subtitle,
    language: "en-US",
    setupInstructions,
    editingNotes,
    globalDirections,
    takes,
  };
}
