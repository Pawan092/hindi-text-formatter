const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const trimLines = document.getElementById("trimLines");
const removeBlank = document.getElementById("removeBlank");
const paragraphs = document.getElementById("paragraphs");
const removeDuplicates = document.getElementById("removeDuplicates");
const punctuationSpacing = document.getElementById("punctuationSpacing");
const joinLines = document.getElementById("joinLines");
const count = document.getElementById("count");
const status = document.getElementById("status");

function formatText() {
  let text = inputText.value.replace(/\r\n?/g, "\n");

  if (trimLines.checked) {
    text = text.split("\n").map(line => line.trim()).join("\n");
  }

  if (removeBlank.checked) {
    text = text.replace(/\n[ \t]*\n(?:[ \t]*\n)+/g, "\n\n");
    text = text.replace(/^\s*\n+|\n+\s*$/g, "");
  }

  if (removeDuplicates.checked) {
    const seen = new Set();
    text = text.split("\n").filter(line => {
      const key = line.trim();
      if (!key) return true;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    }).join("\n");
  }

  if (punctuationSpacing.checked) {
    // Remove spaces before punctuation and ensure one space after common English punctuation.
    text = text.replace(/[ \t]+([,.;!?।])/g, "$1");
    text = text.replace(/([,;!?])(?=\S)/g, "$1 ");
    text = text.replace(/।(?=\S)/g, "। ");
    text = text.replace(/[ \t]{2,}/g, " ");
  }

  if (joinLines.checked) {
    text = text.split(/\n+/).map(part => part.trim()).filter(Boolean).join(" ");
  } else if (paragraphs.checked) {
    text = text.split(/\n+/).map(part => part.trim()).filter(Boolean).join("\n\n");
  }

  outputText.value = text;
  updateCount();
  status.textContent = "टेक्स्ट साफ़ हो गया।";
}

function updateCount() {
  count.textContent = `${outputText.value.length} अक्षर`;
}

document.getElementById("formatBtn").addEventListener("click", formatText);

document.getElementById("clearBtn").addEventListener("click", () => {
  inputText.value = "";
  outputText.value = "";
  status.textContent = "";
  updateCount();
  inputText.focus();
});

document.getElementById("copyBtn").addEventListener("click", async () => {
  if (!outputText.value) {
    status.textContent = "पहले टेक्स्ट डालकर साफ़ करें।";
    return;
  }
  try {
    await navigator.clipboard.writeText(outputText.value);
    status.textContent = "टेक्स्ट कॉपी हो गया।";
  } catch (error) {
    outputText.focus();
    outputText.select();
    status.textContent = "टेक्स्ट चुना गया है—अब Copy दबाएँ।";
  }
});

inputText.addEventListener("input", () => { status.textContent = ""; });
