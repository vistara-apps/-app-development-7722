import { useState, useCallback } from 'react';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.VITE_OPENAI_API_KEY || 'your-api-key-here',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export function useArtGeneration() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState(null);

  const generateArt = useCallback(async (emotion, style) => {
    setIsGenerating(true);
    setError(null);

    try {
      // Create a detailed prompt based on emotion and style
      const stylePrompts = {
        'Vibrant Abstract': 'vibrant abstract art with bold colors, dynamic shapes, and energetic composition',
        'Minimalist Sketch': 'minimalist sketch with clean lines, simple forms, and elegant simplicity',
        'Surreal Dreamscape': 'surreal dreamscape with imaginative and otherworldly elements, fantasy aesthetics',
        'Digital Glitch': 'digital glitch art with cyberpunk aesthetics, tech-inspired elements, and data visualization'
      };

      const prompt = `Create a ${stylePrompts[style] || 'abstract digital art'} that visually represents the emotion of ${emotion}. The artwork should capture the essence and feeling of ${emotion} through color, form, and composition. High quality, artistic, detailed.`;

      // For demo purposes, we'll use a placeholder image service
      // In production, you would integrate with actual AI image generation
      const mockImageUrl = `https://picsum.photos/512/512?random=${Date.now()}`;
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      const artwork = {
        id: Date.now(),
        emotion,
        style,
        imageUrl: mockImageUrl,
        prompt,
        createdAt: new Date().toISOString(),
        isNft: false
      };

      setIsGenerating(false);
      return artwork;

    } catch (err) {
      setError(err.message);
      setIsGenerating(false);
      throw err;
    }
  }, []);

  return {
    generateArt,
    isGenerating,
    error
  };
}