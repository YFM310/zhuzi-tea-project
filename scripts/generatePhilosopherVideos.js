import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { generatePhilosopherVideo } from "../server/services/videoGenerationService.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rootDir = path.resolve(__dirname, "..");

const philosopherId = "kongzi";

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
    state: "idle",
    outputName: "idle.mp4",
    prompt:
      "基于上传的孔子角色立绘，生成一个3到4秒短循环2D角色动效视频。动作状态为idle待机。人物保持安静站立，身体有非常轻微的呼吸起伏，衣袖和发带有极轻微自然飘动，偶尔轻轻眨眼。神情温和，像正在认真等别人把话说完。动作很小，整体稳定，有茶室导师的亲切感。背景色使用纯色#f4ede4（温暖的米白色），和背景完美融合。保持原图人物完全一致。视频静音，适合网页循环播放。",
    duration: 5,
  },
  {
    state: "speaking",
    outputName: "speaking.mp4",
    prompt:
      "基于上传的孔子角色立绘，生成一个3到4秒短循环2D角色动效视频。动作状态为speaking发言。人物像正在参与现代茶室圆桌辩论，身体轻微前倾，嘴巴自然开合，手部有小幅度温和表达动作。孔子微微前倾，一只手掌心向上缓缓展开，像在温柔解释一个观点。眼神真诚，不说教但很有分寸。动作像现代播客嘉宾在耐心回应听众的问题。背景色使用纯色#f4ede4（温暖的米白色），和背景完美融合。保持原图人物完全一致。视频静音，适合网页循环播放。",
    duration: 5,
  },
  {
    state: "selected",
    outputName: "selected.mp4",
    prompt:
      "基于上传的孔子角色立绘，生成一个3到4秒短循环2D角色动效视频。动作状态为selected被点名。孔子被用户点名后，轻轻抬眼，微微坐直，一只手从胸前向外展开，像在说那我来回应你。角色周围可以有非常淡的暖色光晕，像茶气被点亮。背景色使用纯色#f4ede4（温暖的米白色），和背景完美融合。保持原图人物完全一致。视频静音，适合网页循环播放。",
    duration: 5,
  },
  {
    state: "reaction",
    outputName: "reaction.mp4",
    prompt:
      "基于上传的孔子角色立绘，生成一个3到4秒短循环2D角色动效视频。动作状态为reaction反应。孔子听到激烈反驳后，不急不恼，只是轻轻点头，手指微微压下，像在温柔提醒大家慢慢说别急。动作带一点幽默的稳重感。背景色使用纯色#f4ede4（温暖的米白色），和背景完美融合。保持原图人物完全一致。视频静音，适合网页循环播放。",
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
