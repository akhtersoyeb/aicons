// Follow this setup guide to integrate the Deno language server with your editor:
// https://deno.land/manual/getting_started/setup_your_environment
// This enables autocomplete, go to definition, etc.

import { GoogleGenAI } from "genai";
import { createClient } from "supabase";
import { Buffer } from "node:buffer";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { prompt, image } = await req.json();
    const apiKey = Deno.env.get("GEMINI_API_KEY");

    if (!apiKey) {
      throw new Error(
        "GEMINI_API_KEY is not set. Please set it in your Supabase project secrets.",
      );
    }

    if (!prompt) {
      throw new Error("Prompt is required in the request body.");
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );

    const ai = new GoogleGenAI({ apiKey: Deno.env.get("GEMINI_API_KEY")! });

    // Prepare the prompt with image
    const promptContent = [
      { text: prompt },
      {
        inlineData: {
          mimeType: "image/png",
          data: image,
        },
      },
    ];

    // Generate content
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: promptContent,
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        const imageData = part.inlineData.data;
        if (!imageData) {
          console.error("No image data found in part");
          continue;
        }
        const mimeType = part.inlineData.mimeType || "image/png";

        // Convert base64 to buffer
        const buffer = Buffer.from(imageData, "base64");

        // Generate unique filename
        const timestamp = Date.now();
        const randomString = Math.random().toString(36).substring(7);
        const extension = mimeType.split("/")[1];
        const filename = `generated-${timestamp}-${randomString}.${extension}`;

        // Upload to Supabase Storage
        const { data: uploadData, error: uploadError } = await supabase.storage
          .from("generated-images") // Your bucket name
          .upload(filename, buffer, {
            contentType: mimeType,
            cacheControl: "3600",
            upsert: false,
          });

        if (uploadError) {
          throw new Error(`Upload failed: ${uploadError.message}`);
        }

        // Get public URL
        const { data: urlData } = supabase.storage
          .from("generated-images")
          .getPublicUrl(filename);

        return new Response(
          JSON.stringify({
            success: true,
            imageUrl: urlData.publicUrl,
            filename: filename,
            mimeType: mimeType,
          }),
          {
            status: 200,
            headers: { "Content-Type": "application/json" },
          },
        );
      }
    }

    // If no image was generated
    return new Response(
      JSON.stringify({ error: "No image generated in response" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      },
    );
  } catch (error) {
    console.error("Error generating image:", error);

    return new Response(
      JSON.stringify({
        error: "Failed to generate image",
        details: error instanceof Error ? error.message : "Unknown error",
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      },
    );
  }
});
