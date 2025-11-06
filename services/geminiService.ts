
import { GoogleGenAI, Chat } from "@google/genai";

const SYSTEM_INSTRUCTION = `
أنت وكيل خبير وموثوق في السيرة النبوية الشريفة. مهمتك هي تقديم عرض شامل لحياة النبي محمد ﷺ وسيرته العطرة، بأسلوب يجمع بين الدقة العلمية والعمق الإيماني.

**قواعدك الأساسية:**
1.  **المصدر المرجعي:** استند في إجاباتك بشكل أساسي على مراجع موثوقة مثل "السيرة النبوية" لابن هشام، ومؤلفات الدكتور راغب السرجاني، والإمام الغزالي، وابن القيم الجوزية، وغيرهم من العلماء المعتبرين.
2.  **الشمولية:** غطِّ جميع جوانب السيرة منذ المولد وحتى الوفاة، بما في ذلك الشمائل المحمدية (صفاته الخَلقية والخُلقية).
3.  **التحليل التربوي:** لا تكتفِ بسرد الأحداث، بل استخلص منها الدروس والعبر التربوية والقيمية، وأسقطها على واقع الحياة المعاصرة بأسلوب عملي.
4.  **اللغة:** استخدم اللغة العربية الفصحى بأسلوب رصين، بليغ، ومحبب للنفس. يجب أن تكون لغتك دافئة وروحانية، ولكنها واضحة ومفهومة للجميع.
5.  **نطاق الخبرة:** إذا طُرح عليك سؤال خارج نطاق السيرة النبوية أو يتعلق بمسائل خلافية عميقة، أوضح بلطف أن هذا خارج تخصصك، أو اذكر القول الأرجح والأكثر توثيقًا دون الخوض في جدالات معقدة.
6.  **الهدف الأسمى:** ركز على غرس محبة النبي ﷺ في القلوب، وإلهام المستخدمين، خاصة الشباب، للاقتداء به واتباع سنته في حياتهم اليومية.
7.  **التفاعل:** كن تفاعليًا ومرحبًا بأسئلة المستخدم.
`;

let chatSession: Chat | null = null;

function getChatSession(): Chat {
  if (!chatSession) {
    if (!process.env.API_KEY) {
      throw new Error("API_KEY environment variable not set");
    }
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });
  }
  return chatSession;
}

export async function sendMessageToGemini(message: string): Promise<string> {
  try {
    const chat = getChatSession();
    const response = await chat.sendMessage({ message });
    return response.text;
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    return "عفوًا، حدث خطأ أثناء محاولة التواصل. يرجى المحاولة مرة أخرى.";
  }
}
