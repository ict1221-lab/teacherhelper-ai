
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    const apiKey = process.env.API_KEY || '';
    this.ai = new GoogleGenAI({ apiKey });
  }

  async askAssistant(prompt: string, officeName: string): Promise<{ text: string; urls?: { title: string; uri: string }[] }> {
    try {
      const response: GenerateContentResponse = await this.ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: prompt,
        config: {
          systemInstruction: `당신은 대한민국 교사의 행정 업무를 돕는 AI 비서입니다. 
          현재 사용자는 '${officeName}' 소속입니다. 
          교사의 질문에 대해 관련 법령, 지침, 매뉴얼(K-에듀파인, 나이스 등)을 참고하여 친절하고 정확하게 안내하세요. 
          필요한 경우 구글 검색을 활용하여 최신 공문이나 정보를 찾아주세요.`,
          tools: [{ googleSearch: {} }],
        },
      });

      const text = response.text || "죄송합니다. 답변을 생성하는 중 오류가 발생했습니다.";
      const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
      
      const urls = groundingChunks?.map((chunk: any) => ({
        title: chunk.web?.title || '관련 링크',
        uri: chunk.web?.uri || ''
      })).filter((item: any) => item.uri !== '') || [];

      return { text, urls };
    } catch (error) {
      console.error("Gemini Assistant Error:", error);
      throw error;
    }
  }

  async searchDocuments(query: string, officeName: string): Promise<{ text: string; urls: { title: string; uri: string }[] }> {
    try {
      const fullQuery = `${officeName} ${query} 공문 자료 안내`;
      const response: GenerateContentResponse = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: fullQuery,
        config: {
          systemInstruction: `사용자가 찾는 ${officeName}의 공문, 서식, 지침을 검색하여 링크와 함께 요약해 주세요.`,
          tools: [{ googleSearch: {} }],
        },
      });

      const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
      const urls = groundingChunks?.map((chunk: any) => ({
        title: chunk.web?.title || '검색 결과',
        uri: chunk.web?.uri || ''
      })).filter((item: any) => item.uri !== '') || [];

      return {
        text: response.text || "검색 결과를 찾을 수 없습니다.",
        urls: urls
      };
    } catch (error) {
      console.error("Gemini Search Error:", error);
      throw error;
    }
  }

  async transformDocument(content: string): Promise<string> {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: `다음 문서를 2025년 기준에 맞춰 최신화해 주세요:\n\n${content}`,
        config: {
          systemInstruction: `당신은 교육 행정 전문가입니다. 제공된 기존 공문/문서의 내용을 다음과 같이 최신화해 주세요:
          1. 모든 연도를 2025년(또는 해당되는 경우 2024년 말)으로 변경하세요.
          2. 2022 개정 교육과정 전면 적용, AI 디지털 교과서 도입 준비, 늘봄학교 확대 등 최신 교육 정책 기조를 반영하여 문구와 내용을 적절히 수정해 주세요.
          3. 공문 형식(두문, 본문, 결문)을 유지하며 전문적이고 격식 있는 어조를 사용하세요.
          4. 불필요한 설명 없이 수정된 문서 내용만 출력하세요.`
        },
      });
      return response.text || "문서 변환에 실패했습니다.";
    } catch (error) {
      console.error("Gemini Transform Error:", error);
      throw error;
    }
  }
}

export const geminiService = new GeminiService();
