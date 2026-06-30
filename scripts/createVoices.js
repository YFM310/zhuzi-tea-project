import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const API_KEY = process.env.DASHSCOPE_API_KEY || process.env.DASHSCOPE_TTS_API_KEY;

if (!API_KEY) {
  console.error("缺少 API Key，请检查 .env 文件");
  process.exit(1);
}

const philosophers = {
  kongzi: {
    name: "孔子",
    voice_prompt: "中年男性声线，温厚圆润，语速偏慢，吐字清楚。像一位很会倾听的茶室班主任，温柔但有分寸，不端着，也不爹味。说话有一点「我懂你们年轻人，但我还是要提醒一句」的幽默感。适合温柔劝导、关系调和、人生建议。",
    preview_text: "学而时习之，不亦说乎？有朋自远方来，不亦乐乎？"
  },
  mengzi: {
    name: "孟子",
    voice_prompt: "青年男性声线，明亮、有冲劲、真诚，语速中等偏快。像一个刚从少年漫里走出来的理想主义辩手，听到「不公平」会立刻坐直。情绪有感染力，但不吼叫。声音里有「别怂，你心里有光」的感觉。",
    preview_text: "人之初，性本善。只要你愿意相信，每个人心里都有一团火。"
  },
  xunzi: {
    name: "荀子",
    voice_prompt: "青年到中年男性声线，清楚、干练、节奏利落。像一个早上六点已经练完腿的自律教练，会精准指出你的问题，但不是打击你。他说话有点严厉，有点好笑，像「别光感动，先把计划表拿出来」。",
    preview_text: "学不可以已。青，取之于蓝而青于蓝；冰，水为之而寒于水。"
  },
  laozi: {
    name: "老子",
    voice_prompt: "中年男性声线，低缓、松弛、柔和，语速慢，有明显停顿。像一个坐在茶室角落喝热水的反内耗大师，看起来什么都不争，但一句话就能让人卸力。声音有留白感，带一点冷幽默，像「别急，世界又没催你打卡」。",
    preview_text: "道可道，非常道。名可名，非常名。有时候，慢一点，反而更快。"
  },
  zhuangzi: {
    name: "庄子",
    voice_prompt: "青年男性声线，轻快、灵动、带笑意，语调有跳跃感。像一个看起来不太靠谱、其实很通透的朋友，能把考研、上岸、恋爱焦虑讲成一只蝴蝶的故事。说话有画面感，有反差幽默，适合轻松拆解严肃问题，让人突然想开。",
    preview_text: "北冥有鱼，其名为鲲。化而为鸟，其名为鹏。人生嘛，不必总在岸上。"
  },
  mozi: {
    name: "墨子",
    voice_prompt: "青年到中年男性声线，朴素、坚定、直接，语速中等。像一个不爱空谈、但会默默帮你把桌子搬好的实干派队友。说话接地气，有点「先别吵，谁受影响最大？」的感觉。声音温暖但不煽情。",
    preview_text: "兼爱，非攻。实实在在地做事，比说一千句空话都强。"
  },
  wangyangming: {
    name: "王阳明",
    voice_prompt: "青年到中年男性声线，清明、沉稳、温和但有力量，语速中等偏慢。像一个能把你从纠结里拉出来的行动派学长，不催你卷，但会问你「你心里真的认同吗？」声音有启发感，适合鼓励行动、内心判断、总结升华。",
    preview_text: "知行合一，致良知。知是行的开始，行是知的完成。"
  },
  hanfeizi: {
    name: "韩非子",
    voice_prompt: "青年到中年男性声线，偏低、冷静、锐利，语速略快，句子短促有力。像一个坐在茶桌边一眼看穿规则漏洞的冷面分析师。不是反派，但说话会让空气安静两秒。带一点黑色幽默，适合拆穿幻觉、分析利益、指出现实代价。",
    preview_text: "法不阿贵，绳不挠曲。这就是规则，简单粗暴，但有效。"
  }
};

async function createVoice(philosopherId, config) {
  console.log(`\n正在为 ${config.name} 创建音色...`);
  
  const requestBody = {
    model: "voice-enrollment",
    input: {
      action: "create_voice",
      target_model: "cosyvoice-v3-flash",
      voice_prompt: config.voice_prompt,
      preview_text: config.preview_text,
      prefix: philosopherId
    },
    parameters: {
      sample_rate: 24000,
      response_format: "wav"
    }
  };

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
    
    if (!response.ok) {
      console.error(`  ❌ ${config.name} 创建失败: ${response.status} - ${responseText}`);
      return null;
    }

    const result = JSON.parse(responseText);
    
    if (result.output && result.output.voice) {
      console.log(`  ✅ ${config.name} 音色创建成功!`);
      console.log(`     Voice ID: ${result.output.voice}`);
      return { philosopherId, voiceId: result.output.voice };
    } else {
      console.error(`  ❌ ${config.name} 返回格式异常:`, JSON.stringify(result, null, 2));
      return null;
    }
  } catch (error) {
    console.error(`  ❌ ${config.name} 请求失败: ${error.message}`);
    return null;
  }
}

async function main() {
  console.log("=".repeat(60));
  console.log("诸子哲学茶室 - 批量创建哲学家音色");
  console.log("=".repeat(60));
  
  const results = [];
  
  for (const [philosopherId, config] of Object.entries(philosophers)) {
    const result = await createVoice(philosopherId, config);
    if (result) {
      results.push(result);
    }
    await new Promise(resolve => setTimeout(resolve, 1000)); // 避免请求过快
  }
  
  console.log("\n" + "=".repeat(60));
  console.log("创建结果汇总");
  console.log("=".repeat(60));
  
  if (results.length > 0) {
    console.log("\n请将以下配置添加到 .env 文件中:\n");
    
    for (const { philosopherId, voiceId } of results) {
      const envKey = `COSYVOICE_VOICE_${philosopherId.toUpperCase()}`;
      console.log(`${envKey}=${voiceId}`);
    }
    
    console.log("\n或者运行以下命令自动更新 .env:");
    console.log("（需要手动复制粘贴）");
  } else {
    console.log("\n没有成功创建的音色，请检查 API Key 和网络连接。");
  }
}

main().catch(console.error);
