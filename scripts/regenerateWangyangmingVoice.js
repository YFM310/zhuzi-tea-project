import dotenv from "dotenv";
dotenv.config();

const API_KEY = process.env.DASHSCOPE_TTS_API_KEY || process.env.DASHSCOPE_API_KEY;

const voiceConfig = {
  preferred_name: "wangyangming_young_action_voice",
  voice_prompt: "青年男性声线，清亮、温和、干净，语速中等偏慢，情绪稳定但不老成。像一位很会倾听的行动派学长，声音有少年感和内在力量，不催促、不说教，但会让人从纠结里慢慢清醒起来。语气真诚、柔和、坚定，适合鼓励用户面对内心判断、做出选择、迈出行动。整体要年轻化，有亲近感，有一点现代播客嘉宾的自然交流感，不要像古代先生，也不要太严肃。",
  preview_text: "你心里其实已经有一点答案了。别急着把人生想完整，先做一小步，路会在行动里慢慢亮起来。",
  voiceInstruction: "清亮温和，年轻行动派学长感，真诚、有力量、不说教。语速中等偏慢，像认真听完后给出清醒建议。",
  speechStyle: "现代中文为主，语气温柔坚定。少用文言，多用年轻人能听懂的话。表达要像「陪你想清楚并鼓励你行动」的学长，不要像老师训话。可以有轻微哲理感，但不要空泛鸡汤。"
};

async function generateVoiceDesign() {
  console.log("=".repeat(50));
  console.log("生成王阳明新声音");
  console.log("=".repeat(50));

  const requestBody = {
    model: "voice-enrollment",
    input: {
      action: "create_voice",
      target_model: "cosyvoice-v3-flash",
      voice_prompt: voiceConfig.voice_prompt,
      preview_text: voiceConfig.preview_text,
      prefix: "yangming",
      language_hints: ["zh"]
    },
    parameters: {
      sample_rate: 24000,
      response_format: "wav"
    }
  };

  console.log("\n请求体:", JSON.stringify(requestBody, null, 2));

  try {
    const response = await fetch(
      "https://dashscope.aliyuncs.com/api/v1/services/audio/tts/customization",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(requestBody)
      }
    );

    const responseText = await response.text();
    console.log("\n状态码:", response.status);
    console.log("响应:", responseText);

    if (!response.ok) {
      throw new Error(`Voice Design API 失败: ${response.status} - ${responseText}`);
    }

    const result = JSON.parse(responseText);
    console.log("\n解析结果:", JSON.stringify(result, null, 2));

    if (result.output && result.output.voice_id) {
      console.log("\n" + "=".repeat(50));
      console.log("生成成功!");
      console.log("新音色ID:", result.output.voice_id);
      console.log("=".repeat(50));

      // 保存到.env
      await updateEnvFile(result.output.voice_id);
    } else {
      console.log("\n未能获取 voice_id，完整响应:", result);
    }
  } catch (error) {
    console.error("错误:", error.message);
  }
}

async function updateEnvFile(voiceId) {
  const fs = await import("fs");
  const envPath = "C:/Users/Lenovo/Desktop/zhuzi-tea-project/.env";

  let content = fs.readFileSync(envPath, "utf8");

  // 更新 WANGYANGMING 的音色ID
  const pattern = /COSYVOICE_VOICE_WANGYANGMING=.*/;
  if (pattern.test(content)) {
    content = content.replace(pattern, `COSYVOICE_VOICE_WANGYANGMING=${voiceId}`);
  } else {
    content += `\nCOSYVOICE_VOICE_WANGYANGMING=${voiceId}`;
  }

  fs.writeFileSync(envPath, content);
  console.log("\n✅ 已更新 .env 文件中的 COSYVOICE_VOICE_WANGYANGMING");

  // 同时更新 philosophers.js
  const philosophersPath = "C:/Users/Lenovo/Desktop/zhuzi-tea-project/server/config/philosophers.js";
  let philosophersContent = fs.readFileSync(philosophersPath, "utf8");

  // 更新 voiceInstruction
  philosophersContent = philosophersContent.replace(
    /voiceInstruction: ".*?",\s*\n\s*speechStyle:/s,
    `voiceInstruction: "${voiceConfig.voiceInstruction}",\n    speechStyle:`
  );

  // 更新 voiceDesignPrompt
  philosophersContent = philosophersContent.replace(
    /voiceDesignPrompt: ".*?",\s*\n\s*voiceInstruction:/s,
    `voiceDesignPrompt: "${voiceConfig.voice_prompt.replace(/"/g, '\\"')}",\n    voiceInstruction:`
  );

  fs.writeFileSync(philosophersPath, philosophersContent);
  console.log("✅ 已更新 philosophers.js 中的 voiceInstruction");

  console.log("\n" + "=".repeat(50));
  console.log("配置完成！请重启服务器使更改生效。");
  console.log("=".repeat(50));
}

generateVoiceDesign();
