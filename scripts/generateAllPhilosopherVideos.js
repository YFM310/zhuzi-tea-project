import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";
import dotenv from "dotenv";
import { generatePhilosopherVideo } from "../server/services/videoGenerationService.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

// 8位哲学家配置
const philosophers = [
  {
    id: "kongzi",
    name: "孔子",
    description: "温和茶室导师",
    idle:
      "孔子安静坐在茶席前，身体有轻微呼吸起伏，衣袖和发带轻轻浮动，偶尔缓慢眨眼。神情温和，像正在认真等别人把话说完。动作很小，整体稳定，有茶室导师的亲切感。背景色使用纯色#F5EFE4。",
    speaking:
      "孔子微微前倾，一只手掌心向上缓缓展开，像在温柔解释一个观点。嘴巴自然开合，眼神真诚，不说教但很有分寸。动作像现代播客嘉宾在耐心回应听众的问题。背景色使用纯色#F5EFE4。",
    selected:
      "孔子被用户点名后，轻轻抬眼，微微坐直，一只手从胸前向外展开，像在说那我来回应你。角色周围可以有非常淡的暖色光晕，像茶气被点亮。背景色使用纯色#F5EFE4。",
    reaction:
      "孔子听到激烈反驳后，不急不恼，只是轻轻点头，手指微微压下，像在温柔提醒大家慢慢说别急。动作带一点幽默的稳重感。背景色使用纯色#F5EFE4。",
  },
  {
    id: "mengzi",
    name: "孟子",
    description: "热血校园辩手",
    idle:
      "孟子坐姿挺拔，身体轻微呼吸，偶尔轻轻握拳又放松，像随时准备开口。眼神明亮，有一种我有话要说的状态。背景色使用纯色#F5EFE4。",
    speaking:
      "孟子身体明显前倾，一只手向前强调观点，嘴巴自然开合，表情真诚有冲劲。动作像现代校园辩手在表达立场，但不要变成喊口号。背景色使用纯色#F5EFE4。",
    selected:
      "被点名时，孟子立刻抬头，眼神亮起来，身体坐直，像终于轮到我了。可以有很轻的亮色气场，表现少年感和正义感。背景色使用纯色#F5EFE4。",
    reaction:
      "当别人说得太现实或太冷静时，孟子可以短暂皱眉，然后认真点头，像在说但人不能只看利益啊。动作有一点热血小表情，但不夸张。背景色使用纯色#F5EFE4。",
  },
  {
    id: "xunzi",
    name: "荀子",
    description: "自律逻辑教练",
    idle:
      "荀子姿态稳定，身体轻微呼吸，眼神冷静，偶尔像整理思路一样轻轻点一下手指。整体动作非常利落。",
    speaking:
      "荀子微微前倾，一只手像切分观点一样做短促手势，嘴巴自然开合。动作像在把复杂问题拆成一二三点，逻辑感强，节奏清楚。",
    selected:
      "被点名时，荀子先轻轻调整姿势，再抬眼看向前方，像在说好，我来把逻辑理清楚。动作克制但很有控制感。",
    reaction:
      "听到过于感性的观点时，荀子轻轻摇头，手指微微一摆，像在说这个论证不够严谨。可以带一点轻微吐槽感，但不要刻薄。",
  },
  {
    id: "laozi",
    name: "老子",
    description: "反内耗松弛大师",
    idle:
      "老子动作很慢，身体轻微呼吸，衣袖和发带像茶烟一样轻轻飘。眼神平静，像完全不被外界催促。",
    speaking:
      "老子微微抬手，手腕轻轻一摆，像在提醒别人慢一点。嘴巴自然开合，但节奏比其他人慢。整体动作舒缓、有留白。",
    selected:
      "被点名时，老子慢慢抬眼，轻轻坐直一点，表情平静，像嗯我来慢慢说。动作不要急，要有一种反内耗的稳定感。",
    reaction:
      "当辩论变得很激烈时，老子可以轻轻后靠，微微摊手，像在说何必呢。动作带一点冷幽默，像看穿了大家的焦虑。",
  },
  {
    id: "zhuangzi",
    name: "庄子",
    description: "自由讲故事的人",
    idle:
      "庄子身体有轻微自由摆动，不像其他人那么规整。嘴角带一点笑意，偶尔歪头，像脑子里已经冒出了一个奇怪比喻。",
    speaking:
      "庄子微微前倾，一只手自然摊开或轻轻比划，像正在讲一个怪故事。嘴巴自然开合，表情带笑，动作轻松灵动，有画面感。",
    selected:
      "被点名时，庄子轻快地转向前方，略微坐直，表情像哎，说我吗。可以带一点惊喜和调皮感，但不要过度搞怪。",
    reaction:
      "听到太严肃的观点时，庄子可以轻轻挑眉、歪头、摊手，像在把沉重问题变轻一点。动作有趣，但仍然通透。",
  },
  {
    id: "mozi",
    name: "墨子",
    description: "务实项目搭子",
    idle:
      "墨子姿态稳定，身体轻微呼吸，神情踏实。动作不花哨，像一直在认真准备解决问题。",
    speaking:
      "墨子一只手轻轻向下压，像在说先落地。嘴巴自然开合，神情坚定真诚。动作直接、稳，不绕弯。",
    selected:
      "被点名时，墨子迅速进入状态，略微坐直，眼神集中，像我直接说重点。动作简洁有力。",
    reaction:
      "听到太空泛的观点时，墨子可以轻轻看向茶桌，手掌向下压一下，像在提醒大家这个对普通人有什么用。动作务实，有一点现实感。",
  },
  {
    id: "wangyangming",
    name: "王阳明",
    description: "清醒行动派学长",
    idle:
      "王阳明安静站立或端坐，身体轻微呼吸，眼神专注平和。整体给人可靠、清醒的感觉。",
    speaking:
      "王阳明一只手轻放胸前，再自然向外展开，像在引导别人从内心判断走向行动。嘴巴自然开合，表情温和坚定。",
    selected:
      "被点名时，王阳明轻轻坐直，看向前方，神情真诚，像认真接住用户的问题。动作成熟、稳定、可靠。",
    reaction:
      "当大家陷入过度分析时，王阳明可以轻轻点头，然后手从胸前向外一推，像在说先做一步。动作有启发感。",
  },
  {
    id: "hanfeizi",
    name: "韩非子",
    description: "冷面规则分析师",
    idle:
      "韩非子姿态克制，动作很少，身体只有轻微呼吸。眼神冷静锐利，像一直在观察局势和规则。",
    speaking:
      "韩非子微微前倾，一只手做短促下压或轻抬动作，像直接给结论。嘴巴自然开合，动作短、准、冷静，不拖泥带水。",
    selected:
      "被点名时，韩非子轻轻抬眼，略微坐直，表情冷静明确，像那我就直接说了。动作要有压迫感，但不要像反派。",
    reaction:
      "听到理想化观点时，韩非子可以轻轻挑眉，手指短促一点，像发现了规则漏洞。动作带一点黑色幽默，但不要阴森。",
  },
];

const states = [
  { name: "idle", duration: 5 },
  { name: "speaking", duration: 5 },
  { name: "selected", duration: 5 },
  { name: "reaction", duration: 5 },
];

async function generateVideosForPhilosopher(philosopher) {
  console.log(`\n${"=".repeat(60)}`);
  console.log(`开始生成 ${philosopher.name} (${philosopher.id}) 的视频`);
  console.log(`${"=".repeat(60)}`);

  const portraitPath = path.join(
    rootDir,
    "public",
    "assets",
    "philosophers",
    "portraits",
    `${philosopher.id}.png`
  );
  const outputDir = path.join(
    rootDir,
    "public",
    "assets",
    "philosophers",
    "videos",
    philosopher.id
  );

  const results = { success: 0, failed: 0, videos: [] };

  for (const state of states) {
    const outputPath = path.join(outputDir, `${state.name}.mp4`);
    const prompt = philosopher[state.name];

    // 跳过已存在的视频文件
    if (fs.existsSync(outputPath)) {
      console.log(`[${philosopher.id}] ${state.name}.mp4 (已存在，跳过)`);
      results.success++;
      results.videos.push({ state: state.name, status: "skipped", reason: "exists" });
      continue;
    }

    console.log(`\n[${philosopher.id}] 生成 ${state.name}.mp4...`);
    console.log(`Prompt: ${prompt.substring(0, 50)}...`);

    try {
      await generatePhilosopherVideo({
        philosopherId: philosopher.id,
        state: state.name,
        imagePath: portraitPath,
        prompt,
        outputPath,
        options: {
          duration: state.duration,
          resolution: "720P",
          watermark: false,
          promptExtend: true,
        },
      });
      console.log(`[${philosopher.id}] ${state.name}.mp4 ✓`);
      results.success++;
      results.videos.push({ state: state.name, status: "success" });
    } catch (error) {
      console.error(`[${philosopher.id}] ${state.name}.mp4 ✗: ${error.message}`);
      results.failed++;
      results.videos.push({ state: state.name, status: "failed", error: error.message });
    }
  }

  return results;
}

async function main() {
  console.log("=".repeat(60));
  console.log("诸子茶局 - 8位哲学家视频批量生成脚本");
  console.log("=".repeat(60));
  console.log(`共 ${philosophers.length} 位哲学家，每位 ${states.length} 个视频`);
  console.log(`总计: ${philosophers.length * states.length} 个视频`);
  console.log("=".repeat(60));

  const totalResults = { success: 0, failed: 0, philosophers: [] };

  for (const philosopher of philosophers) {
    const result = await generateVideosForPhilosopher(philosopher);
    totalResults.success += result.success;
    totalResults.failed += result.failed;
    totalResults.philosophers.push({
      id: philosopher.id,
      name: philosopher.name,
      ...result,
    });
  }

  console.log("\n" + "=".repeat(60));
  console.log("视频生成完成!");
  console.log("=".repeat(60));
  console.log(`成功: ${totalResults.success} 个`);
  console.log(`失败: ${totalResults.failed} 个`);
  console.log("\n各哲学家状态:");
  for (const p of totalResults.philosophers) {
    const status = p.failed === 0 ? "✓" : "✗";
    const videoStatus = p.videos.map((v) => `${v.state}:${v.status === "success" ? "✓" : "✗"}`).join(", ");
    console.log(`  ${status} ${p.name}: ${videoStatus}`);
  }
  console.log("=".repeat(60));
}

main();
