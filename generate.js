export default async function handler(req, res) {

    const { idea } = req.body;

    const response = await fetch(
        "https://api.openai.com/v1/chat/completions",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
            },
            body: JSON.stringify({
                model: "gpt-4.1-mini",
                messages: [
                    {
                        role: "user",
                        content: `Create a startup plan for this idea: ${idea}`
                    }
                ]
            })
        }
    );

    const data = await response.json();

    res.status(200).json({
        result: data.choices[0].message.content
    });
          }
