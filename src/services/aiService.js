
  const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
  const API_URL =  `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

  export const getAIResponse = async(messages) => {
    try{
      const contents = messages.map((msg) => ({
        role: msg.role === "assistant"? "model" : "user",
        parts: [
          {
            text: msg.content,
          },
        ],
      }));

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type" : "application/json",
        },
        body: JSON.stringify({
          contents,
        }),
      });
      if(!response.ok){
        const errorData = await response.json();

        console.log("Status:", response.status);
        console.log("Error:", errorData);

        throw new Error("Failed to fetch AI response");
      }

      const data = await response.json();
      const aiReply = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if(!aiReply){
        throw new Error("No response received from Gemini.");
      }
      return aiReply;
  } catch(err){
    throw err.message;
  }
  }



