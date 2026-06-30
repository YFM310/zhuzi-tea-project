import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { generatePhilosopherVideo } from "../server/services/videoGenerationService.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rootDir = path.resolve(__dirname, "..");

const tasks = [
  {
    philosopherId: "mengzi",
    state: "reaction",
    outputName: "reaction.mp4",
    prompt:
      "基于上传的孟子角色立绘，生成一个3到4秒短循环2D角色动效视频。动作状态为reaction反应。孟子听到激烈反驳后，不急不恼，只是轻轻点头，手指微微压下，像在温柔提醒大家慢慢说别急。动作带一点幽默的稳重感。眼神真诚有神，目光坚定但不咄咄逼人。眼睛保持自然状态，不要有任何闪光、光斑或发光效果。不要眼冒金光或任何异常光芒。背景色使用纯色#f4ede4（温暖的米白色），和背景完美融合。保持原图人物完全一致。视频静音，适合网页循环播放。",
  },
  {
    philosopherId: "hanfeizi",
    state: "idle",
    outputName: "idle.mp4",
    prompt:
      "基于上传的韩非子角色立绘，生成一个3到4秒短循环2D角色动效视频。动作状态为idle待机。人物保持安静站立，身体有非常轻微的呼吸起伏，衣袖有极轻微自然飘动，偶尔轻轻眨眼。神情冷静理性，像正在认真等别人把话说完。眼神冷静但不失神，保持法制派的风范。眼睛保持自然状态，不要有任何闪光、光斑或发光效果。不要眼冒金光或任何异常光芒。动作很小，整体稳定，有茶室导师的亲切感。背景色使用纯色#f4ede4（温暖的米白色），和背景完美融合。保持原图人物完全一致。视频静音，适合网页循环播放。",
  },
];

async function main() {
  console.log("=".repeat(50));
  console.log("诸子茶局 - 补全视频生成脚本");
  console.log("=".repeat(50));
  console.log(`共 ${tasks.length} 个视频待生成`);
  console.log("=".repeat(50));

  for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i];
    const portraitPath = path.join(
      rootDir,
      "public",
      "assets",
      "philosophers",
      "portraits",
      task.philosopherId + ".png"
    );
    const outputDir = path.join(
      rootDir,
      "public",
      "assets",
      "philosophers",
      "videos",
      task.philosopherId
    );
    const outputPath = path.join(outputDir, task.outputName);

    console.log(`\n[${i + 1}/${tasks.length}] ${task.philosopherId}/${task.state} 开始生成...`);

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
  }

  console.log("\n" + "=".repeat(50));
  console.log("视频生成完成!");
  console.log("=".repeat(50));
}

main();
