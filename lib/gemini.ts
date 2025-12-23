import { supabase } from "./supabaseClient";

export interface GenerateImageResponse {
  success?: boolean;
  image_base64?: string;
  imageUrl?: string;
  filename?: string;
  mime_type?: string;
  error?: string;
}

export const generateImage = async (
  prompt: string,
  imageBase64?: string,
): Promise<GenerateImageResponse> => {
  try {
    const { data, error } = await supabase.functions.invoke(
      "gemini-image-gen",
      {
        body: { prompt, image: imageBase64 },
      },
    );

    if (error) {
      console.error("Supabase Function Error:", error);
      return { error: error.message };
    }

    return data as GenerateImageResponse;
  } catch (err: any) {
    console.error("Unexpected Error calling gemini-image-gen:", err);
    return { error: err.message || "An unexpected error occurred" };
  }
};
