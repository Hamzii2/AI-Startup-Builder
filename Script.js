function generateIdea() {

    const idea = document.getElementById("idea").value;
    const result = document.getElementById("result");

    if (idea.trim() === "") {
        result.innerHTML = "⚠️ Please enter a startup idea first.";
        return;
    }

    result.innerHTML = "🤖 AI is analyzing your startup idea...";

    setTimeout(() => {

        result.innerHTML = `
        <h2>🚀 Startup Analysis</h2>

        <br>
        <strong>Idea:</strong><br>
        ${idea}

        <br><br>
        <strong>Company Name:</strong><br>
        NovaTech Solutions

        <br><br>
        <strong>Problem Solved:</strong><br>
        This startup helps people solve problems faster using technology.

        <br><br>
        <strong>Business Model:</strong><br>
        Subscription + premium services.

        <br><br>
        <strong>Future Vision:</strong><br>
        Scale globally and become a technology company.
        `;

    }, 2000);
}
