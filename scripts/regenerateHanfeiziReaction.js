import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { generatePhilosopherVideo } from "../server/services/videoGenerationService.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rootDir = path.resolve(__dirname, "..");

const task = {
  philosopherId: "hanfeizi",
  state: "reaction",
  outputName: "reaction.mp4",
  prompt:
    "基于上传的韩非子角色立绘，生成一个3到4秒短循环2D角色动效视频。动作状态为reaction反应。韩非子听到激烈反驳后，不急不恼，只是轻轻点头，手指微微压下，像在温柔提醒大家慢慢说别急。动作带一点幽默的稳重感。眼神冷静理性，有法制派的风范。眼睛保持自然状态，不要有任何闪光、光斑或发光效果。不要眼冒金光或任何异常光芒。背景色使用纯色#f4ede4（温暖的米白色），和背景完美融合。保持原图人物完全一致。视频静音，适合网页循环播放。",
};

async function main() {
  console.log("=".repeat(50));
  console.log("诸子茶局 - 韩非子 reaction 视频生成");
  console.log("=".repeat(50));

  const portraitPath = path.join(
    rootDir,
    "public",
    "assets",
    "philosophers",
    "portraits",
    task.philosopherId + ".png"
  );
  const outputPath = path.join(
    rootDir,
    "public",
    "assets",
    "philosophers",
    "videos",
    task.philosopherId,
    task.outputName
  );

  console.log(`\n[${task.philosopherId}/${task.state}] 开始生成...`);

  try {
    const result = await generatePhilosopherVideo({
      philosopherId: task.philosopherId,
      state: task.state,
      imagePath: portraitPath,
      prompt: task.prompt,
      outputPath,
      options: {
        duration: 5,
        resolution: "720P",
        watermark: false,
        promptExtend: true,
      },
    });

    console.log(`✅ [${task.philosopherId}/${task.state}] 成功`);
  } catch (error) {
    console.error(`❌ [${task.philosopherId}/${task.state}] 失败:`, error.message);
  }

  console.log("\n" + "=".repeat(50));
  console.log("完成!");
  console.log("=".repeat(50));
}

main();
