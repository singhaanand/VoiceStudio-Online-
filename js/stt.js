const output = document.getElementById("output");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const language = document.getElementById("language");
const copyBtn = document.getElementById("copy");
const clearBtn = document.getElementById("clear");
const downloadBtn = document.getElementById("download");

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

if (!SpeechRecognition) {
  alert("Speech Recognition is not supported in this browser.");
  throw new Error("Speech Recognition not supported");
}

const recognition = new SpeechRecognition();

recognition.continuous = true;
recognition.interimResults = true;
recognition.maxAlternatives = 1;

let finalTranscript = "";

// Start Recording
startBtn.addEventListener("click", () => {
  finalTranscript = "";
  output.value = "";

  recognition.lang = language.value;
  recognition.start();

  startBtn.innerHTML = "🎙 Listening...";
  startBtn.disabled = true;
});

// Stop Recording
stopBtn.addEventListener("click", () => {
  recognition.stop();
});

// Speech Result
recognition.onresult = (event) => {
  let interimTranscript = "";

  for (let i = event.resultIndex; i < event.results.length; i++) {
    const transcript = event.results[i][0].transcript;

    if (event.results[i].isFinal) {
      finalTranscript += transcript + " ";
    } else {
      interimTranscript += transcript;
    }
  }

  output.value = finalTranscript + interimTranscript;
};

// Recording End
recognition.onend = () => {
  startBtn.innerHTML = "🎙 Start Recording";
  startBtn.disabled = false;
};

// Error
recognition.onerror = (event) => {
  console.error("Speech Recognition Error:", event.error);

  switch (event.error) {
    case "network":
      alert("Network Error: Browser Speech Service is unavailable.");
      break;

    case "not-allowed":
      alert("Please allow microphone permission.");
      break;

    case "no-speech":
      alert("No speech detected. Try speaking louder.");
      break;

    case "audio-capture":
      alert("Microphone not detected.");
      break;

    default:
      alert("Speech Error: " + event.error);
  }
};

// Copy
copyBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(output.value);
  alert("Copied!");
});

// Clear
clearBtn.addEventListener("click", () => {
  output.value = "";
  finalTranscript = "";
});

// Download
downloadBtn.addEventListener("click", () => {
  const blob = new Blob([output.value], {
    type: "text/plain"
  });

  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "speech.txt";
  link.click();

  URL.revokeObjectURL(link.href);
});