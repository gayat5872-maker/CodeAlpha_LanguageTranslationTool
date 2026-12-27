async function translateText() {
    const text = document.getElementById("inputText").value;
    const source = document.getElementById("sourceLang").value;
    const target = document.getElementById("targetLang").value;
    const output = document.getElementById("outputText");

    if (text.trim() === "") {
        alert("Please enter some text!");
        return;
    }

    if (source === target) {
        alert("Please select different languages!");
        return;
    }

    output.value = "Translating...";

    try {
        const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${source}&tl=${target}&dt=t&q=${encodeURIComponent(text)}`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Translation API failed");
        }

        const data = await response.json();

        const translatedText = data[0]
            .map(item => item[0])
            .join("");

        output.value = translatedText || "Translation not available.";

    } catch (error) {
        console.error("Translation Error:", error);
        output.value = "Translation failed. Please try again.";
    }
}

function copyText() {
    const output = document.getElementById("outputText");

    if (output.value.trim() === "") {
        alert("No text to copy!");
        return;
    }

    output.select();
    output.setSelectionRange(0, 99999);

    try {
        const success = document.execCommand("copy");

        if (success) {
            alert("Text copied successfully!");
        } else {
            alert("Unable to copy text.");
        }
    } catch (error) {
        alert("Copy failed. Please try again.");
    }
}

function clearText() {
    document.getElementById("inputText").value = "";
    document.getElementById("outputText").value = "";
}

console.log("JavaScript Connected Successfully");





