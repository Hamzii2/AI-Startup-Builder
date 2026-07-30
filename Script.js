function generateIdea() {

    const idea = document.getElementById("idea").value;
    const result = document.getElementById("result");

    if (idea.trim() === "") {
        result.innerHTML = "⚠️ Please enter a startup idea first.";
        return;
    }

    result.innerHTML = `
        <h2>🚀 Startup Analysis</h2>
        <br>

        <strong>Business Idea:</strong><br>
        ${idea}

        <br><br>

        <strong>💡 Possible Name:</strong><br>
        Nova ${idea.split(" ")[0]} Labs

        <br><br>

        <strong>🎯 Target Users:</strong><br>
        People who need solutions related to this problem.

        <br><br>

        <strong>💰 Revenue Model:</strong><br>
        Subscription plans, premium features, and partnerships.

        <br><br>

        <strong>📈 Growth Strategy:</strong><br>
        Build a community, use social media, and improve with user feedback.
    `;
}
