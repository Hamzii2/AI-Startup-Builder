async function generateIdea() {

    const idea = document.getElementById("idea").value;
    const result = document.getElementById("result");

    if (idea.trim() === "") {
        result.innerHTML = "⚠️ Please enter a startup idea first.";
        return;
    }

    result.innerHTML = "🤖 AI is thinking...";

    try {
        const response = await fetch("/api/generate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                idea: idea
            })
        });

        const data = await response.json();

        result.innerHTML = `
            <h2>🚀 Startup Plan</h2>
            <br>
            ${data.result}
        `;

    } catch (error) {
        result.innerHTML = "❌ Something went wrong. Try again.";
        console.log(error);
    }
    }
