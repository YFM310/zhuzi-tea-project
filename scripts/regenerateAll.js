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
    philosopherId: "wangyangming",
    state: "selected",
    outputName: "selected.mp4",
    prompt:
      "基于上传的王阳明角色立绘，生成一个3到4秒短循环2D角色动效视频。动作状态为selected被点名。王阳明被用户点名后，轻轻抬眼，微微坐直，一只手从胸前向外展开，像在说那我来回应你。眼神真诚有神，目光坚定但不咄咄逼人，像在认真等待回答问题。眼睛保持自然状态，不要有任何闪光、光斑或发光效果。不要眼冒金光或任何异常光芒。背景色使用纯色#f4ede4（温暖的米白色），和背景完美融合。保持原图人物完全一致。视频静音，适合网页循环播放。",
  },
  {
    philosopherId: "mozi",
    state: "reaction",
    outputName: "reaction.mp4",
    prompt:
      "基于上传的墨子角色立绘，生成一个3到4秒短循环2D角色动效视频。动作状态为reaction反应。墨子听到激烈反驳后，不急不恼，只是轻轻点头，手指微微压下，像在温柔提醒大家慢慢说别急。眼神真诚有神，目光坚定但不咄咄逼人。眼睛保持自然状态，不要有任何闪光、光斑或发光效果。不要眼冒金光或任何异常光芒。动作带一点幽默的稳重感。背景色使用纯色#f4ede4（温暖的米白色），和背景完美融合。保持原图人物完全一致。视频静音，适合网页循环播放。",
  },
  {
    philosopherId: "zhuangzi",
    state: "selected",
    outputName: "selected.mp4",
    prompt:
      "基于上传的庄子角色立绘，生成一个3到4秒短循环2D角色动效视频。动作状态为selected被点名。庄子被用户点名后，轻轻抬眼，微微坐直，一只手从胸前向外展开，像在说那我来回应你。眼神悠闲自在，有逍遥派的风范，但保持自然。眼睛保持自然状态，不要有任何闪光、光斑或发光效果。不要眼冒金光或任何异常光芒。背景色使用纯色#f4ede4（温暖的米白色），和背景完美融合。保持原图人物完全一致。视频静音，适合网页循环播放。",
  },
  {
    philosopherId: "mengzi",
    state: "idle",
    outputName: "idle.mp4",
    prompt:
      "基于上传的孟子角色立绘，生成一个3到4秒短循环2D角色动效视频。动作状态为idle待机。人物保持安静站立，身体有非常轻微的呼吸起伏，衣袖有极轻微自然飘动，偶尔轻轻眨眼。神情温和中带着浩然之气，像正在认真等别人把话说完。眼神真诚有神，目光坚定但不咄咄逼人。眼睛保持自然状态，不要有任何闪光、光斑或发光效果。不要眼冒金光或任何异常光芒。动作很小，整体稳定，有茶室导师的亲切感。背景色使用纯色#f4ede4（温暖的米白色），和背景完美融合。保持原图人物完全一致。视频静音，适合网页循环播放。",
  },
  {
    philosopherId: "mengzi",
    state: "selected",
    outputName: "selected.mp4",
    prompt:
      "基于上传的孟子角色立绘，生成一个3到4秒短循环2D角色动效视频。动作状态为selected被点名。孟子被用户点名后，轻轻抬眼，微微坐直，一只手从胸前向外展开，像在说那我来回应你。眼神真诚有神，目光坚定但不咄咄逼人，像在认真等待回答问题。眼睛保持自然状态，不要有任何闪光、光斑或发光效果。不要眼冒金光或任何异常光芒。背景色使用纯色#f4ede4（温暖的米白色），和背景完美融合。保持原图人物完全一致。视频静音，适合网页循环播放。",
  },
  {
    philosopherId: "kongzi",
    state: "speaking",
    outputName: "speaking.mp4",
    prompt:
      "基于上传的孔子角色立绘，生成一个3到4秒短循环2D角色动效视频。动作状态为speaking发言。人物像正在参与现代茶室圆桌辩论，身体轻微前倾，嘴巴自然开合，手部有小幅度温和表达动作。孔子微微前倾，一只手掌心向上缓缓展开，像在温柔解释一个观点。眼神真诚，不说教但很有分寸，像现代播客嘉宾在耐心回应听众的问题。眼睛保持自然状态，不要有任何闪光、光斑或发光效果。不要眼冒金光或任何异常光芒。背景色使用纯色#f4ede4（温暖的米白色），和背景完美融合。保持原图人物完全一致。视频静音，适合网页循环播放。",
  },
  {
    philosopherId: "kongzi",
    state: "selected",
    outputName: "selected.mp4",
    prompt:
      "基于上传的孔子角色立绘，生成一个3到4秒短循环2D角色动效视频。动作状态为selected被点名。孔子被用户点名后，轻轻抬眼，微微坐直，一只手从胸前向外展开，像在说那我来回应你。眼神真诚，不说教但很有分寸，像在认真等待回答问题。眼睛保持自然状态，不要有任何闪光、光斑或发光效果。不要眼冒金光或任何异常光芒。背景色使用纯色#f4ede4（温暖的米白色），和背景完美融合。保持原图人物完全一致。视频静音，适合网页循环播放。",
  },
  {
    philosopherId: "hanfeizi",
    state: "selected",
    outputName: "selected.mp4",
    prompt:
      "基于上传的韩非子角色立绘，生成一个3到4秒短循环2D角色动效视频。动作状态为selected被点名。韩非子被用户点名后，轻轻抬眼，微微坐直，一只手从胸前向外展开，像在说那我来回应你。眼神冷静理性，有法制派的风范。眼睛保持自然状态，不要有任何闪光、光斑或发光效果。不要眼冒金光或任何异常光芒。背景色使用纯色#f4ede4（温暖的米白色），和背景完美融合。保持原图人物完全一致。视频静音，适合网页循环播放。",
  },
  {
    philosopherId: "hanfeizi",
    state: "speaking",
    outputName: "speaking.mp4",
    prompt:
      "基于上传的韩非子角色立绘，生成一个3到4秒短循环2D角色动效视频。动作状态为speaking发言。人物像正在参与现代茶室圆桌辩论，身体轻微前倾，嘴巴自然开合，手部有小幅度温和表达动作。韩非子微微前倾，一只手掌心向上缓缓展开，像在理性阐述一个观点。眼神冷静理性，不咄咄逼人但很有分寸。眼睛保持自然状态，不要有任何闪光、光斑或发光效果。不要眼冒金光或任何异常光芒。动作像现代播客嘉宾在耐心回应听众的问题。背景色使用纯色#f4ede4（温暖的米白色），和背景完美融合。保持原图人物完全一致。视频静音，适合网页循环播放。",
  },
];

async function main() {
  console.log("=".repeat(50));
  console.log("诸子茶局 - 批量视频生成脚本");
  console.log("=".repeat(50));
  console.log(`共 ${tasks.length} 个视频待生成`);
  console.log("=".repeat(50));

  let successCount = 0;
  let failCount = 0;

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
      successCount++;
    } catch (error) {
      console.error(`❌ [${task.philosopherId}/${task.state}] 失败:`, error.message);
      failCount++;
    }

    // 每个任务之间休息2秒
    if (i < tasks.length - 1) {
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
  }

  console.log("\n" + "=".repeat(50));
  console.log(`视频生成完成! 成功: ${successCount}, 失败: ${failCount}`);
  console.log("=".repeat(50));
}

main();
