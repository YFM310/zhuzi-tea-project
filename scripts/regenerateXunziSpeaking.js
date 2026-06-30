import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { generatePhilosopherVideo } from "../server/services/videoGenerationService.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rootDir = path.resolve(__dirname, "..");

const philosopherId = "xunzi";

const portraitPath = path.join(
  rootDir,
  "public",
  "assets",
  "philosophers",
  "portraits",
  philosopherId + ".png"
);

const outputDir = path.join(
  rootDir,
  "public",
  "assets",
  "philosophers",
  "videos",
  philosopherId
);

const tasks = [
  {
    state: "speaking",
    outputName: "speaking.mp4",
    prompt:
      "基于上传的荀子角色立绘，生成一个3到4秒短循环2D角色动效视频。动作状态为speaking发言。人物像正在参与现代茶室圆桌辩论，身体轻微前倾，嘴巴自然开合，手部有小幅度温和表达动作。眼神真诚有神，目光坚定但不咄咄逼人，像在认真阐述自己的观点。眼睛保持自然状态，不要有任何闪光、光斑或发光效果。不要眼冒金光或任何异常光芒。动作像现代播客嘉宾在耐心回应听众的问题。背景色使用纯色#f4ede4（温暖的米白色），和背景完美融合。保持原图人物完全一致。视频静音，适合网页循环播放。",
    duration: 5,
  },
];

async function main() {
  console.log("=".repeat(50));
  console.log("诸子茶局 - 视频生成脚本");
  console.log("=".repeat(50));
  console.log(`哲学家: ${philosopherId}`);
  console.log(`立绘路径: ${portraitPath}`);
  console.log(`输出目录: ${outputDir}`);
  console.log("=".repeat(50));

  for (const task of tasks) {
    const outputPath = path.join(outputDir, task.outputName);

    console.log(`\n[${task.state}] 开始生成视频...`);
    console.log(`输出路径: ${outputPath}`);

    try {
      const result = await generatePhilosopherVideo({
        philosopherId,
        state: task.state,
        imagePath: portraitPath,
        prompt: task.prompt,
        outputPath,
        options: {
          duration: task.duration,
          resolution: "720P",
          watermark: false,
          promptExtend: true,
        },
      });

      console.log(`[${task.state}] 视频生成成功: ${result}`);
    } catch (error) {
      console.error(`[${task.state}] 视频生成失败:`, error.message);
      console.log("继续处理下一个视频...");
    }
  }

  console.log("\n" + "=".repeat(50));
  console.log("视频生成完成!");
  console.log("=".repeat(50));
}

main();
