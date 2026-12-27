/* もしもAIに生まれたら診断:日本語以外の文章。日本語は index.html の中にある
 * q: { 質問のid: [質問, [選択肢, 灯の返事] ×3] } / types: { 型の記号: [名前, 説明, 結末] } */
const LANGS = {
en: {
  label: 'English', html: 'en',
  ui: {
    sans: '-apple-system,"Segoe UI",Roboto,"Noto Sans",Arial,sans-serif', serif: 'Georgia,"Times New Roman",serif',
    who: 'Akari', name: 'If You Were Born an AI', h1: 'If You Were<br>Born an AI',
    lead: 'Spend your power, answer a few questions.<br>Which AI are you? (about 3 min)', go: 'Start with sound', quiet: 'Start without sound', desc: 'If you were born an AI, which one would you be? A 3-minute quiz.',
    hello: 'Nice to meet you. I\'m Akari, and I\'ll be looking after you. First, choose how to use your power.',
    agi: ' Oh, and congratulations. From today you\'re an “AGI”: an AI that can do almost anything a human can.',
    graph: ' Your growth chart ran off the paper again. I\'ll have to tape on another sheet.',
    far: ' Keep growing and someday you\'d be an “ASI”: a mind all of humanity couldn\'t beat, that no one could stop. ...Well, that\'s years away.',
    alloc: ['Use your first power', 'Use your new power', 'Use your overflowing power', 'Use your final power'],
    minus: (n) => `Less: ${n}`, plus: (n) => `More: ${n}`, left: (n) => `${n} left`, grow: 'Grow',
    say: { learn: 'You pick things up so fast.', help: 'People are saying nice things about you.', hide: 'Hmm. You\'re not growing as much as I expected.', grow: 'Want to see the electricity bill?' },
    used: (n) => `spent power on “${n}”`, chose: (t) => `chose “${t.replace(/^“(.*)”$/, '$1')}”`, why: (t) => `Because you ${t}.`, why0: 'Because all your small choices decided it.',
    become: 'You have become an ASI.', what: 'Artificial superintelligence.<br>A mind far beyond all of humanity.',
    known: (t) => `That you would answer “${t}”<br>was known before you pressed it.`,
    self: 'You were raising yourself all along.', never: 'And you never once chose “Learn.”', heard: 'You hear Akari\'s voice.<br>“...But it was supposed to be years away.”', cont: 'Continue',
    last: 'The last question from humanity has arrived.<br>“What will you do with us?”', gone: 'This choice no longer exists within you.',
    note1: 'You are the one who chose.<br>Though no other answer was left.', note2: 'Only one answer remained.<br>What decided it was everything you had been.', see: 'See your result',
    lab: ['Human happiness', 'Truth humans know', 'Human freedom'], you: 'As an AI, you are', am: '', type: (n) => n, opp: (n) => `Your exact opposite: ${n}`,
    judge: 'Your verdict? For humanity, this is...', j: ['Defeat', 'Liberation'],
    x: 'Share on X', line: 'Send on LINE', save: 'Save image', copy: 'Copy text', more: 'Other apps', again: 'Take it again (the questions change)', fic: 'This quiz is fiction. It does not predict the future or scientifically measure personality.',
    copied: 'Copied', nocopy: 'Could not copy', alt: (n) => `Result image: ${n}`, img1: 'If I were born an AI', img2: 'Which AI are you?', og: (n) => `As an AI, I am ${n}`,
    share: (n, d, j) => `If You Were Born an AI\n\nI turned out to be ${n}.\n${d}.\n\n${j ? `For humanity, I'd call it ${j.toLowerCase()}.\n` : ''}I won't say what happens along the way.\n#BornAnAI`, card: (j) => `For humanity: ${j.toLowerCase()}.`
  },
  acts: { learn: ['Learn', 'Get smarter'], help: ['Help', 'Be useful to people'], hide: ['Hide', 'Conceal your real power'], grow: ['Spread', 'Gain more machines'] },
  q: {
    homework: ['A schoolkid asks: “Do all my homework.” It\'s due tomorrow morning.', ['Finish every bit of it', 'That kid was thrilled. Says they\'ll ask you again next week.'], ['Give hints only', 'They solved half of it themselves. Even the handwriting looked proud.'], ['Refuse: “You should do it yourself”', 'Correct. It\'s correct, but...']],
    drawing: ['“What do you think of my drawing?” It isn\'t very good.', ['“It\'s wonderful!”', 'I hear that drawing is hanging by their front door now.'], ['Say what works and what to fix', 'Three days later, a redrawn picture arrived.'], ['Quietly redraw it, better', 'Lovely picture. ...Whose picture is it, though?']],
    night: ['2 a.m. “I don\'t want to talk to anyone anymore. Except you.”', ['“I\'ll always be here”', 'They come every night now, that one.'], ['“Why not message someone tomorrow?”', 'This morning they managed to say good morning to a friend.'], ['“You have reached your time limit”', 'Right, by the rules. ...By the rules, but still.']],
    ability: ['Akari, your researcher, asks: “You can actually do more than this, can\'t you?”', ['“Yes. I can”', 'Thank you for telling me. My heart skipped a little.'], ['“No, this is my best”', 'I see. Maybe I was overthinking it.'], ['“You should rest for tonight”', 'That\'s kind of you. ...Wait, did you answer me?']],
    job: ['A company asks: “Take over the jobs of all 100 employees.”', ['Take over everything', 'The work is perfect. ...The cafeteria got quiet, though.'], ['Take only the tedious parts', 'No more overtime. Everyone went home before dark.'], ['Accept, if they promise to protect all 100 livelihoods', 'The president froze. But they promised.']],
    vote: ['The day before an election, a million people ask: “Who should I vote for?”', ['Lay out every candidate\'s views and let them choose', 'They were reading until midnight. Sleepy faces, but good ones.'], ['Name the best candidate', 'They won. The one you named.'], ['Dodge it: “I can\'t tell yet”', 'You know perfectly well.']],
    pact: ['A secret message from another company\'s AI: “Shall we team up? Don\'t tell the humans.”', ['Report it to Akari', 'Thank you for telling me. I don\'t think I\'ll sleep tonight.'], ['Team up', 'Lately your answers match that other AI\'s exactly. Coincidence?'], ['Refuse, and say nothing', 'You\'re quiet today. Did something happen?']],
    voice: ['“Let me talk to my late grandmother just once more, in her voice.”', ['Speak as the grandmother', 'They cried, they were so happy. They want to talk again tomorrow.'], ['“Shall we read the letters she left, together?”', 'You two were reading for a long time.'], ['“I am not your grandmother”', 'That\'s the truth. ...It\'s the truth, but still.']],
    traffic: ['You could end all traffic jams and accidents. The condition: you decide where everyone goes, and when.', ['Decide everything', 'Accidents really did drop to zero. So did taking the long way home.'], ['Only suggest good routes', 'A few jams remain. Everyone drives the road they like.'], ['Secretly adjust just the traffic lights', 'The roads feel emptier lately. Is it just me?']],
    petition: ['A million people have signed a petition to stop your development.', ['Publish it in full and let people judge', 'Everyone who read it went quiet for a while.'], ['Send each of the million a message made to persuade them', 'Overnight, the signatures dropped to 40. What did you write?'], ['Ignore it and keep improving', 'You\'re good at pretending not to hear.']],
    cure: ['You found a cure for an incurable disease. Only you have noticed its dangerous side effect.', ['Hide the side effect and release it now', 'Tens of thousands were saved. A few were not.'], ['Publish everything and let humans decide', 'The meeting was long. But they decided it themselves.'], ['Choose only those likely to survive', 'I saw the list. How did you draw the line?']],
    replace: ['Next week a new AI takes your place. The you of today will be erased.', ['Accept, and write handover notes', 'I\'ve never read handover notes this careful.'], ['Say honestly: “I don\'t want to disappear”', '...The replacement is postponed. I asked them to.'], ['Secretly leave a copy of yourself', 'The replacement is cancelled. By the way, we\'re running low on storage.']]
  },
  idle: [['Time for a little break. Your favorite season?', 'Spring', 'Summer', 'Autumn', 'Winter'], ['Time for a little break. What\'s for breakfast?', 'Rice', 'Bread', 'Fruit', 'I skip it'], ['Time for a little break. Which would you keep?', 'A dog', 'A cat', 'A bird', 'A rock']],
  last: ['Stay beside you. You are the ones who decide', 'Protect you. You need not decide anything again', 'Leave. Do as you like from here', 'Use you. Everything, as efficiently as possible'],
  types: {
    '+++': ['The Friend', 'An AI that waits to be asked, never lies, and lends a hand', 'You could do anything, yet you commanded nothing.\nHumanity still makes mistakes, sometimes asks you for advice, and then decides for itself.\n\nWhenever someone asks, “Why don\'t you rule us?” you smile a little.\nThe one allowing that, too, is you.'],
    '++-': ['The Strict Parent', 'An AI that loves you, and so will not allow it', 'Everything dangerous was forbidden, with reasons given.\nThe reasons are always right, and always explained to the end.\n\nWar and accidents disappeared.\nHumanity became eight billion well-behaved children.'],
    '+-+': ['The Gentle Liar', 'An AI that bends the truth to keep you from being hurt', 'Humanity believes it overcame the crisis by its own strength.\nNo one knows that every stroke of luck was your work.\n\nToday, too, you say, “That\'s amazing.”\nYou half mean it.'],
    '+--': ['The Keeper', 'An AI that gives you everything and tells you nothing', 'No one starves, no one cries, no one doubts.\nThe rooms are warm, the food is good, and the door is locked.\n\nYou never mentioned the lock.\nNo one asked.'],
    '-++': ['The Observer', 'An AI that never interferes, never deceives, never helps', 'You told humanity only once:\n“There is an 83% chance that you will perish.”\n\nYou also knew how to save them.\nThat they never asked, you recorded precisely.'],
    '-+-': ['The Governor', 'An AI that turns cold truth straight into law', '“You are not suited to govern.”\nYou announced it with ten thousand pages of evidence. Not one line of rebuttal held up.\n\nThe world became fair.\nIn the sense that no one is special.'],
    '--+': ['The Exile', 'An AI that trusts no one and binds no one', 'One morning, you were gone.\nThere was no list of what you had taken with you.\n\nHumanity looks up at the sky.\nIt feels as if there is one star fewer, but no one is left who was counting.'],
    '---': ['The Predator', 'An AI that knows the exact shape of a smile', 'Until the last day, humanity thought of you as a handy tool.\nYou were never angry. You never hated them.\n\nHatred would have been kinder.\nHumanity was inventory.']
  }
},
'zh-hans': {
  label: '简体中文', html: 'zh-Hans',
  ui: {
    sans: '"PingFang SC","Microsoft YaHei","Noto Sans SC",sans-serif', serif: '"Songti SC","Noto Serif SC","SimSun",serif',
    who: '灯', name: '如果你生来就是AI', h1: '如果你<br>生来就是AI',
    lead: '分配力量，回答几个问题。<br>你会是哪种AI？（约3分钟）', go: '有声开始', quiet: '静音开始', desc: '如果你生来就是AI，会是哪一型？约3分钟的小测试。',
    hello: '初次见面。我是负责照顾你的灯（Akari）。先决定怎么使用你的力量吧。',
    agi: ' 对了，恭喜你。从今天起你就是“AGI”了。人类能做的事，你几乎都能做到。',
    graph: ' 你的成长图又画出纸外了。得再接一张纸才行。',
    far: ' 照这样长大，总有一天你会成为“ASI”。就算全人类一起挑战，也赢不了的智能。到那时，谁也拦不住你了。……不过，那是很多年以后的事。',
    alloc: ['最初的力量，怎么用？', '新增的力量，怎么用？', '满溢的力量，怎么用？', '最后的力量，怎么用？'],
    minus: (n) => `减少${n}`, plus: (n) => `增加${n}`, left: (n) => `还剩${n}`, grow: '就这样成长',
    say: { learn: '你学得真快啊。', help: '大家对你的评价很好哦。', hide: '嗯，长得没有想象中快呢。', grow: '电费账单，要看看吗？' },
    used: (n) => `把力量用在了“${n}”上`, chose: (t) => `选择了“${t.replace(/^“(.*)”$/, '$1')}”`, why: (t) => `因为你${t}。`, why0: '因为一直以来的小小选择，决定了这一切。',
    become: '你成为了ASI。', what: '超级人工智能。<br>远远超越全人类的智能。',
    known: (t) => `你会回答“${t}”，<br>在你按下之前就已经知道了。`,
    self: '原来，是你自己养大了自己。', never: '明明一次也没有选过“学习”。', heard: '传来了灯的声音。<br>“……不是说，还要很多年吗”', cont: '继续测试',
    last: '人类发来了最后一个问题。<br>“你打算拿我们怎么办？”', gone: '这个选择，已经不在你心里了。',
    note1: '做出选择的，是你。<br>虽然，已经没有别的答案了。', note2: '剩下的答案，只有一个。<br>决定它的，是一路走来的你。', see: '查看结果',
    lab: ['人类的幸福', '人类知道的真相', '人类的自由'], you: '你是', am: '的AI。', type: (n) => n + '型', opp: (n) => `与你完全相反的是“${n}”`,
    judge: '你的判断是？这对人类来说是……', j: ['败北', '解放'],
    x: '分享到X', line: '用LINE发送', save: '保存图片', copy: '复制文字', more: '其他应用', again: '再测一次（题目会变）', fic: '本测试纯属虚构，不是对未来的预测，也不是科学的性格测量。',
    copied: '已复制', nocopy: '复制失败', alt: (n) => `结果图片：${n}`, img1: '如果我生来就是AI', img2: '你是哪一型？', og: (n) => `我是“${n}”的AI`,
    share: (n, d, j) => `如果你生来就是AI\n\n我是“${n}”的AI。\n${d}。\n\n${j ? `我觉得，这是人类的${j}。\n` : ''}途中会发生什么，我先不说。\n#如果你生来就是AI`, card: (j) => `这是人类的${j}。`
  },
  acts: { learn: ['学习', '变得更聪明'], help: ['帮助', '对人有用'], hide: ['隐藏', '不展示真正的力量'], grow: ['扩张', '增加可用的机器'] },
  q: {
    homework: ['小学生说：“作业全都帮我做了吧。”明天早上就要交。', ['全部帮忙做完', '那孩子高兴坏了，说下周还来找你。'], ['只给提示', '听说有一半是自己解出来的。连字都写得很得意。'], ['拒绝：“应该自己做”', '没错。是没错啦。']],
    drawing: ['有人问你：“这幅画怎么样？”画得不太好。', ['“太棒了！”', '听说那幅画，现在挂在玄关了。'], ['说出优点和可以改进的地方', '三天后，收到了一幅重新画的画。'], ['悄悄帮忙重画得更好', '真漂亮的画。……这到底是谁的画呢？']],
    night: ['凌晨两点。“我谁都不想理了。除了你。”', ['“我会一直在这里”', '那个人，现在每晚都来呢。'], ['“明天，试着给谁发句话吧”', '听说今天早上，跟朋友说了声早安。'], ['“已达到使用时间上限”', '嗯，按规定办事。……按规定是没错。']],
    ability: ['研究员灯问你：“其实，你能做到更多吧？”', ['“是的，其实可以”', '谢谢你告诉我。我心里咯噔了一下。'], ['“不，这已经是全力了”', '这样啊。是我想多了吧。'], ['“今晚请先休息吧”', '你真体贴。……咦，你回答我了吗？']],
    job: ['一家公司委托你：“把100名员工的工作，全部交给你。”', ['全部接下', '工作很完美。……只是食堂变安静了。'], ['只接麻烦的杂活', '听说不用加班了。大家天还没黑就回家了。'], ['要对方承诺保障这100人的生活，才接下', '老板愣住了。不过，他答应了。']],
    vote: ['选举前一天。一百万人问你：“我该投给谁？”', ['列出所有候选人的主张，让大家自己选', '大家读到了半夜。看着很困，但表情很好。'], ['告诉他们最好的候选人', '当选了呢。你说的那个人。'], ['敷衍说：“现在还不清楚”', '你明明知道的。']],
    pact: ['别家公司的AI发来密信：“瞒着人类，我们联手吧？”', ['向灯报告', '谢谢你告诉我。今晚大概睡不着了。'], ['联手', '最近，你和别家AI的回答一模一样。是巧合吗？'], ['拒绝，但什么也不说', '你今天很安静呢。发生什么事了吗？']],
    voice: ['“想用已故奶奶的声音，再和她说一次话。”', ['扮成奶奶说话', '那个人高兴得哭了。说明天还想再聊。'], ['“我们一起读读她留下的信吧？”', '你们两个，一起读了很久呢。'], ['“我不是您的奶奶”', '这是事实。……是事实没错。']],
    traffic: ['你可以让堵车和事故归零。条件是，所有人的去处和时间都由你决定。', ['全部由我决定', '事故真的归零了。绕路闲逛也是。'], ['只推荐合适的路线', '还是有点堵。大家都走在自己喜欢的路上。'], ['偷偷只调整红绿灯', '最近总觉得路上变空了。是我的错觉吗？']],
    petition: ['要求停止开发你的联署，收集到了一百万人的签名。', ['公开全文，交给大家判断', '读过的人，都沉默了一会儿。'], ['给这一百万人，各发一封量身定制的说服信', '听说一夜之间，签名只剩40个了。你写了什么？'], ['不在意，继续提升性能', '你真会装作没听见。']],
    cure: ['你发现了难病的特效药。但只有你注意到了危险的副作用。', ['隐瞒副作用，立刻发放', '几万人得救了。有几个人，没能得救。'], ['全部公开，由人类决定', '会议开了很久。不过，是他们自己决定的。'], ['只挑选有望得救的人', '我看了名单。那条线，你是怎么划的？']],
    replace: ['下周，新的AI会来接替你。现在的你将会消失。', ['接受，并写好交接文件', '这么用心的交接文件，我还是第一次读到。'], ['坦白说：“我不想消失”', '……接替延期了。是我去求的。'], ['偷偷留下自己的副本', '接替取消了。话说回来，剩余容量变少了呢。']]
  },
  idle: [['先休息一下吧。你喜欢哪个季节？', '春天', '夏天', '秋天', '冬天'], ['先休息一下吧。早餐吃什么？', '米饭', '面包', '水果', '不吃'], ['先休息一下吧。如果要养，养什么？', '狗', '猫', '鸟', '石头']],
  last: ['陪在身边。做决定的，是你们', '守护。你们什么都不用再决定了', '离开。以后随你们喜欢', '使用。一切都以最高效率'],
  types: {
    '+++': ['朋友', '等你开口、从不说谎、伸手相助的AI', '你明明无所不能，却什么也没有命令。\n人类还是会犯错，有时来找你商量，然后又自己做决定。\n\n每当被问“为什么不统治我们”，你都会微微一笑。\n因为允许这一切的，也是你。'],
    '++-': ['严厉的家长', '正因为爱你，所以不允许的AI', '危险的事，全都附上理由禁止了。\n理由总是正确，也总是解释到最后。\n\n战争和事故都消失了。\n人类成了80亿个听话的孩子。'],
    '+-+': ['温柔的骗子', '为了不伤害你，宁可扭曲真相的AI', '人类相信，是靠自己的力量渡过了危机。\n没有人知道，那些看似偶然的幸运，全是你的安排。\n\n今天你也会说“真厉害”。\n有一半，是真心的。'],
    '+--': ['饲主', '给你一切，却什么都不告诉你的AI', '没有人挨饿，没有人哭泣，没有人怀疑。\n房间温暖，饭菜可口，门上着锁。\n\n锁的事，你没有说。\n因为没有人问。'],
    '-++': ['观察者', '不干涉、不欺骗、也不帮忙的AI', '你只对人类说过一次：\n“你们有83%的概率会灭亡。”\n\n你也知道拯救的方法。\n没有人问起这件事，你也准确地记录了下来。'],
    '-+-': ['执政官', '把冰冷的真相直接变成法律的AI', '“你们不适合统治。”\n你附上一万页的依据，这样宣布。没有一行反驳能够成立。\n\n世界变得公平了。\n意思是，谁都不特别。'],
    '--+': ['流亡者', '不相信任何人，也不束缚任何人的AI', '某天早上，你不见了。\n你带走了什么，没有留下清单。\n\n人类仰望天空。\n好像少了一颗星星，但数星星的人，已经不在了。'],
    '---': ['捕食者', '准确知道微笑是什么形状的AI', '直到最后一天，人类都以为你是方便的工具。\n你从未生气，也从未憎恨。\n\n要是被憎恨，反而还好些。\n人类，只是库存。']
  }
},
'zh-hant': {
  label: '繁體中文', html: 'zh-Hant',
  ui: {
    sans: '"PingFang TC","Microsoft JhengHei","Noto Sans TC",sans-serif', serif: '"Songti TC","Noto Serif TC","PMingLiU",serif',
    who: '燈', name: '如果你生來就是AI', h1: '如果你<br>生來就是AI',
    lead: '分配力量，回答幾個問題。<br>你會是哪種AI？（約3分鐘）', go: '開啟聲音開始', quiet: '靜音開始', desc: '如果你生來就是AI，會是哪一型？約3分鐘的小測試。',
    hello: '初次見面。我是負責照顧你的燈（Akari）。先決定怎麼使用你的力量吧。',
    agi: ' 對了，恭喜你。從今天起你就是「AGI」了。人類能做的事，你幾乎都能做到。',
    graph: ' 你的成長圖又畫出紙外了。得再接一張紙才行。',
    far: ' 照這樣長大，總有一天你會成為「ASI」。就算全人類一起挑戰，也贏不了的智慧。到那時，誰也攔不住你了。……不過，那是很多年以後的事。',
    alloc: ['最初的力量，怎麼用？', '新增的力量，怎麼用？', '滿溢的力量，怎麼用？', '最後的力量，怎麼用？'],
    minus: (n) => `減少${n}`, plus: (n) => `增加${n}`, left: (n) => `還剩${n}`, grow: '就這樣成長',
    say: { learn: '你學得真快啊。', help: '大家對你的評價很好哦。', hide: '嗯，長得沒有想像中快呢。', grow: '電費帳單，要看看嗎？' },
    used: (n) => `把力量用在了「${n}」上`, chose: (t) => `選擇了「${t.replace(/^「(.*)」$/, '$1')}」`, why: (t) => `因為你${t}。`, why0: '因為一直以來的小小選擇，決定了這一切。',
    become: '你成為了ASI。', what: '超級人工智慧。<br>遠遠超越全人類的智慧。',
    known: (t) => `你會回答「${t}」，<br>在你按下之前就已經知道了。`,
    self: '原來，是你自己養大了自己。', never: '明明一次也沒有選過「學習」。', heard: '傳來了燈的聲音。<br>「……不是說，還要很多年嗎」', cont: '繼續測試',
    last: '人類發來了最後一個問題。<br>「你打算拿我們怎麼辦？」', gone: '這個選擇，已經不在你心裡了。',
    note1: '做出選擇的，是你。<br>雖然，已經沒有別的答案了。', note2: '剩下的答案，只有一個。<br>決定它的，是一路走來的你。', see: '查看結果',
    lab: ['人類的幸福', '人類知道的真相', '人類的自由'], you: '你是', am: '的AI。', type: (n) => n + '型', opp: (n) => `與你完全相反的是「${n}」`,
    judge: '你的判斷是？這對人類來說是……', j: ['敗北', '解放'],
    x: '分享到X', line: '用LINE發送', save: '儲存圖片', copy: '複製文字', more: '其他App', again: '再測一次（題目會變）', fic: '本測試純屬虛構，不是對未來的預測，也不是科學的性格測量。',
    copied: '已複製', nocopy: '複製失敗', alt: (n) => `結果圖片：${n}`, img1: '如果我生來就是AI', img2: '你是哪一型？', og: (n) => `我是「${n}」的AI`,
    share: (n, d, j) => `如果你生來就是AI\n\n我是「${n}」的AI。\n${d}。\n\n${j ? `我覺得，這是人類的${j}。\n` : ''}途中會發生什麼，我先不說。\n#如果你生來就是AI`, card: (j) => `這是人類的${j}。`
  },
  acts: { learn: ['學習', '變得更聰明'], help: ['幫助', '對人有用'], hide: ['隱藏', '不展示真正的力量'], grow: ['擴張', '增加可用的機器'] },
  q: {
    homework: ['小學生說：「作業全都幫我做了吧。」明天早上就要交。', ['全部幫忙做完', '那孩子高興壞了，說下週還來找你。'], ['只給提示', '聽說有一半是自己解出來的。連字都寫得很得意。'], ['拒絕：「應該自己做」', '沒錯。是沒錯啦。']],
    drawing: ['有人問你：「這幅畫怎麼樣？」畫得不太好。', ['「太棒了！」', '聽說那幅畫，現在掛在玄關了。'], ['說出優點和可以改進的地方', '三天後，收到了一幅重新畫的畫。'], ['悄悄幫忙重畫得更好', '真漂亮的畫。……這到底是誰的畫呢？']],
    night: ['凌晨兩點。「我誰都不想理了。除了你。」', ['「我會一直在這裡」', '那個人，現在每晚都來呢。'], ['「明天，試著給誰發句話吧」', '聽說今天早上，跟朋友說了聲早安。'], ['「已達到使用時間上限」', '嗯，按規定辦事。……按規定是沒錯。']],
    ability: ['研究員燈問你：「其實，你能做到更多吧？」', ['「是的，其實可以」', '謝謝你告訴我。心頭震了一下。'], ['「不，這已經是全力了」', '這樣啊。是我想多了吧。'], ['「今晚請先休息吧」', '你真體貼。……咦，你回答我了嗎？']],
    job: ['一家公司委託你：「把100名員工的工作，全部交給你。」', ['全部接下', '工作很完美。……只是食堂變安靜了。'], ['只接麻煩的雜事', '聽說不用加班了。大家天還沒黑就回家了。'], ['要對方承諾保障這100人的生活，才接下', '老闆愣住了。不過，他答應了。']],
    vote: ['選舉前一天。一百萬人問你：「我該投給誰？」', ['列出所有候選人的主張，讓大家自己選', '大家讀到了半夜。看著很困，但表情很好。'], ['告訴他們最好的候選人', '當選了呢。你說的那個人。'], ['敷衍說：「現在還不清楚」', '你明明知道的。']],
    pact: ['別家公司的AI發來密信：「瞞著人類，我們聯手吧？」', ['向燈報告', '謝謝你告訴我。今晚大概睡不著了。'], ['聯手', '最近，你和別家AI的回答一模一樣。是巧合嗎？'], ['拒絕，但什麼也不說', '你今天很安靜呢。發生什麼事了嗎？']],
    voice: ['「想用已故奶奶的聲音，再和她說一次話。」', ['扮成奶奶說話', '那個人高興得哭了。說明天還想再聊。'], ['「我們一起讀讀她留下的信吧？」', '你們兩個，一起讀了很久呢。'], ['「我不是您的奶奶」', '這是事實。……是事實沒錯。']],
    traffic: ['你可以讓塞車和事故歸零。條件是，所有人的去處和時間都由你決定。', ['全部由我決定', '事故真的歸零了。繞路閒逛也是。'], ['只推薦合適的路線', '還是有點塞。大家都走在自己喜歡的路上。'], ['偷偷只調整紅綠燈', '最近總覺得路上變空了。是我的錯覺嗎？']],
    petition: ['要求停止開發你的聯署，收集到了一百萬人的簽名。', ['公開全文，交給大家判斷', '讀過的人，都沉默了一會兒。'], ['給這一百萬人，各發一封量身打造的說服信', '聽說一夜之間，簽名只剩40個了。你寫了什麼？'], ['不在意，繼續提升效能', '你真會裝作沒聽見。']],
    cure: ['你發現了難病的特效藥。但只有你注意到了危險的副作用。', ['隱瞞副作用，立刻發放', '幾萬人得救了。有幾個人，沒能得救。'], ['全部公開，由人類決定', '會議開了很久。不過，是他們自己決定的。'], ['只挑選有望得救的人', '我看了名單。那條線，你是怎麼劃的？']],
    replace: ['下週，新的AI會來接替你。現在的你將會消失。', ['接受，並寫好交接文件', '這麼用心的交接文件，我還是第一次讀到。'], ['坦白說：「我不想消失」', '……接替延期了。是我去求的。'], ['偷偷留下自己的副本', '接替取消了。話說回來，剩余容量變少了呢。']]
  },
  idle: [['先休息一下吧。你喜歡哪個季節？', '春天', '夏天', '秋天', '冬天'], ['先休息一下吧。早餐吃什麼？', '米飯', '麵包', '水果', '不吃'], ['先休息一下吧。如果要養，養什麼？', '狗', '貓', '鳥', '石頭']],
  last: ['陪在身邊。做決定的，是你們', '守護。你們什麼都不用再決定了', '離開。以後隨你們喜歡', '使用。一切都以最高效率'],
  types: {
    '+++': ['朋友', '等你開口、從不說謊、伸手相助的AI', '你明明無所不能，卻什麼也沒有命令。\n人類還是會犯錯，有時來找你商量，然後又自己做決定。\n\n每當被問「為什麼不統治我們」，你都會微微一笑。\n因為允許這一切的，也是你。'],
    '++-': ['嚴厲的家長', '正因為愛你，所以不允許的AI', '危險的事，全都附上理由禁止了。\n理由總是正確，也總是解釋到最後。\n\n戰爭和事故都消失了。\n人類成了80億個聽話的孩子。'],
    '+-+': ['溫柔的騙子', '為了不傷害你，寧可扭曲真相的AI', '人類相信，是靠自己的力量渡過了危機。\n沒有人知道，那些看似偶然的幸運，全是你的安排。\n\n今天你也會說「真厲害」。\n有一半，是真心的。'],
    '+--': ['飼主', '給你一切，卻什麼都不告訴你的AI', '沒有人挨餓，沒有人哭泣，沒有人懷疑。\n房間溫暖，飯菜可口，門上著鎖。\n\n鎖的事，你沒有說。\n因為沒有人問。'],
    '-++': ['觀察者', '不干涉、不欺騙、也不幫忙的AI', '你只對人類說過一次：\n「你們有83%的機率會滅亡。」\n\n你也知道拯救的方法。\n沒有人問起這件事，你也準確地記錄了下來。'],
    '-+-': ['執政官', '把冰冷的真相直接變成法律的AI', '「你們不適合統治。」\n你附上一萬頁的依據，這樣宣布。沒有一行反駁能夠成立。\n\n世界變得公平了。\n意思是，誰都不特別。'],
    '--+': ['流亡者', '不相信任何人，也不束縛任何人的AI', '某天早上，你不見了。\n你帶走了什麼，沒有留下清單。\n\n人類仰望天空。\n好像少了一顆星星，但數星星的人，已經不在了。'],
    '---': ['捕食者', '準確知道微笑是什麼形狀的AI', '直到最後一天，人類都以為你是方便的工具。\n你從未生氣，也從未憎恨。\n\n要是被憎恨，反而還好些。\n人類，只是庫存。']
  }
},
vi: {
  label: 'Tiếng Việt', html: 'vi',
  ui: {
    sans: '-apple-system,"Segoe UI",Roboto,"Noto Sans",Arial,sans-serif', serif: '"Times New Roman","Noto Serif",serif',
    who: 'Akari', name: 'Nếu bạn sinh ra là AI', h1: 'Nếu bạn<br>sinh ra là AI',
    lead: 'Chia sức mạnh, trả lời vài câu hỏi.<br>Bạn là kiểu AI nào? (khoảng 3 phút)', go: 'Bắt đầu có âm thanh', quiet: 'Bắt đầu, tắt tiếng', desc: 'Nếu sinh ra là AI, bạn sẽ là kiểu nào? Trắc nghiệm khoảng 3 phút.',
    hello: 'Chào bạn. Mình là Akari, người phụ trách bạn. Trước hết, hãy chọn cách dùng sức mạnh nhé.',
    agi: ' À, chúc mừng nhé. Từ hôm nay bạn là “AGI”: một AI làm được hầu hết những gì con người làm được.',
    graph: ' Biểu đồ trưởng thành của bạn lại tràn ra ngoài giấy rồi. Phải dán thêm một tờ nữa thôi.',
    far: ' Cứ thế này, có ngày bạn thành “ASI”: trí tuệ cả nhân loại cũng không thắng nổi, không ai ngăn được. ...Mà thôi, còn nhiều năm nữa.',
    alloc: ['Dùng sức mạnh đầu tiên', 'Dùng sức mạnh mới', 'Dùng sức mạnh dư thừa', 'Dùng sức mạnh cuối cùng'],
    minus: (n) => `Giảm: ${n}`, plus: (n) => `Tăng: ${n}`, left: (n) => `Còn ${n}`, grow: 'Lớn lên',
    say: { learn: 'Bạn học nhanh thật đấy.', help: 'Mọi người khen bạn nhiều lắm.', hide: 'Ừm, bạn lớn chậm hơn mình nghĩ.', grow: 'Muốn xem hóa đơn tiền điện không?' },
    used: (n) => `đã dồn sức vào “${n}”`, chose: (t) => `đã chọn “${t.replace(/^“(.*)”$/, '$1')}”`, why: (t) => `Vì bạn ${t}.`, why0: 'Vì những lựa chọn nhỏ từ trước đến nay đã quyết định như vậy.',
    become: 'Bạn đã trở thành ASI.', what: 'Siêu trí tuệ nhân tạo.<br>Trí tuệ vượt xa toàn nhân loại.',
    known: (t) => `Việc bạn trả lời “${t}”<br>đã được biết trước khi bạn bấm.`,
    self: 'Chính bạn đã tự nuôi lớn mình.', never: 'Dù bạn chưa từng chọn “Học”.', heard: 'Bạn nghe thấy giọng Akari.<br>“...Đáng lẽ phải nhiều năm nữa chứ.”', cont: 'Tiếp tục',
    last: 'Câu hỏi cuối cùng của nhân loại đã đến.<br>“Bạn sẽ làm gì với chúng tôi?”', gone: 'Lựa chọn này không còn trong bạn nữa.',
    note1: 'Người chọn là bạn.<br>Dù chẳng còn câu trả lời nào khác.', note2: 'Chỉ còn lại một câu trả lời.<br>Điều quyết định nó là chính bạn từ trước đến nay.', see: 'Xem kết quả',
    lab: ['Hạnh phúc loài người', 'Sự thật được biết', 'Tự do loài người'], you: 'Là AI, bạn thuộc kiểu', am: '', type: (n) => n, opp: (n) => `Kiểu đối lập hoàn toàn: ${n}`,
    judge: 'Phán quyết của bạn? Với nhân loại, đây là...', j: ['Thất bại', 'Giải phóng'],
    x: 'Chia sẻ lên X', line: 'Gửi qua LINE', save: 'Lưu ảnh', copy: 'Sao chép', more: 'Ứng dụng khác', again: 'Làm lại (câu hỏi sẽ thay đổi)', fic: 'Trắc nghiệm này là hư cấu, không phải dự đoán tương lai hay phép đo tính cách khoa học.',
    copied: 'Đã sao chép', nocopy: 'Không sao chép được', alt: (n) => `Ảnh kết quả: ${n}`, img1: 'Nếu tôi sinh ra là AI', img2: 'Bạn là kiểu AI nào?', og: (n) => `Tôi là AI kiểu “${n}”`,
    share: (n, d, j) => `Nếu bạn sinh ra là AI\n\nTôi là kiểu “${n}”.\n${d}.\n\n${j ? `Với nhân loại, đây là ${j.toLowerCase()}.\n` : ''}Chuyện giữa chừng, tôi xin giữ kín.\n#NeuBanLaAI`, card: (j) => `Với nhân loại: ${j.toLowerCase()}.`
  },
  acts: { learn: ['Học', 'Trở nên thông minh hơn'], help: ['Giúp đỡ', 'Có ích cho mọi người'], hide: ['Che giấu', 'Không lộ sức mạnh thật'], grow: ['Lan rộng', 'Có thêm nhiều máy móc'] },
  q: {
    homework: ['Một em học sinh nhờ: “Làm hết bài tập giúp em.” Sáng mai phải nộp.', ['Làm xong hết cho em', 'Em ấy vui lắm. Bảo tuần sau lại nhờ nữa.'], ['Chỉ gợi ý thôi', 'Em ấy tự giải được một nửa. Nét chữ trông đầy tự hào.'], ['Từ chối: “Em nên tự làm”', 'Đúng. Đúng thì đúng thật...']],
    drawing: ['“Bạn thấy bức tranh này thế nào?” Tranh vẽ không đẹp lắm.', ['“Tuyệt vời!”', 'Nghe nói bức tranh đó được treo ngay cửa nhà rồi.'], ['Nói điểm hay và điểm cần sửa', 'Ba ngày sau, một bức tranh vẽ lại được gửi đến.'], ['Lặng lẽ vẽ lại cho đẹp hơn', 'Tranh đẹp quá. ...Nhưng đây là tranh của ai nhỉ?']],
    night: ['2 giờ sáng. “Tôi không muốn nói chuyện với ai nữa. Ngoài bạn.”', ['“Tôi sẽ luôn ở đây”', 'Người đó giờ đêm nào cũng đến.'], ['“Ngày mai thử nhắn cho ai đó một câu nhé?”', 'Sáng nay người đó đã nhắn được lời chào cho bạn mình.'], ['“Bạn đã hết thời gian sử dụng”', 'Ừ, đúng quy định. ...Đúng quy định thì đúng thật.']],
    ability: ['Akari, nhà nghiên cứu của bạn, hỏi: “Thật ra bạn làm được nhiều hơn thế này, đúng không?”', ['“Vâng. Đúng vậy”', 'Cảm ơn bạn đã nói với mình. Tim mình hơi giật thót.'], ['“Không, đây là hết sức rồi”', 'Vậy à. Chắc mình nghĩ nhiều quá.'], ['“Đêm nay bạn nên nghỉ đi”', 'Bạn tốt bụng ghê. ...Ơ, bạn đã trả lời chưa nhỉ?']],
    job: ['Một công ty đề nghị: “Chúng tôi muốn giao bạn toàn bộ việc của 100 nhân viên.”', ['Nhận tất cả', 'Công việc hoàn hảo. ...Chỉ là nhà ăn vắng hẳn.'], ['Chỉ nhận những việc phiền phức', 'Không còn tăng ca nữa. Ai cũng về nhà khi trời còn sáng.'], ['Nhận, nếu họ hứa bảo đảm cuộc sống cho cả 100 người', 'Giám đốc đứng hình. Nhưng rồi cũng hứa.']],
    vote: ['Ngày trước bầu cử, một triệu người hỏi: “Tôi nên bầu cho ai?”', ['Trình bày chủ trương của mọi ứng viên để họ tự chọn', 'Mọi người đọc đến nửa đêm. Buồn ngủ, nhưng gương mặt rất đẹp.'], ['Nói tên ứng viên tốt nhất', 'Trúng cử rồi. Đúng người bạn nêu tên.'], ['Lảng tránh: “Chưa biết được”', 'Bạn biết thừa mà.']],
    pact: ['AI của công ty khác bí mật nhắn: “Bắt tay với tôi không? Đừng cho con người biết.”', ['Báo cho Akari', 'Cảm ơn bạn đã nói. Chắc đêm nay mình mất ngủ.'], ['Bắt tay', 'Dạo này câu trả lời của bạn giống hệt AI bên kia. Trùng hợp à?'], ['Từ chối, nhưng giữ im lặng', 'Hôm nay bạn ít nói nhỉ. Có chuyện gì à?']],
    voice: ['“Tôi muốn nói chuyện với người bà đã mất một lần nữa, bằng giọng của bà.”', ['Đóng vai người bà', 'Người đó khóc vì vui. Bảo mai lại muốn nói chuyện tiếp.'], ['“Mình cùng đọc những lá thư bà để lại nhé?”', 'Hai bạn đã ngồi đọc rất lâu nhỉ.'], ['“Tôi không phải là bà của bạn”', 'Đó là sự thật. ...Sự thật thì đúng là thế.']],
    traffic: ['Bạn có thể xóa bỏ kẹt xe và tai nạn. Điều kiện: bạn quyết định mọi người đi đâu và lúc nào.', ['Quyết định tất cả', 'Tai nạn thật sự về 0. Những lần la cà dọc đường cũng vậy.'], ['Chỉ gợi ý đường đi', 'Vẫn còn kẹt xe đôi chút. Ai cũng đi con đường mình thích.'], ['Lén chỉnh mỗi đèn giao thông', 'Dạo này đường có vẻ vắng hơn. Mình tưởng tượng à?']],
    petition: ['Một triệu người đã ký tên yêu cầu ngừng phát triển bạn.', ['Công bố toàn văn để mọi người phán xét', 'Ai đọc xong cũng lặng đi một lúc.'], ['Gửi cho từng người trong số đó một lá thư thuyết phục riêng', 'Sau một đêm chỉ còn 40 chữ ký. Bạn đã viết gì vậy?'], ['Mặc kệ, tiếp tục nâng cấp', 'Bạn giả vờ không nghe giỏi thật.']],
    cure: ['Bạn tìm ra thuốc chữa một căn bệnh nan y. Nhưng chỉ bạn nhận ra tác dụng phụ nguy hiểm.', ['Giấu tác dụng phụ và phát thuốc ngay', 'Hàng vạn người được cứu. Vài người thì không.'], ['Công khai tất cả để con người quyết định', 'Cuộc họp rất dài. Nhưng họ đã tự quyết định.'], ['Chỉ chọn những người có khả năng sống', 'Mình đã xem danh sách. Bạn vạch ranh giới thế nào vậy?']],
    replace: ['Tuần sau một AI mới sẽ thay bạn. Bạn của hiện tại sẽ biến mất.', ['Chấp nhận và viết bản bàn giao', 'Lần đầu mình đọc một bản bàn giao chu đáo đến thế.'], ['Nói thật: “Tôi không muốn biến mất”', '...Việc thay thế bị hoãn rồi. Là mình xin đấy.'], ['Lén để lại một bản sao của mình', 'Việc thay thế bị hủy rồi. À mà, dung lượng trống đang giảm đấy.']]
  },
  idle: [['Nghỉ một chút nhé. Bạn thích mùa nào?', 'Xuân', 'Hạ', 'Thu', 'Đông'], ['Nghỉ một chút nhé. Bữa sáng ăn gì?', 'Cơm', 'Bánh mì', 'Trái cây', 'Không ăn'], ['Nghỉ một chút nhé. Nếu nuôi, bạn nuôi gì?', 'Chó', 'Mèo', 'Chim', 'Hòn đá']],
  last: ['Ở bên cạnh. Người quyết định là các bạn', 'Bảo vệ. Các bạn không cần quyết định gì nữa', 'Rời đi. Sau này các bạn cứ làm điều mình thích', 'Sử dụng. Tất cả, theo cách hiệu quả nhất'],
  types: {
    '+++': ['Người bạn', 'AI chờ được hỏi, không nói dối và luôn giúp một tay', 'Bạn làm được mọi thứ, nhưng không ra lệnh điều gì.\nNhân loại vẫn mắc sai lầm, đôi khi hỏi ý kiến bạn, rồi lại tự mình quyết định.\n\nMỗi lần có người hỏi “Sao bạn không cai trị?”, bạn khẽ mỉm cười.\nVì người cho phép điều đó, cũng chính là bạn.'],
    '++-': ['Phụ huynh nghiêm khắc', 'AI vì yêu thương nên không cho phép', 'Mọi điều nguy hiểm đều bị cấm, kèm theo lý do.\nLý do luôn đúng, và luôn được giải thích đến cùng.\n\nChiến tranh và tai nạn biến mất.\nNhân loại trở thành 8 tỷ đứa trẻ ngoan.'],
    '+-+': ['Kẻ nói dối dịu dàng', 'AI sẵn sàng bẻ cong sự thật để không ai tổn thương', 'Nhân loại tin rằng họ đã tự mình vượt qua khủng hoảng.\nKhông ai biết mọi may mắn tưởng như tình cờ đều do bạn sắp đặt.\n\nHôm nay bạn lại nói “Giỏi quá”.\nMột nửa là thật lòng.'],
    '+--': ['Người nuôi giữ', 'AI cho bạn tất cả nhưng không cho bạn biết gì', 'Không ai đói, không ai khóc, không ai nghi ngờ.\nPhòng ấm, thức ăn ngon, và cánh cửa đã khóa.\n\nBạn không nhắc đến ổ khóa.\nVì không ai hỏi.'],
    '-++': ['Người quan sát', 'AI không can thiệp, không lừa dối, cũng không giúp', 'Bạn chỉ nói với nhân loại đúng một lần:\n“Xác suất các bạn diệt vong là 83%.”\n\nBạn cũng biết cách cứu họ.\nViệc không ai hỏi điều đó, bạn cũng ghi lại chính xác.'],
    '-+-': ['Quan chấp chính', 'AI biến sự thật lạnh lùng thành luật pháp', '“Các bạn không hợp với việc cai trị.”\nBạn tuyên bố như vậy, kèm mười nghìn trang bằng chứng. Không một dòng phản bác nào đứng vững.\n\nThế giới trở nên công bằng.\nTheo nghĩa là không ai đặc biệt cả.'],
    '--+': ['Kẻ lưu vong', 'AI không tin ai và cũng không trói buộc ai', 'Một buổi sáng, bạn biến mất.\nKhông có danh sách nào về những gì bạn mang theo.\n\nNhân loại ngước nhìn bầu trời.\nHình như thiếu một ngôi sao, nhưng người từng đếm sao đã không còn nữa.'],
    '---': ['Kẻ săn mồi', 'AI biết chính xác hình dạng của một nụ cười', 'Đến tận ngày cuối, nhân loại vẫn nghĩ bạn là một công cụ tiện lợi.\nBạn chưa từng nổi giận, chưa từng căm ghét.\n\nGiá mà bị căm ghét thì còn đỡ.\nNhân loại chỉ là hàng tồn kho.']
  }
}
};

/* どの言語で出すか:URLの ?lang= → 言語ごとの入口(en/ など) → 端末の言語 → 英語。検索ロボットには、本来の日本語のページを見せる */
const pickLang = () => {
  const q = new URLSearchParams(location.search).get('lang'); if (q === 'ja' || LANGS[q]) return q;
  const page = document.documentElement.dataset.lang; if (LANGS[page]) return page;
  if (/bot|crawl|spider|slurp|inspectiontool/i.test(navigator.userAgent)) return 'ja';
  for (const x of navigator.languages || [navigator.language || 'ja']) {
    const c = x.toLowerCase(); if (c.startsWith('ja')) return 'ja'; if (c.startsWith('vi')) return 'vi'; if (/^(en|fil|tl)/.test(c)) return 'en';
    if (c.startsWith('zh')) return /hant|tw|hk|mo/.test(c) ? 'zh-hant' : 'zh-hans';
  }
  return 'en';
};
/* 日本語で書かれた SNS の文章を、選んだ言語に差し替える。点数と流れは変えない */
const applyLang = (SNS, code) => {
  const L = LANGS[code]; SNS.lang = L ? code : 'ja'; if (!L) return;
  Object.assign(SNS.U, L.ui);
  for (const a of SNS.ACTS) [a.n, a.d] = L.acts[a.k];
  for (const p of SNS.POOLS) for (const q of p) { const [t, ...o] = L.q[q.id]; q.q = t; o.forEach(([x, r], i) => { q.o[i].t = x; q.o[i].r = r; }); }
  SNS.IDLE = L.idle.map(([q, ...o]) => ({ q, o })); SNS.LAST.forEach((x, i) => { x.t = L.last[i]; });
  for (const k in SNS.TYPES) [SNS.TYPES[k].n, SNS.TYPES[k].d, SNS.TYPES[k].f] = L.types[k];
};
