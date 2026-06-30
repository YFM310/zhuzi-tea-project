import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { generatePhilosopherVideo } from "../server/services/videoGenerationService.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rootDir = path.resolve(__dirname, "..");

const philosophers = [
  {
    id: "kongzi",
    name: "孔子",
    idle: "人物保持安静站立，身体有非常轻微的呼吸起伏，衣袖和发带有极轻微自然飘动，偶尔轻轻眨眼。神情温和，像正在认真等别人把话说完。",
    speaking: "身体轻微前倾，嘴巴自然开合，手部有小幅度温和表达动作。微微前倾，一只手掌心向上缓缓展开，像在温柔解释一个观点。眼神真诚，不说教但很有分寸，像现代播客嘉宾在耐心回应听众的问题。",
    selected: "轻轻抬眼，微微坐直，一只手从胸前向外展开，像在说那我来回应你。",
    reaction: "听到激烈反驳后，不急不恼，只是轻轻点头，手指微微压下，像在温柔提醒大家慢慢说别急。动作带一点幽默的稳重感。",
  },
  {
    id: "mengzi",
    name: "孟子",
    idle: "保持安静站立，身体有非常轻微的呼吸起伏，衣袖有极轻微自然飘动，偶尔轻轻眨眼。神情温和中带着浩然之气，像正在认真等别人把话说完。",
    speaking: "身体轻微前倾，嘴巴自然开合，手部有小幅度温和表达动作。眼神真诚有神，目光坚定但不咄咄逼人，像在认真阐述自己的观点。",
    selected: "轻轻抬眼，微微坐直，一只手从胸前向外展开，像在说那我来回应你。",
    reaction: "听到激烈反驳后，不急不恼，只是轻轻点头，手指微微压下，像在温柔提醒大家慢慢说别急。",
  },
  {
    id: "xunzi",
    name: "荀子",
    idle: "保持安静站立，身体有非常轻微的呼吸起伏，衣袖有极轻微自然飘动，偶尔轻轻眨眼。神情严肃中带着睿智，像正在认真等别人把话说完。",
    speaking: "身体轻微前倾，嘴巴自然开合，手部有小幅度温和表达动作。眼神真诚有神，目光坚定但不咄咄逼人，像在认真阐述自己的观点。",
    selected: "轻轻抬眼，微微坐直，一只手从胸前向外展开，像在说那我来回应你。",
    reaction: "听到激烈反驳后，不急不恼，只是轻轻点头，手指微微压下，像在温柔提醒大家慢慢说别急。",
  },
  {
    id: "laozi",
    name: "老子",
    idle: "保持安静站立，身体有非常轻微的呼吸起伏，衣袖和胡须有极轻微自然飘动，偶尔轻轻眨眼。神情悠然自得，像正在认真等别人把话说完。",
    speaking: "身体轻微前倾，嘴巴自然开合，手部有小幅度温和表达动作。眼神悠远深邃，像在讲述道法自然的道理。",
    selected: "轻轻抬眼，微微坐直，一只手从胸前向外展开，像在说那我来回应你。",
    reaction: "听到激烈反驳后，淡然一笑，轻轻点头，手指微微压下，像在说不用急。",
  },
  {
    id: "zhuangzi",
    name: "庄子",
    idle: "保持安静站立，身体有非常轻微的呼吸起伏，衣袖有极轻微自然飘动，偶尔轻轻眨眼。神情悠闲自在，像正在认真等别人把话说完。",
    speaking: "身体轻微前倾，嘴巴自然开合，手部有小幅度温和表达动作。眼神悠闲自在，有逍遥派的风范。",
    selected: "轻轻抬眼，微微坐直，一只手从胸前向外展开，像在说那我来回应你。眼神悠闲自在。",
    reaction: "听到激烈反驳后，淡然一笑，轻轻点头，像在说随他去吧。",
  },
  {
    id: "mozi",
    name: "墨子",
    idle: "保持安静站立，身体有非常轻微的呼吸起伏，衣袖有极轻微自然飘动，偶尔轻轻眨眼。神情严肃中带着仁爱，像正在认真等别人把话说完。",
    speaking: "身体轻微前倾，嘴巴自然开合，手部有小幅度温和表达动作。眼神真诚有神，目光坚定但不咄咄逼人。",
    selected: "轻轻抬眼，微微坐直，一只手从胸前向外展开，像在说那我来回应你。",
    reaction: "听到激烈反驳后，不急不恼，只是轻轻点头，手指微微压下，像在温柔提醒大家慢慢说别急。",
  },
  {
    id: "wangyangming",
    name: "王阳明",
    idle: "保持安静站立，身体有非常轻微的呼吸起伏，衣袖有极轻微自然飘动，偶尔轻轻眨眼。神情沉稳有神，像正在认真等别人把话说完。",
    speaking: "身体轻微前倾，嘴巴自然开合，手部有小幅度温和表达动作。眼神真诚有神，目光坚定但不咄咄逼人，像在认真等待回答问题。",
    selected: "轻轻抬眼，微微坐直，一只手从胸前向外展开，像在说那我来回应你。",
    reaction: "听到激烈反驳后，不急不恼，只是轻轻点头，手指微微压下，像在温柔提醒大家慢慢说别急。",
  },
  {
    id: "hanfeizi",
    name: "韩非子",
    idle: "保持安静站立，身体有非常轻微的呼吸起伏，衣袖有极轻微自然飘动，偶尔轻轻眨眼。神情冷静理性，像正在认真等别人把话说完。",
    speaking: "身体轻微前倾，嘴巴自然开合，手部有小幅度温和表达动作。微微前倾，一只手掌心向上缓缓展开，像在理性阐述一个观点。眼神冷静理性。",
    selected: "轻轻抬眼，微微坐直，一只手从胸前向外展开，像在说那我来回应你。",
    reaction: "听到激烈反驳后，不急不恼，只是轻轻点头，手指微微压下，像在温柔提醒大家慢慢说别急。",
  },
];

const basePrompt = "基于上传的角色立绘，生成一个3到4秒短循环2D角色动效视频。注意：画面中不要出现任何蒲垫、坐垫、地垫、草垫等垫子物品。人物直接站立或坐在简洁的背景前，不要有任何垫子元素。眼睛保持自然状态，不要有任何闪光、光斑或发光效果。不要眼冒金光或任何异常光芒。背景色使用纯色#f4ede4（温暖的米白色），和背景完美融合。保持原图人物完全一致。视频静音，适合网页循环播放。";

const states = [
  { state: "idle", action: "idle", outputName: "idle.mp4" },
  { state: "speaking", action: "speaking", outputName: "speaking.mp4" },
  { state: "selected", action: "selected", outputName: "selected.mp4" },
  { state: "reaction", action: "reaction", outputName: "reaction.mp4" },
];

async function main() {
  console.log("=".repeat(50));
  console.log("诸子茶局 - 去掉蒲垫重新生成所有视频");
  console.log("=".repeat(50));
  console.log(`共 ${philosophers.length} 位哲学家 x ${states.length} 个状态 = ${philosophers.length * states.length} 个视频`);
  console.log("=".repeat(50));

  let count = 0;
  const total = philosophers.length * states.length;

  for (const philosopher of philosophers) {
    for (const stateInfo of states) {
      count++;
      const actionText = philosopher[stateInfo.action];
      const prompt = `${basePrompt} 动作状态为${stateInfo.state}。${actionText}`;

      const portraitPath = path.join(
        rootDir,
        "public",
        "assets",
        "philosophers",
        "portraits",
        philosopher.id + ".png"
      );
      const outputPath = path.join(
        rootDir,
        "public",
        "assets",
        "philosophers",
        "videos",
        philosopher.id,
        stateInfo.outputName
      );

      console.log(`\n[${count}/${total}] ${philosopher.name}/${stateInfo.state} 开始生成...`);

      try {
        await generatePhilosopherVideo({
          philosopherId: philosopher.id,
          state: stateInfo.state,
          imagePath: portraitPath,
          prompt: prompt,
          outputPath: outputPath,
          options: {
            duration: 5,
            resolution: "720P",
            watermark: false,
            promptExtend: true,
          },
        });
        console.log(`✅ [${philosopher.name}/${stateInfo.state}] 成功`);
      } catch (error) {
        console.error(`❌ [${philosopher.name}/${stateInfo.state}] 失败:`, error.message);
      }

      // 休息2秒
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
  }

  console.log("\n" + "=".repeat(50));
  console.log("全部完成!");
  console.log("=".repeat(50));
}

main();
