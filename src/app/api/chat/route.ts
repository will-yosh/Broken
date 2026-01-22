import OpenAI from "openai";

export async function POST(req: Request) {
  try {
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
    const { messages, webSearch } = await req.json();

    if (webSearch) {
      // Use Responses API with web search
      const response = await openai.responses.create({
        model: "gpt-4o-mini",
        input: [
          {
            role: "system",
            content: "You are a helpful AI assistant. Be concise and helpful in your responses. When using web search results, always cite your sources with links.",
          },
          ...messages,
        ],
        tools: [{ type: "web_search_preview" }],
        stream: true,
      });

      // Create a streaming response for Responses API
      const encoder = new TextEncoder();
      const stream = new ReadableStream({
        async start(controller) {
          for await (const event of response) {
            if (event.type === "response.output_text.delta") {
              const content = event.delta || "";
              if (content) {
                controller.enqueue(encoder.encode(content));
              }
            }
          }
          controller.close();
        },
      });

      return new Response(stream, {
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "no-cache",
        },
      });
    } else {
      // Use standard Chat Completions API
      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You are a helpful AI assistant. Be concise and helpful in your responses.",
          },
          ...messages,
        ],
        stream: true,
      });

      // Create a streaming response
      const encoder = new TextEncoder();
      const stream = new ReadableStream({
        async start(controller) {
          for await (const chunk of response) {
            const content = chunk.choices[0]?.delta?.content || "";
            if (content) {
              controller.enqueue(encoder.encode(content));
            }
          }
          controller.close();
        },
      });

      return new Response(stream, {
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "no-cache",
        },
      });
    }
  } catch (error) {
    console.error("OpenAI API error:", error);
    return new Response(
      JSON.stringify({ error: "Failed to process request" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
