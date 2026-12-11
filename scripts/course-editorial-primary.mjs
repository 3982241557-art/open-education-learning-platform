/**
 * 课程编辑文案 · 小学卷（P001…P005 · 6–10岁）
 * ============================================
 *
 * 收录《万物皆数学》小学学段的 5 课，三语文案完整。
 *
 * 内容依据
 * --------
 *
 * 每一份文案都紧扣该视频的真实讲解内容——由 Whisper 对桌面
 * 原始视频逐句听写得到（缓存见 ``scripts/.cache/transcripts/``）。
 *
 * 语言风格
 * --------
 *
 * 6–10 岁的孩子：短句、生活画面、少术语。English 同样是给孩子读的
 * 简单句子，不是成人学术腔。
 */

/** 三语文本。 */
function t(zhCN, zhTW, en) {
  return { "zh-CN": zhCN, "zh-TW": zhTW, en };
}

/** 三语列表。 */
function l(zhCN, zhTW, en) {
  return { "zh-CN": zhCN, "zh-TW": zhTW, en };
}

/** 小学卷文案（按站内编号索引）。 */
export const EDITORIAL_PRIMARY = {
  /* ══════════════ P001 · 正负数 ══════════════ */
  /* ══════════════ P001 · 一一对应 ══════════════ */
  P001: {
    title: t("一一对应：不用数数也能比多少", "一一對應：不用數數也能比多少", "One-to-One Matching: Comparing Without Counting"),
    summary: t(
      "一群乱跑的小朋友和一堆椅子，谁多谁少？不用一个个数，让每个小朋友坐一把椅子，看谁先没得配。",
      "一群亂跑的小朋友和一堆椅子，誰多誰少？不用一個個數，讓每個小朋友坐一把椅子，看誰先沒得配。",
      "A crowd of kids and a pile of chairs: which is more? Instead of counting, give each kid one chair and see who runs out first.",
    ),
    tags: [
      t("一一对应", "一一對應", "One-to-one"),
      t("比较多少", "比較多少", "Comparing"),
      t("集合大小", "集合大小", "Set size"),
    ],
    concept: {
      topic: t("把两样东西一个对一个配起来，配不上的那一边就更多。", "把兩樣東西一個對一個配起來，配不上的那一邊就更多。", "Pair things up one to one; the side with leftovers is bigger."),
      rule: t("配对到不能再配，落单的一方数量更多。", "配對到不能再配，落單的一方數量更多。", "Match until nothing else fits; the side left over has more."),
      insight: t("比大小不一定要数数，看「谁先没得配」就够了。", "比大小不一定要數數，看「誰先沒得配」就夠了。", "You need not count to compare: just see who runs out first."),
    },
    blueprint: {
      variable: t("小朋友的人数和椅子的把数。", "小朋友的人數和椅子的把數。", "How many kids and how many chairs."),
      action: t("让每个小朋友配一把椅子，拖动人数与椅数。", "讓每個小朋友配一把椅子，拖動人數與椅數。", "Pair each kid with a chair; drag the counts."),
      feedback: t("画面显示配对成功几对、谁落单。", "畫面顯示配對成功幾對、誰落單。", "The canvas shows how many pairs match and who is left over."),
      epiphany: t("落单的那一方更多，不用报出任何数字。", "落單的那一方更多，不用報出任何數字。", "The leftover side is bigger, without saying any number."),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [
      {
        stem: t("每个人坐一把椅子后，多出 2 把椅子，说明什么？", "每個人坐一把椅子後，多出 2 把椅子，說明什麼？", "After each kid sits, 2 chairs remain. What does that mean?"),
        options: l(["椅子比人多", "人比椅子多", "一样多", "无法判断"], ["椅子比人多", "人比椅子多", "一樣多", "無法判斷"], ["More chairs than kids", "More kids than chairs", "Equal", "Cannot tell"]),
        answer: 0,
        explain: t("椅子还有剩余，说明椅子更多。", "椅子還有剩餘，說明椅子更多。", "Chairs are left over, so there are more chairs."),
      },
      {
        stem: t("一一对应的最大好处是？", "一一對應的最大好處是？", "The biggest benefit of one-to-one matching?"),
        options: l(["不用数数也能比多少", "算得更快", "更整齐", "更容易记"], ["不用數數也能比多少", "算得更快", "更整齊", "更容易記"], ["Compare without counting", "Faster arithmetic", "Neater", "Easier to remember"]),
        answer: 0,
        explain: t("直接把两样东西配对，绕开抽象的计算。", "直接把兩樣東西配對，繞開抽象的計算。", "Pairing directly skips abstract calculation."),
      },
      {
        stem: t("5 个小朋友、5 把椅子，配对后会怎样？", "5 個小朋友、5 把椅子，配對後會怎樣？", "5 kids and 5 chairs: what happens after pairing?"),
        options: l(["刚好配完，一样多", "剩椅子", "剩人", "配不上"], ["剛好配完，一樣多", "剩椅子", "剩人", "配不上"], ["All matched, equal", "Chairs left", "Kids left", "Nothing matches"]),
        answer: 0,
        explain: t("一个对一个正好配完，说明一样多。", "一個對一個正好配完，說明一樣多。", "They pair exactly, so the counts are equal."),
      },
      {
        stem: t("3 个小朋友、5 把椅子，谁更多？", "3 個小朋友、5 把椅子，誰更多？", "3 kids and 5 chairs: which is more?"),
        options: l(["椅子", "小朋友", "一样多", "说不清"], ["椅子", "小朋友", "一樣多", "說不清"], ["Chairs", "Kids", "Equal", "Unclear"]),
        answer: 0,
        explain: t("每人一把后还多 2 把椅子，椅子更多。", "每人一把後還多 2 把椅子，椅子更多。", "Two chairs remain, so there are more chairs."),
      },
      {
        stem: t("配对过程中，什么时候说明有一方更多？", "配對過程中，什麼時候說明有一方更多？", "During pairing, when do you know one side is bigger?"),
        options: l(["有一方先没得配时", "数完以后", "颜色不同时", "一直都不知道"], ["有一方先沒得配時", "數完以後", "顏色不同時", "一直都不知道"], ["When one side runs out", "After counting", "When colours differ", "Never"]),
        answer: 0,
        explain: t("先被消耗完的一方更少，另一方就更多。", "先被消耗完的一方更少，另一方就更多。", "The side that runs out is smaller; the other is bigger."),
      },
      {
        stem: t("4 个小朋友、4 把椅子，再加 1 个小朋友，谁多？", "4 個小朋友、4 把椅子，再加 1 個小朋友，誰多？", "4 kids, 4 chairs, then 1 more kid: which is more?"),
        options: l(["小朋友", "椅子", "一样多", "无法判断"], ["小朋友", "椅子", "一樣多", "無法判斷"], ["Kids", "Chairs", "Equal", "Cannot tell"]),
        answer: 0,
        explain: t("5 人 4 椅，椅子不够，小朋友更多。", "5 人 4 椅，椅子不夠，小朋友更多。", "5 kids, 4 chairs: kids are left over."),
      },
      {
        stem: t("为什么一一对应能避免出错？", "為什麼一一對應能避免出錯？", "Why does one-to-one matching avoid mistakes?"),
        options: l(["不用一次记住两个数", "因为很快", "因为好看", "因为没有数字"], ["不用一次記住兩個數", "因為很快", "因為好看", "因為沒有數字"], ["You don't juggle two counts at once", "Because it's fast", "Because it looks nice", "Because there are no numbers"]),
        answer: 0,
        explain: t("大脑只需处理一对一的配对，不必同时点数两组。", "大腦只需處理一對一的配對，不必同時點數兩組。", "The brain handles one pair at a time instead of two counts at once."),
      },
      {
        stem: t("6 本书、4 个书架，一本书占一格，会剩下什么？", "6 本書、4 個書架，一本書占一格，會剩下什麼？", "6 books into 4 shelves, one book per slot: what remains?"),
        options: l(["2 本书", "2 个书架", "没有剩", "4 本书"], ["2 本書", "2 個書架", "沒有剩", "4 本書"], ["2 books", "2 shelves", "Nothing", "4 books"]),
        answer: 0,
        explain: t("6 − 4 = 2，还剩 2 本书没处放。", "6 − 4 = 2，還剩 2 本書沒處放。", "6 − 4 = 2, so 2 books have no slot."),
      },
      {
        stem: t("一一对应时，如果两边都不剩，说明？", "一一對應時，如果兩邊都不剩，說明？", "If nothing is left on either side, then?"),
        options: l(["两边一样多", "左边多", "右边多", "配错了"], ["兩邊一樣多", "左邊多", "右邊多", "配錯了"], ["Both are equal", "Left is more", "Right is more", "Mismatched"]),
        answer: 0,
        explain: t("全部成对，数量相等。", "全部成對，數量相等。", "All paired up means equal counts."),
      },
      {
        stem: t("下面哪种情况最适合用一一对应？", "下面哪種情況最適合用一一對應？", "Which case suits one-to-one matching best?"),
        options: l(["比较一筐苹果和一筐梨谁多", "算 23 + 45", "画一个三角形", "背乘法口诀"], ["比較一筐蘋果和一筐梨誰多", "算 23 + 45", "畫一個三角形", "背乘法口訣"], ["Comparing apples and pears", "Computing 23 + 45", "Drawing a triangle", "Reciting times tables"]),
        answer: 0,
        explain: t("比多少正是配对最擅长的场景。", "比多少正是配對最擅長的場景。", "Comparing counts is exactly what pairing does best."),
      },
    ],
  },

  /* ══════════════ P002 · 零的两层魔法 ══════════════ */
  P002: {
    title: t("零的两层魔法：占位与放大", "零的兩層魔法：占位與放大", "The Two Powers of Zero: Empty and Amplify"),
    summary: t(
      "零代表什么都没有，可放在 1 后面就变成了 10。它自己不占数值，却把前面的数字一路推到十位、百位。",
      "零代表什麼都沒有，可放在 1 後面就變成了 10。它自己不占數值，卻把前面的數字一路推到十位、百位。",
      "Zero stands for nothing, yet after 1 it makes 10. It holds an empty place while pushing the digits before it into tens and hundreds.",
    ),
    tags: [
      t("零", "零", "Zero"),
      t("占位", "占位", "Placeholder"),
      t("十进位置制", "十進位置制", "Place value"),
    ],
    concept: {
      topic: t("零既是「空」，也是「占位」：占住一个位置，让前面的数放大十倍。", "零既是「空」，也是「占位」：占住一個位置，讓前面的數放大十倍。", "Zero is both empty and a placeholder: it holds a spot so earlier digits grow ten times."),
      rule: t("每多一个 0，前面的数字就被推到更高一位。", "每多一個 0，前面的數字就被推到更高一位。", "Each extra 0 pushes the earlier digits one place higher."),
      insight: t("价签后面的一长串 0 藏着真实的放大作用，它们把价值推得更高。", "價籤後面的一長串 0 藏著真實的放大作用，它們把價值推得更高。", "The trailing zeros on a price tag do real amplification, pushing value higher."),
    },
    blueprint: {
      variable: t("零的个数与前面的数字。", "零的個數與前面的數字。", "How many zeros and the leading digit."),
      action: t("在数字后添加 0，观察它被推到哪一位。", "在數字後添加 0，觀察它被推到哪一位。", "Add zeros and watch the digit move to higher places."),
      feedback: t("画面显示每位上的数字与最终数值。", "畫面顯示每位上的數字與最終數值。", "The canvas shows each place and the final value."),
      epiphany: t("零自己空无一物，却稳稳托住了整数的底盘。", "零自己空無一物，卻穩穩托住了整數的底盤。", "Zero holds nothing, yet it steadies the whole number."),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [
      {
        stem: t("在 1 后面加一个 0，变成多少？", "在 1 後面加一個 0，變成多少？", "Add one 0 after 1:"),
        options: l(["10", "1", "2", "100"], ["10", "1", "2", "100"], ["10", "1", "2", "100"]),
        answer: 0,
        explain: t("0 占住个位，把 1 推到十位，变成 10。", "0 占住個位，把 1 推到十位，變成 10。", "The 0 holds the ones place and pushes 1 to tens, making 10."),
      },
      {
        stem: t("在 1 后面加两个 0，变成多少？", "在 1 後面加兩個 0，變成多少？", "Add two 0s after 1:"),
        options: l(["100", "10", "110", "20"], ["100", "10", "110", "20"], ["100", "10", "110", "20"]),
        answer: 0,
        explain: t("1 被推到百位，就是 100。", "1 被推到百位，就是 100。", "1 moves to hundreds, giving 100."),
      },
      {
        stem: t("零自己有没有数值？", "零自己有沒有數值？", "Does zero itself carry a value?"),
        options: l(["没有，它只占位", "有，等于 1", "有，等于 10", "有时有有时没有"], ["沒有，它只占位", "有，等於 1", "有，等於 10", "有時有有時沒有"], ["No, it only holds a place", "Yes, it's 1", "Yes, it's 10", "Sometimes"]),
        answer: 0,
        explain: t("零是空，但空出一个位置给别的数字。", "零是空，但空出一個位置給別的數字。", "Zero is empty, but it reserves a place for others."),
      },
      {
        stem: t("价签上的 500 元，后面的两个 0 表示什么？", "價籤上的 500 元，後面的兩個 0 表示什麼？", "On a 500-yuan tag, what do the two 0s do?"),
        options: l(["把 5 推到百位，放大价值", "表示不要钱", "表示打折", "没有作用"], ["把 5 推到百位，放大價值", "表示不要錢", "表示打折", "沒有作用"], ["Push 5 to hundreds, magnifying value", "It's free", "A discount", "Nothing"]),
        answer: 0,
        explain: t("两个 0 让 5 站到了百位，价值被放大。", "兩個 0 讓 5 站到了百位，價值被放大。", "Two zeros put 5 in the hundreds, magnifying the value."),
      },
      {
        stem: t("为什么说零是「绝对起点」？", "為什麼說零是「絕對起點」？", "Why is zero the absolute starting point?"),
        options: l(["数从零开始往上数", "零最大", "零最美", "零没有意义"], ["數從零開始往上數", "零最大", "零最美", "零沒有意義"], ["Counting starts from zero", "Zero is largest", "Zero is prettiest", "Zero is meaningless"]),
        answer: 0,
        explain: t("零是所有计数的起点，像空空的果篮。", "零是所有計數的起點，像空空的果籃。", "Zero is where counting begins, like an empty basket."),
      },
      {
        stem: t("30 里的 0 有什么作用？", "30 裡的 0 有什麼作用？", "What is the 0 doing in 30?"),
        options: l(["占住个位，让 3 表示 3 个十", "让数变 0", "没有作用", "表示 3"], ["占住個位，讓 3 表示 3 個十", "讓數變 0", "沒有作用", "表示 3"], ["Holding ones so 3 means three tens", "Making it zero", "Nothing", "Meaning 3"]),
        answer: 0,
        explain: t("0 占住个位，3 就稳稳站在十位。", "0 占住個位，3 就穩穩站在十位。", "The 0 holds the ones place so 3 sits in tens."),
      },
      {
        stem: t("100 和 10 相比，多出来的 0 做了什么？", "100 和 10 相比，多出來的 0 做了什麼？", "Compared with 10, what does the extra 0 in 100 do?"),
        options: l(["把 1 再往左推一位", "让数变小", "没有作用", "变成 0"], ["把 1 再往左推一位", "讓數變小", "沒有作用", "變成 0"], ["Pushes 1 one more place left", "Makes it smaller", "Nothing", "Turns it to 0"]),
        answer: 0,
        explain: t("多一个 0，1 就从十位到了百位。", "多一個 0，1 就從十位到了百位。", "One more 0 moves 1 from tens to hundreds."),
      },
      {
        stem: t("哪个数最大？", "哪個數最大？", "Which is largest?"),
        options: l(["1000", "100", "10", "1"], ["1000", "100", "10", "1"], ["1000", "100", "10", "1"]),
        answer: 0,
        explain: t("0 越多，1 站得越靠左，数值越大。", "0 越多，1 站得越靠左，數值越大。", "More zeros push 1 further left, so the value is larger."),
      },
      {
        stem: t("零放在一个数的最前面（如 05），会怎样？", "零放在一個數的最前面（如 05），會怎樣？", "A leading zero like 05 does what?"),
        options: l(["不改变数值", "变成 50", "变成 0", "变大十倍"], ["不改變數值", "變成 50", "變成 0", "變大十倍"], ["Doesn't change the value", "Becomes 50", "Becomes 0", "Ten times bigger"]),
        answer: 0,
        explain: t("最前面的 0 没有把谁推到更高位，数值不变。", "最前面的 0 沒有把誰推到更高位，數值不變。", "A leading 0 pushes nothing higher, so the value is unchanged."),
      },
      {
        stem: t("下面哪个说法对？", "下面哪個說法對？", "Which statement is correct?"),
        options: l(["零既表示空，也能占位放大", "零只是空", "零只是占位", "零不能写在数里"], ["零既表示空，也能占位放大", "零只是空", "零只是占位", "零不能寫在數裡"], ["Zero means empty and amplifies by placeholding", "Zero is only empty", "Zero only holds a place", "Zero can't appear in numbers"]),
        answer: 0,
        explain: t("空与占位是零的两层魔法。", "空與占位是零的兩層魔法。", "Empty and placeholder are zero's two powers."),
      },
    ],
  },

  /* ══════════════ P003 · 整体减已知 ══════════════ */
  P003: {
    title: t("藏起来的鱼：整体减去已知", "藏起來的魚：整體減去已知", "Hidden Fish: Whole Minus Known"),
    summary: t(
      "桌上一共 7 条鱼，左手有 3 条，右手握着看不见。不用打开拳头，7 − 3 = 4，就知道右手有 4 条。",
      "桌上一共 7 條魚，左手有 3 條，右手握著看不見。不用打開拳頭，7 − 3 = 4，就知道右手有 4 條。",
      "Seven fish in all, three in the left hand, the right hand closed. Without opening it, 7 − 3 = 4 tells you the right hand holds four.",
    ),
    tags: [
      t("整体与部分", "整體與部分", "Whole & part"),
      t("减法", "減法", "Subtraction"),
      t("未知数", "未知數", "Unknown"),
    ],
    concept: {
      topic: t("整体 = 已知部分 + 未知部分，所以未知 = 整体 − 已知。", "整體 = 已知部分 + 未知部分，所以未知 = 整體 − 已知。", "Whole = known + unknown, so unknown = whole − known."),
      rule: t("总数不变时，藏起来的数量一定能被推算出来。", "總數不變時，藏起來的數量一定能被推算出來。", "If the total is fixed, the hidden amount can always be deduced."),
      insight: t("未知数就像紧握的拳头，用总数一减就能看穿底牌。", "未知數就像緊握的拳頭，用總數一減就能看穿底牌。", "An unknown is a closed fist: subtracting from the total reveals it."),
    },
    blueprint: {
      variable: t("总数、左手可见条数。", "總數、左手可見條數。", "Total and the visible left-hand fish."),
      action: t("拖动总数与左手条数，观察右手被推算出来。", "拖動總數與左手條數，觀察右手被推算出來。", "Drag the total and left count and watch the right hand be deduced."),
      feedback: t("画面显示三条小鱼：总数、已知、未知。", "畫面顯示三條小魚：總數、已知、未知。", "The canvas shows total, known and unknown."),
      epiphany: t("整体减去已知，必然等于未知。", "整體減去已知，必然等於未知。", "Whole minus known always equals unknown."),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [
      {
        stem: t("一共 7 条鱼，左手 3 条，右手几条？", "一共 7 條魚，左手 3 條，右手幾條？", "7 fish, 3 in the left hand: how many in the right?"),
        options: l(["4", "3", "7", "10"], ["4", "3", "7", "10"], ["4", "3", "7", "10"]),
        answer: 0,
        explain: t("7 − 3 = 4。", "7 − 3 = 4。", "7 − 3 = 4."),
      },
      {
        stem: t("总数 10，已知 6，未知是多少？", "總數 10，已知 6，未知是多少？", "Total 10, known 6: unknown is?"),
        options: l(["4", "6", "16", "10"], ["4", "6", "16", "10"], ["4", "6", "16", "10"]),
        answer: 0,
        explain: t("未知 = 整体 − 已知 = 10 − 6 = 4。", "未知 = 整體 − 已知 = 10 − 6 = 4。", "Unknown = 10 − 6 = 4."),
      },
      {
        stem: t("为什么不能直接打开拳头数？", "為什麼不能直接打開拳頭數？", "Why can't you just open the fist?"),
        options: l(["拳头是隐藏的未知，要靠推理", "拳头太小", "鱼会跑", "没有原因"], ["拳頭是隱藏的未知，要靠推理", "拳頭太小", "魚會跑", "沒有原因"], ["It hides the unknown, so you reason it out", "It's too small", "Fish escape", "No reason"]),
        answer: 0,
        explain: t("看不见的部分要用总数推算，这正是未知数的意义。", "看不見的部分要用總數推算，這正是未知數的意義。", "The hidden part is deduced from the total, which is what an unknown is for."),
      },
      {
        stem: t("整体、已知、未知三者的关系是？", "整體、已知、未知三者的關係是？", "How do whole, known and unknown relate?"),
        options: l(["整体 = 已知 + 未知", "整体 = 已知 − 未知", "已知 = 整体 + 未知", "未知 = 整体 + 已知"], ["整體 = 已知 + 未知", "整體 = 已知 − 未知", "已知 = 整體 + 未知", "未知 = 整體 + 已知"], ["Whole = known + unknown", "Whole = known − unknown", "Known = whole + unknown", "Unknown = whole + known"]),
        answer: 0,
        explain: t("两部分合起来才是整体。", "兩部分合起來才是整體。", "The two parts together make the whole."),
      },
      {
        stem: t("一共有 12 颗糖，盘子里有 5 颗，袋子里几颗？", "一共有 12 顆糖，盤子裡有 5 顆，袋子裡幾顆？", "12 sweets, 5 on the plate: how many in the bag?"),
        options: l(["7", "5", "12", "17"], ["7", "5", "12", "17"], ["7", "5", "12", "17"]),
        answer: 0,
        explain: t("12 − 5 = 7。", "12 − 5 = 7。", "12 − 5 = 7."),
      },
      {
        stem: t("如果总数变成 9，左手还是 3，右手会变成？", "如果總數變成 9，左手還是 3，右手會變成？", "If the total is 9 and the left hand still 3, the right becomes?"),
        options: l(["6", "4", "9", "3"], ["6", "4", "9", "3"], ["6", "4", "9", "3"]),
        answer: 0,
        explain: t("9 − 3 = 6，总数变了，未知也跟着变。", "9 − 3 = 6，總數變了，未知也跟著變。", "9 − 3 = 6: changing the total changes the unknown."),
      },
      {
        stem: t("这种「用减法求未知」的方法叫？", "這種「用減法求未知」的方法叫？", "Using subtraction to find the unknown is called?"),
        options: l(["逆运算", "加法", "乘法", "估算"], ["逆運算", "加法", "乘法", "估算"], ["Inverse operation", "Addition", "Multiplication", "Estimation"]),
        answer: 0,
        explain: t("加法拼起来，减法拆回去，互为逆运算。", "加法拼起來，減法拆回去，互為逆運算。", "Addition builds up and subtraction takes apart: they are inverses."),
      },
      {
        stem: t("总数 8，已知 8，未知是多少？", "總數 8，已知 8，未知是多少？", "Total 8, known 8: unknown is?"),
        options: l(["0", "8", "16", "1"], ["0", "8", "16", "1"], ["0", "8", "16", "1"]),
        answer: 0,
        explain: t("8 − 8 = 0，全都已知，就没有未知了。", "8 − 8 = 0，全都已知，就沒有未知了。", "8 − 8 = 0: if all is known, nothing is unknown."),
      },
      {
        stem: t("算式 5 + ? = 11 中，? 是多少？", "算式 5 + ? = 11 中，? 是多少？", "In 5 + ? = 11, what is ?"),
        options: l(["6", "5", "11", "16"], ["6", "5", "11", "16"], ["6", "5", "11", "16"]),
        answer: 0,
        explain: t("? = 11 − 5 = 6。", "? = 11 − 5 = 6。", "? = 11 − 5 = 6."),
      },
      {
        stem: t("为什么说这像「看穿底牌」？", "為什麼說這像「看穿底牌」？", "Why does this feel like seeing the hidden card?"),
        options: l(["用总数就能推出看不见的", "因为鱼会发光", "因为拳头透明", "靠运气猜"], ["用總數就能推出看不見的", "因為魚會發光", "因為拳頭透明", "靠運氣猜"], ["The total reveals what's hidden", "Fish glow", "Fists are clear", "Lucky guessing"]),
        answer: 0,
        explain: t("不必看见，推理就能确定未知。", "不必看見，推理就能確定未知。", "You need not see it; reasoning pins it down."),
      },
    ],
  },

  /* ══════════════ P004 · 传递性 ══════════════ */
  P004: {
    title: t("传递性：借中间人比大小", "傳遞性：借中間人比大小", "Transitivity: Comparing Through a Middle"),
    summary: t(
      "哥哥比弟弟高，可两人没法站在一起。只要你和他们都比过：哥哥 > 你 > 弟弟，中间的你一抵消，结论就传下来了。",
      "哥哥比弟弟高，可兩人都沒法站在一起。只要你和他們都比過：哥哥 > 你 > 弟弟，中間的你一抵消，結論就傳下來了。",
      "The elder brother is taller than the younger, yet they can't stand side by side. Once you compare with both, elder > you > younger, and cancelling you carries the result down.",
    ),
    tags: [
      t("传递性", "傳遞性", "Transitivity"),
      t("比大小", "比大小", "Comparing"),
      t("逻辑推理", "邏輯推理", "Reasoning"),
    ],
    concept: {
      topic: t("若 a > b 且 b > c，就能推出 a > c。", "若 a > b 且 b > c，就能推出 a > c。", "If a > b and b > c, then a > c."),
      rule: t("中间的 b 像桥梁，两边一抵消，大小关系就传下去。", "中間的 b 像橋樑，兩邊一抵消，大小關係就傳下去。", "The middle b is a bridge; cancelling it passes the relation along."),
      insight: t("两人没见面，也能靠逻辑给它们排好高低。", "兩人沒見面，也能靠邏輯給它們排好高低。", "Even without meeting, logic can rank them."),
    },
    blueprint: {
      variable: t("三个数的相对大小。", "三個數的相對大小。", "The relative sizes of three numbers."),
      action: t("拖动三个数，观察 a > b、b > c 时 a 与 c 的关系。", "拖動三個數，觀察 a > b、b > c 時 a 與 c 的關係。", "Drag three numbers and watch a vs c when a > b and b > c."),
      feedback: t("画面显示三段比较与传递出的结论。", "畫面顯示三段比較與傳遞出的結論。", "The canvas shows the two links and the carried conclusion."),
      epiphany: t("中间人一抵消，两端的顺序自动确定。", "中間人一抵消，兩端的順序自動確定。", "Cancel the middle and the ends are ordered automatically."),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [
      {
        stem: t("8 块 > 6 块，6 块 > 3 块，所以？", "8 塊 > 6 塊，6 塊 > 3 塊，所以？", "8 > 6 and 6 > 3, so?"),
        options: l(["8 > 3", "8 < 3", "8 = 3", "无法判断"], ["8 > 3", "8 < 3", "8 = 3", "無法判斷"], ["8 > 3", "8 < 3", "8 = 3", "Cannot tell"]),
        answer: 0,
        explain: t("借中间的 6 传递：8 > 3。", "借中間的 6 傳遞：8 > 3。", "Through the middle 6: 8 > 3."),
      },
      {
        stem: t("传递性需要的两个条件是？", "傳遞性需要的兩個條件是？", "What two conditions does transitivity need?"),
        options: l(["a > b 且 b > c", "a = b 且 b = c", "a > b 且 a > c", "a < b 且 b > c"], ["a > b 且 b > c", "a = b 且 b = c", "a > b 且 a > c", "a < b 且 b > c"], ["a > b and b > c", "a = b and b = c", "a > b and a > c", "a < b and b > c"]),
        answer: 0,
        explain: t("两段首尾相扣，才能传递。", "兩段首尾相扣，才能傳遞。", "The two links must chain: end to start."),
      },
      {
        stem: t("哥哥 > 你，你 > 弟弟，那么哥哥和弟弟？", "哥哥 > 你，你 > 弟弟，那麼哥哥和弟弟？", "Brother > you > little brother, so brother vs little brother?"),
        options: l(["哥哥 > 弟弟", "哥哥 < 弟弟", "一样高", "不知道"], ["哥哥 > 弟弟", "哥哥 < 弟弟", "一樣高", "不知道"], ["Brother > little brother", "Brother < little brother", "Equal", "Unknown"]),
        answer: 0,
        explain: t("你是桥梁，中间的你不比了，哥哥一定更高。", "你是橋樑，中間的你不比了，哥哥一定更高。", "You are the bridge; removing you, the elder is taller."),
      },
      {
        stem: t("a > b 且 b > c 且 c > d，能推出 a > d 吗？", "a > b 且 b > c 且 c > d，能推出 a > d 嗎？", "a > b, b > c, c > d: can we conclude a > d?"),
        options: l(["能", "不能", "只能推出 a = d", "只能推出 a < d"], ["能", "不能", "只能推出 a = d", "只能推出 a < d"], ["Yes", "No", "Only a = d", "Only a < d"]),
        answer: 0,
        explain: t("一段一段传下去，链条不断就能得出结论。", "一段一段傳下去，鏈條不斷就能得出結論。", "Chain the links and the conclusion follows."),
      },
      {
        stem: t("下面哪种关系不能传递？", "下面哪種關係不能傳遞？", "Which relation does NOT carry over?"),
        options: l(["是朋友", "大于", "小于", "高于"], ["是朋友", "大於", "小於", "高於"], ["Is a friend of", "Greater than", "Less than", "Taller than"]),
        answer: 0,
        explain: t("你俩都是朋友，不代表他们的朋友也彼此是朋友。", "你倆都是朋友，不代表他們的朋友也彼此是朋友。", "Two friends of yours need not be friends with each other."),
      },
      {
        stem: t("50 > 40，40 > 30，中间人是谁？", "50 > 40，40 > 30，中間人是誰？", "50 > 40 and 40 > 30: who is the middle?"),
        options: l(["40", "50", "30", "没有"], ["40", "50", "30", "沒有"], ["40", "50", "30", "None"]),
        answer: 0,
        explain: t("两段共用的那个数就是中间人。", "兩段共用的那個數就是中間人。", "The number shared by both links is the middle."),
      },
      {
        stem: t("小明比小红跑得快，小红比小刚快，谁最快？", "小明比小紅跑得快，小紅比小剛快，誰最快？", "Ming beats Hong, Hong beats Gang: who is fastest?"),
        options: l(["小明", "小红", "小刚", "一样快"], ["小明", "小紅", "小剛", "一樣快"], ["Ming", "Hong", "Gang", "Equal"]),
        answer: 0,
        explain: t("小明 > 小红 > 小刚，小明最快。", "小明 > 小紅 > 小剛，小明最快。", "Ming > Hong > Gang, so Ming is fastest."),
      },
      {
        stem: t("传递性最大的用处是？", "傳遞性最大的用處是？", "The biggest use of transitivity?"),
        options: l(["靠间接比较得出结论", "直接测量", "数数", "画图"], ["靠間接比較得出結論", "直接測量", "數數", "畫圖"], ["Concluding from indirect comparisons", "Direct measuring", "Counting", "Drawing"]),
        answer: 0,
        explain: t("两样东西放不到一起时，仍能靠中间物比较。", "兩樣東西放不到一起時，仍能靠中間物比較。", "When two things can't be compared directly, a middle object still works."),
      },
      {
        stem: t("如果 a > b 但 b < c，能推出 a 与 c 的大小吗？", "如果 a > b 但 b < c，能推出 a 與 c 的大小嗎？", "If a > b but b < c, can you tell a vs c?"),
        options: l(["不能确定", "一定 a > c", "一定 a < c", "一定 a = c"], ["不能確定", "一定 a > c", "一定 a < c", "一定 a = c"], ["Not determined", "Definitely a > c", "Definitely a < c", "Definitely a = c"]),
        answer: 0,
        explain: t("两段没有首尾相接，传递不起来。", "兩段沒有首尾相接，傳遞不起來。", "The links don't chain, so nothing carries over."),
      },
      {
        stem: t("排队时，8 块 > 6 块 > 3 块，中间人 6 的作用是？", "排隊時，8 塊 > 6 塊 > 3 塊，中間人 6 的作用是？", "In 8 > 6 > 3, what role does 6 play?"),
        options: l(["桥梁，连接两端", "最大的数", "最小的数", "没有作用"], ["橋樑，連接兩端", "最大的數", "最小的數", "沒有作用"], ["A bridge linking the ends", "The largest", "The smallest", "No role"]),
        answer: 0,
        explain: t("6 一头连着 8、一头连着 3，把关系串起来。", "6 一頭連著 8、一頭連著 3，把關係串起來。", "6 links 8 on one side and 3 on the other."),
      },
    ],
  },

  /* ══════════════ P005 · 加减互逆 ══════════════ */
  P005: {
    title: t("加减互逆：顺着拼，倒着拆", "加減互逆：順著拼，倒著拆", "Inverse Operations: Build Forward, Undo Backward"),
    summary: t(
      "西宁到格尔木 814 千米，格尔木到拉萨 1142 千米。拼起来是加法得 1956；知道总长求其中一段，就是倒着拆的减法。",
      "西寧到格爾木 814 千米，格爾木到拉薩 1142 千米。拼起來是加法得 1956；知道總長求其中一段，就是倒著拆的減法。",
      "Xining–Golmud is 814 km and Golmud–Lhasa 1142 km. Joining them is addition (1956); finding one leg from the total is subtraction, the backward undo.",
    ),
    tags: [
      t("加法", "加法", "Addition"),
      t("减法", "減法", "Subtraction"),
      t("逆运算", "逆運算", "Inverse"),
    ],
    concept: {
      topic: t("加法把部分拼成整体，减法把整体拆回部分，两者互为逆运算。", "加法把部分拼成整體，減法把整體拆回部分，兩者互為逆運算。", "Addition joins parts into a whole; subtraction splits it back; they are inverses."),
      rule: t("拼起来用加，拆开用减；算完可以顺着拼一次来检查。", "拼起來用加，拆開用減；算完可以順著拼一次來檢查。", "Join with addition, split with subtraction, and re-join to check."),
      insight: t("只要没有凭空消失或增加，总数守恒，加减就永远能互相校对。", "只要沒有憑空消失或增加，總數守恆，加減就永遠能互相校對。", "With nothing lost or gained, the total is conserved, so the two operations check each other."),
    },
    blueprint: {
      variable: t("两段长度与总长。", "兩段長度與總長。", "Two legs and the total."),
      action: t("拖动两段，观察拼起来与拆开。", "拖動兩段，觀察拼起來與拆開。", "Drag the two legs and watch join versus split."),
      feedback: t("画面同时显示加法拼接与减法倒放。", "畫面同時顯示加法拼接與減法倒放。", "The canvas shows both the join and the reverse."),
      epiphany: t("顺着拼、倒着拆，答案能互相验证。", "順著拼、倒著拆，答案能互相驗證。", "Forward join and backward split verify each other."),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [
      {
        stem: t("814 + 1142 = ?", "814 + 1142 = ?", "814 + 1142 = ?"),
        options: l(["1956", "1856", "2056", "1966"], ["1956", "1856", "2056", "1966"], ["1956", "1856", "2056", "1966"]),
        answer: 0,
        explain: t("814 + 1142 = 1956。", "814 + 1142 = 1956。", "814 + 1142 = 1956."),
      },
      {
        stem: t("总长 1956，第一段 814，第二段是多少？", "總長 1956，第一段 814，第二段是多少？", "Total 1956, first leg 814: the second is?"),
        options: l(["1142", "814", "1956", "1042"], ["1142", "814", "1956", "1042"], ["1142", "814", "1956", "1042"]),
        answer: 0,
        explain: t("1956 − 814 = 1142。", "1956 − 814 = 1142。", "1956 − 814 = 1142."),
      },
      {
        stem: t("加法和减法是什么关系？", "加法和減法是什麼關係？", "How do addition and subtraction relate?"),
        options: l(["互为逆运算", "完全无关", "是一样的", "只能相加"], ["互為逆運算", "完全無關", "是一樣的", "只能相加"], ["Inverse operations", "Unrelated", "The same", "Only add"]),
        answer: 0,
        explain: t("拼起来与拆回去，正好相反。", "拼起來與拆回去，正好相反。", "Joining and splitting are opposites."),
      },
      {
        stem: t("算完减法 1956 − 814 = 1142 后，怎样检查？", "算完減法 1956 − 814 = 1142 後，怎樣檢查？", "After 1956 − 814 = 1142, how do you check?"),
        options: l(["把 1142 + 814 加回 1956", "再减一次", "换成乘法", "不用检查"], ["把 1142 + 814 加回 1956", "再減一次", "換成乘法", "不用檢查"], ["Add 1142 + 814 back to 1956", "Subtract again", "Use multiplication", "No check needed"]),
        answer: 0,
        explain: t("顺着拼回去，能严丝合缝就是对的。", "順著拼回去，能嚴絲合縫就是對的。", "If it re-joins exactly, it's right."),
      },
      {
        stem: t("20 − 7 = 13，那么 13 + 7 = ?", "20 − 7 = 13，那麼 13 + 7 = ?", "20 − 7 = 13, so 13 + 7 = ?"),
        options: l(["20", "13", "7", "27"], ["20", "13", "7", "27"], ["20", "13", "7", "27"]),
        answer: 0,
        explain: t("逆运算拼回原来的总数 20。", "逆運算拼回原來的總數 20。", "The inverse rebuilds the original total, 20."),
      },
      {
        stem: t("为什么减法能用加法检查？", "為什麼減法能用加法檢查？", "Why can addition check subtraction?"),
        options: l(["因为没有凭空消失或增加", "因为数字小", "因为都一样", "因为更好看"], ["因為沒有憑空消失或增加", "因為數字小", "因為都一樣", "因為更好看"], ["Because nothing is lost or gained", "Numbers are small", "They're the same", "It looks nicer"]),
        answer: 0,
        explain: t("总数守恒，拆开还能拼回原样。", "總數守恆，拆開還能拼回原樣。", "The total is conserved, so a split can be rejoined."),
      },
      {
        stem: t("100 − 45 = 55，检查式为？", "100 − 45 = 55，檢查式為？", "100 − 45 = 55: the check is?"),
        options: l(["55 + 45 = 100", "100 + 45 = 145", "55 − 45 = 10", "45 − 55 = −10"], ["55 + 45 = 100", "100 + 45 = 145", "55 − 45 = 10", "45 − 55 = −10"], ["55 + 45 = 100", "100 + 45 = 145", "55 − 45 = 10", "45 − 55 = −10"]),
        answer: 0,
        explain: t("把差和被减数加回去，看是否等于总数。", "把差和被減數加回去，看是否等於總數。", "Add the difference and the subtrahend; it should equal the total."),
      },
      {
        stem: t("“倒放键”比喻的是？", "「倒放鍵」比喻的是？", "The “rewind button” stands for?"),
        options: l(["减法", "加法", "乘法", "除法"], ["減法", "加法", "乘法", "除法"], ["Subtraction", "Addition", "Multiplication", "Division"]),
        answer: 0,
        explain: t("把拼好的轨道按原样拆开，就是减法。", "把拼好的軌道按原樣拆開，就是減法。", "Splitting the joined track apart is subtraction."),
      },
      {
        stem: t("如果一段铁路凭空消失了 100 千米，还能靠加减检查吗？", "如果一段鐵路憑空消失了 100 千米，還能靠加減檢查嗎？", "If 100 km vanished, could addition still check?"),
        options: l(["不能，总数不守恒了", "能，完全一样", "更好检查", "换成乘法"], ["不能，總數不守恆了", "能，完全一樣", "更好檢查", "換成乘法"], ["No, the total is no longer conserved", "Yes, identical", "Easier to check", "Use multiplication"]),
        answer: 0,
        explain: t("守恒是互相校对的前提，消失了就拼不回去。", "守恆是互相校對的前提，消失了就拼不回去。", "Conservation is the premise; if something vanished it won't rejoin."),
      },
      {
        stem: t("下面哪个是逆运算关系？", "下面哪個是逆運算關係？", "Which pair is inverse?"),
        options: l(["加法与减法", "加法与加法", "减法与减法", "加数与和"], ["加法與減法", "加法與加法", "減法與減法", "加數與和"], ["Addition & subtraction", "Addition & addition", "Subtraction & subtraction", "Addend & sum"]),
        answer: 0,
        explain: t("一个拼、一个拆，互为逆运算。", "一個拼、一個拆，互為逆運算。", "One joins, one splits: inverses."),
      },
    ],
  },

  P006: {
    title: t("十进制：位置一变，大小十倍", "十進制：位置一變，大小十倍", "Place Value: Move One Spot, Grow Ten Times"),
    summary: t(
      "只有一个「2」，放在个位是 2 颗蓝莓，放在十位就是 2 盒、20 颗。位置一变，同样的数字代表的数量就放大了 10 倍。",
      "只有一個「2」，放在個位是 2 顆藍莓，放在十位就是 2 盒、20 顆。位置一變，同樣的數字代表的數量就放大了 10 倍。",
      "The same digit 2 means 2 berries in the ones place, but 2 boxes (20 berries) in the tens place. Change the position and the value grows ten times.",
    ),
    tags: [
      t("十进制", "十進制", "Base ten"),
      t("位置制", "位置制", "Place value"),
      t("满十进一", "滿十進一", "Regrouping"),
    ],
    concept: {
      topic: t("同一个数字，站在不同的位置，代表的数量差 10 倍。", "同一個數字，站在不同的位置，代表的數量差 10 倍。", "The same digit stands for ten times more each place to the left."),
      rule: t("满十进一：10 颗打包成 1 盒，挪到左边一位。", "滿十進一：10 顆打包成 1 盒，挪到左邊一位。", "Ten ones pack into one box and move one place left."),
      insight: t("只要 10 个符号加上位置，就能写下任意大的数。", "只要 10 個符號加上位置，就能寫下任意大的數。", "Ten symbols plus position can write any number, however large."),
    },
    blueprint: {
      variable: t("每个数位上的数字。", "每個數位上的數字。", "The digit in each place."),
      action: t("把数字 2 放到个位、十位、百位。", "把數字 2 放到個位、十位、百位。", "Put the digit 2 in ones, tens, or hundreds."),
      feedback: t("画面显示每位的「盒子」数量与总数。", "畫面顯示每位的「盒子」數量與總數。", "The canvas shows the boxes per place and the total."),
      epiphany: t("数字没变，位置变了，代表的数量就变了。", "數字沒變，位置變了，代表的數量就變了。", "The digit is unchanged; its place changes what it means."),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [
      {
        stem: t("在 235 中，数字 3 表示多少？", "在 235 中，數字 3 表示多少？", "In 235, what does the digit 3 stand for?"),
        options: l(["3", "30", "300", "0.3"], ["3", "30", "300", "0.3"], ["3", "30", "300", "0.3"]),
        answer: 1,
        explain: t("3 在十位，表示 3 个十，也就是 30。", "3 在十位，表示 3 個十，也就是 30。", "The 3 sits in the tens place, so it means 30."),
      },
      {
        stem: t("10 个「1」可以打包成什么？", "10 個「1」可以打包成什麼？", "Ten ones pack into what?"),
        options: l(["1 个十", "1 个百", "10 个百", "100 个十"], ["1 個十", "1 個百", "10 個百", "100 個十"], ["One ten", "One hundred", "Ten hundreds", "A hundred tens"]),
        answer: 0,
        explain: t("满十进一：10 个一正好是 1 个十。", "滿十進一：10 個一正好是 1 個十。", "Ten ones make exactly one ten."),
      },
      {
        stem: t("同样的数字往左挪一位，代表的数量变成几倍？", "同樣的數字往左挪一位，代表的數量變成幾倍？", "Moving a digit one place left multiplies its value by?"),
        options: l(["2 倍", "10 倍", "100 倍", "不变"], ["2 倍", "10 倍", "100 倍", "不變"], ["2×", "10×", "100×", "Unchanged"]),
        answer: 1,
        explain: t("十进制每挪一位差 10 倍。", "十進制每挪一位差 10 倍。", "In base ten each place is ten times the last."),
      },
      {
        stem: t("2 个百加 3 个十加 5 个一是多少？", "2 個百加 3 個十加 5 個一是多少？", "Two hundreds + three tens + five ones equals?"),
        options: l(["235", "253", "325", "523"], ["235", "253", "325", "523"], ["235", "253", "325", "523"]),
        answer: 0,
        explain: t("200 + 30 + 5 = 235。", "200 + 30 + 5 = 235。", "200 + 30 + 5 = 235."),
      },
      {
        stem: t("为什么只需要 10 个数字符号？", "為什麼只需要 10 個數字符號？", "Why are ten digit symbols enough?"),
        options: l(["因为位置可以区分大小", "因为手指有十根", "因为数字很小", "因为只能数到十"], ["因為位置可以區分大小", "因為手指有十根", "因為數字很小", "因為只能數到十"], ["Because position distinguishes values", "Because we have ten fingers", "Because numbers are small", "Because we can only count to ten"]),
        answer: 0,
        explain: t("符号加上位置，就能组合出任意大的数，手指只是巧合的来历。", "符號加上位置，就能組合出任意大的數，手指只是巧合的來歷。", "Symbols plus position give any number; fingers are just the origin story."),
      },
      {
        stem: t("在 808 中，两个 8 表示的一样多吗？", "在 808 中，兩個 8 表示的一樣多嗎？", "In 808, do the two 8s mean the same?"),
        options: l(["一样", "不一样，左边的更大", "不一样，右边的更大", "都是 0"], ["一樣", "不一樣，左邊的更大", "不一樣，右邊的更大", "都是 0"], ["Same", "No, the left one is bigger", "No, the right one is bigger", "Both zero"]),
        answer: 1,
        explain: t("左边的 8 在百位是 800，右边的 8 在个位只是 8。", "左邊的 8 在百位是 800，右邊的 8 在個位只是 8。", "The left 8 is 800, the right 8 is only 8."),
      },
      {
        stem: t("个位上的「盒子」里最多放几颗？", "個位上的「盒子」裡最多放幾顆？", "How many fit in the ones box before packing?"),
        options: l(["9", "10", "1", "100"], ["9", "10", "1", "100"], ["9", "10", "1", "100"]),
        answer: 0,
        explain: t("满 10 就要打包进十位，所以个位最多留 9。", "滿 10 就要打包進十位，所以個位最多留 9。", "At ten you regroup, so the ones place keeps at most 9."),
      },
      {
        stem: t("1000 里有几个百？", "1000 裡有幾個百？", "How many hundreds are in 1000?"),
        options: l(["10", "100", "1", "1000"], ["10", "100", "1", "1000"], ["10", "100", "1", "1000"]),
        answer: 0,
        explain: t("1000 ÷ 100 = 10，即 10 个百。", "1000 ÷ 100 = 10，即 10 個百。", "1000 ÷ 100 = 10 hundreds."),
      },
      {
        stem: t("位置制最大的好处是？", "位置制最大的好處是？", "The biggest benefit of place value?"),
        options: l(["符号少也能写大数", "数起来更快", "数字更好看", "没有好处"], ["符號少也能寫大數", "數起來更快", "數字更好看", "沒有好處"], ["Few symbols write huge numbers", "Counting is faster", "Numbers look nicer", "No benefit"]),
        answer: 0,
        explain: t("重复使用 10 个符号，靠位置表达大小。", "重複使用 10 個符號，靠位置表達大小。", "Ten symbols are reused and position carries the size."),
      },
      {
        stem: t("50 是 5 个什么？", "50 是 5 個什麼？", "50 is five of what?"),
        options: l(["5 个十", "5 个百", "5 个一", "5 个千"], ["5 個十", "5 個百", "5 個一", "5 個千"], ["Five tens", "Five hundreds", "Five ones", "Five thousands"]),
        answer: 0,
        explain: t("5 在十位，就是 5 个十，等于 50。", "5 在十位，就是 5 個十，等於 50。", "The 5 in the tens place is five tens, which is 50."),
      },
    ],
  },

  /* ══════════════ P007 · 找零与等价交换 ══════════════ */
  P007: {
    title: t("找零：把大钱拆小的公平交换", "找零：把大錢拆小的公平交換", "Change: Breaking Big Money Fairly"),
    summary: t(
      "10 元纸币买 6 元 5 角，不能撕开，又不能多收。老板把它拆成 9 元 10 角，再同单位相减，找你 3 元 5 角。",
      "10 元紙幣買 6 元 5 角，不能撕開，又不能多收。老闆把它拆成 9 元 10 角，再同單位相減，找你 3 元 5 角。",
      "A 10-yuan note for a 6.5-yuan toy: it can't be torn, and the shop can't overcharge. So it becomes 9 yuan and 10 jiao, then same units subtract, giving 3 yuan 5 jiao change.",
    ),
    tags: [
      t("找零", "找零", "Making change"),
      t("单位换算", "單位換算", "Units"),
      t("等价交换", "等價交換", "Fair trade"),
    ],
    concept: {
      topic: t("1 元 = 10 角，不同单位的钱可以先换算再相减。", "1 元 = 10 角，不同單位的錢可以先換算再相減。", "1 yuan = 10 jiao, so convert units before subtracting."),
      rule: t("借 1 元当 10 角，同单位对齐再算。", "借 1 元當 10 角，同單位對齊再算。", "Borrow one yuan as ten jiao, align units, then calculate."),
      insight: t("公平交换的意思是：多拿多少，就退多少。", "公平交換的意思是：多拿多少，就退多少。", "Fair trade means returning exactly what was over-taken."),
    },
    blueprint: {
      variable: t("商品价格与你付的钱。", "商品價格與你付的錢。", "The price and what you paid."),
      action: t("拖动价格，看需要怎么拆钱。", "拖動價格，看需要怎麼拆錢。", "Drag the price and watch the note break apart."),
      feedback: t("画面显示换算后的单位与找零。", "畫面顯示換算後的單位與找零。", "The canvas shows converted units and the change."),
      epiphany: t("拆分不改变总价值，只改变表达方式。", "拆分不改變總價值，只改變表達方式。", "Breaking a note changes its form, not its total value."),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [
      {
        stem: t("1 元等于多少角？", "1 元等於多少角？", "How many jiao in one yuan?"),
        options: l(["10 角", "100 角", "1 角", "5 角"], ["10 角", "100 角", "1 角", "5 角"], ["10 jiao", "100 jiao", "1 jiao", "5 jiao"]),
        answer: 0,
        explain: t("1 元 = 10 角，这是人民币的换算关系。", "1 元 = 10 角，這是人民幣的換算關係。", "One yuan is ten jiao."),
      },
      {
        stem: t("买 6 元 5 角的玩具，付 10 元，找零多少？", "買 6 元 5 角的玩具，付 10 元，找零多少？", "A 6.5-yuan toy paid with 10 yuan gives change of?"),
        options: l(["3 元 5 角", "4 元 5 角", "3 元 15 角", "5 元 3 角"], ["3 元 5 角", "4 元 5 角", "3 元 15 角", "5 元 3 角"], ["3 yuan 5 jiao", "4 yuan 5 jiao", "3 yuan 15 jiao", "5 yuan 3 jiao"]),
        answer: 0,
        explain: t("10 元 = 9 元 10 角，减去 6 元 5 角，得 3 元 5 角。", "10 元 = 9 元 10 角，減去 6 元 5 角，得 3 元 5 角。", "10 yuan is 9 yuan 10 jiao; minus 6 yuan 5 jiao leaves 3 yuan 5 jiao."),
      },
      {
        stem: t("为什么要把 10 元拆成 9 元 10 角？", "為什麼要把 10 元拆成 9 元 10 角？", "Why break 10 yuan into 9 yuan 10 jiao?"),
        options: l(["为了同单位相减", "为了变多", "为了好看", "没有原因"], ["為了同單位相減", "為了變多", "為了好看", "沒有原因"], ["To subtract in matching units", "To get more money", "To look nicer", "No reason"]),
        answer: 0,
        explain: t("角位不够减，就向元位借 1 元当 10 角。", "角位不夠減，就向元位借 1 元當 10 角。", "The jiao place is too small, so borrow one yuan as ten jiao."),
      },
      {
        stem: t("9 元 10 角 一共是多少元？", "9 元 10 角 一共是多少元？", "9 yuan 10 jiao equals how many yuan?"),
        options: l(["10 元", "9 元", "19 元", "9.1 元"], ["10 元", "9 元", "19 元", "9.1 元"], ["10 yuan", "9 yuan", "19 yuan", "9.1 yuan"]),
        answer: 0,
        explain: t("10 角就是 1 元，9 + 1 = 10 元，价值没变。", "10 角就是 1 元，9 + 1 = 10 元，價值沒變。", "10 jiao is 1 yuan, so 9 + 1 = 10 yuan: the value is unchanged."),
      },
      {
        stem: t("找零的本质是什么？", "找零的本質是什麼？", "What is making change, really?"),
        options: l(["多拿的退回去", "商家送钱", "你多付一些", "没有意义"], ["多拿的退回去", "商家送錢", "你多付一些", "沒有意義"], ["Returning what was over-taken", "The shop giving money", "Paying extra", "Meaningless"]),
        answer: 0,
        explain: t("钱与货价值相等，天平才平衡。", "錢與貨價值相等，天平才平衡。", "Money and goods must balance for the trade to be fair."),
      },
      {
        stem: t("5 元 3 角加 2 元 8 角，一共多少？", "5 元 3 角加 2 元 8 角，一共多少？", "5 yuan 3 jiao plus 2 yuan 8 jiao is?"),
        options: l(["8 元 1 角", "7 元 11 角", "8 元 11 角", "7 元 1 角"], ["8 元 1 角", "7 元 11 角", "8 元 11 角", "7 元 1 角"], ["8 yuan 1 jiao", "7 yuan 11 jiao", "8 yuan 11 jiao", "7 yuan 1 jiao"]),
        answer: 0,
        explain: t("3 角 + 8 角 = 11 角 = 1 元 1 角，5 + 2 + 1 = 8 元，合计 8 元 1 角。", "3 角 + 8 角 = 11 角 = 1 元 1 角，5 + 2 + 1 = 8 元，合計 8 元 1 角。", "3 + 8 = 11 jiao = 1 yuan 1 jiao; 5 + 2 + 1 = 8 yuan, giving 8 yuan 1 jiao."),
      },
      {
        stem: t("如果老板不找零，会发生什么？", "如果老闆不找零，會發生什麼？", "If the shop kept the change, what happens?"),
        options: l(["你多付了，不公平", "没有影响", "你赚了", "价格变低"], ["你多付了，不公平", "沒有影響", "你賺了", "價格變低"], ["You overpaid: unfair", "No effect", "You gained", "Prices drop"]),
        answer: 0,
        explain: t("交易不等价，一方吃亏。", "交易不等價，一方吃虧。", "The trade stops being equal and one side loses."),
      },
      {
        stem: t("10 角可以换成几枚 5 角硬币？", "10 角可以換成幾枚 5 角硬幣？", "How many 5-jiao coins make 10 jiao?"),
        options: l(["2 枚", "5 枚", "10 枚", "1 枚"], ["2 枚", "5 枚", "10 枚", "1 枚"], ["2", "5", "10", "1"]),
        answer: 0,
        explain: t("10 ÷ 5 = 2，两枚 5 角就是 10 角。", "10 ÷ 5 = 2，兩枚 5 角就是 10 角。", "10 ÷ 5 = 2, so two 5-jiao coins make 10 jiao."),
      },
      {
        stem: t("同单位相减的好处是？", "同單位相減的好處是？", "Why subtract in matching units?"),
        options: l(["不会算错单位", "数字更小", "更快", "更好看"], ["不會算錯單位", "數字更小", "更快", "更好看"], ["You can't mix up units", "Smaller numbers", "Faster", "Nicer looking"]),
        answer: 0,
        explain: t("元对元、角对角，才不会把 1 元当成 1 角。", "元對元、角對角，才不會把 1 元當成 1 角。", "Yuan against yuan and jiao against jiao keeps you from mixing them."),
      },
      {
        stem: t("用 5 元买 3 元 2 角的铅笔，找零？", "用 5 元買 3 元 2 角的鉛筆，找零？", "5 yuan for a 3.2-yuan pencil gives change of?"),
        options: l(["1 元 8 角", "2 元 8 角", "1 元 2 角", "2 元 2 角"], ["1 元 8 角", "2 元 8 角", "1 元 2 角", "2 元 2 角"], ["1 yuan 8 jiao", "2 yuan 8 jiao", "1 yuan 2 jiao", "2 yuan 2 jiao"]),
        answer: 0,
        explain: t("5 元 = 4 元 10 角，减 3 元 2 角得 1 元 8 角。", "5 元 = 4 元 10 角，減 3 元 2 角得 1 元 8 角。", "5 yuan is 4 yuan 10 jiao; minus 3 yuan 2 jiao leaves 1 yuan 8 jiao."),
      },
    ],
  },

  /* ══════════════ P008 · 割补平移求面积 ══════════════ */
  P008: {
    title: t("割补平移：把怪图形变成长方形", "割補平移：把怪圖形變成長方形", "Cut, Slide, and Solve: Turning Odd Shapes into Rectangles"),
    summary: t(
      "两边都是曲线的怪图形，没法直接算。沿网格线切下凸出来的部分，平移到缺口里，面积一点没变，却变成了标准长方形。",
      "兩邊都是曲線的怪圖形，沒法直接算。沿網格線切下凸出來的部分，平移到缺口裡，面積一點沒變，卻變成了標準長方形。",
      "A curve-edged shape resists direct counting. Cut the bulge along a grid line, slide it into the dent, and the area is unchanged, yet now it is a plain rectangle.",
    ),
    tags: [
      t("割补", "割補", "Cut & fill"),
      t("平移", "平移", "Translation"),
      t("面积", "面積", "Area"),
    ],
    concept: {
      topic: t("平移不改变图形的大小和形状，只改变位置。", "平移不改變圖形的大小和形狀，只改變位置。", "Sliding keeps size and shape, changing only position."),
      rule: t("切下一块补到缺口，总面积不变。", "切下一塊補到缺口，總面積不變。", "Cut a piece into a gap and the total area is unchanged."),
      insight: t("难算的图形，先转化成好算的图形。", "難算的圖形，先轉化成好算的圖形。", "Turn a hard shape into an easy one before calculating."),
    },
    blueprint: {
      variable: t("图形的凸出与缺口位置。", "圖形的凸出與缺口位置。", "Where the shape bulges and where it dips."),
      action: t("沿网格线切下凸块并向右平移。", "沿網格線切下凸塊並向右平移。", "Cut the bulge along a grid line and slide it right."),
      feedback: t("画面同时显示原图形与拼合后的长方形。", "畫面同時顯示原圖形與拼合後的長方形。", "The canvas shows both the original and the resulting rectangle."),
      epiphany: t("面积守恒：切走的正好补上，一点不多一点不少。", "面積守恆：切走的正好補上，一點不多一點不少。", "Area is conserved: what you cut exactly fills the gap."),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [
      {
        stem: t("平移之后，图形的大小和形状会怎样？", "平移之後，圖形的大小和形狀會怎樣？", "After a translation, size and shape?"),
        options: l(["都不变", "变大", "变小", "变形"], ["都不變", "變大", "變小", "變形"], ["Both unchanged", "Bigger", "Smaller", "Distorted"]),
        answer: 0,
        explain: t("平移只挪位置，大小与形状一字不动。", "平移只挪位置，大小與形狀一字不動。", "Translation only moves it; size and shape stay."),
      },
      {
        stem: t("割补前后，面积有什么关系？", "割補前後，面積有什麼關係？", "Before and after cut-and-fill, the area is?"),
        options: l(["相等", "变大", "变小", "不确定"], ["相等", "變大", "變小", "不確定"], ["Equal", "Larger", "Smaller", "Uncertain"]),
        answer: 0,
        explain: t("切下的块正好填入缺口，总面积不变。", "切下的塊正好填入缺口，總面積不變。", "The cut piece exactly fills the gap, so the total is unchanged."),
      },
      {
        stem: t("拼成长 6、宽 4 的长方形，面积是多少？", "拼成長 6、寬 4 的長方形，面積是多少？", "A 6-by-4 rectangle has area?"),
        options: l(["10", "20", "24", "12"], ["10", "20", "24", "12"], ["10", "20", "24", "12"]),
        answer: 2,
        explain: t("长方形面积 = 长 × 宽 = 6 × 4 = 24。", "長方形面積 = 長 × 寬 = 6 × 4 = 24。", "Area = length × width = 6 × 4 = 24."),
      },
      {
        stem: t("为什么要沿网格线切？", "為什麼要沿網格線切？", "Why cut along grid lines?"),
        options: l(["好对齐、好拼合", "更好看", "更有挑战", "没有原因"], ["好對齊、好拼合", "更好看", "更有挑戰", "沒有原因"], ["Easy to align and fit", "Looks nicer", "More challenging", "No reason"]),
        answer: 0,
        explain: t("网格线让切下的块与缺口边对边吻合。", "網格線讓切下的塊與缺口邊對邊吻合。", "Grid lines make the cut piece match the gap edge to edge."),
      },
      {
        stem: t("不规则图形的面积，最聪明的思路是？", "不規則圖形的面積，最聰明的思路是？", "The smartest route for an irregular area?"),
        options: l(["转化成规则图形", "硬数格子", "猜一个数", "放弃"], ["轉化成規則圖形", "硬數格子", "猜一個數", "放棄"], ["Convert to a regular shape", "Count every square", "Guess", "Give up"]),
        answer: 0,
        explain: t("转化后直接用公式，又快又准。", "轉化後直接用公式，又快又準。", "After conversion a formula gives it quickly and exactly."),
      },
      {
        stem: t("拼合时长方形长 8、宽 5，面积是？", "拼合時長方形長 8、寬 5，面積是？", "If the rectangle is 8 by 5, its area is?"),
        options: l(["13", "40", "26", "16"], ["13", "40", "26", "16"], ["13", "40", "26", "16"]),
        answer: 1,
        explain: t("8 × 5 = 40。", "8 × 5 = 40。", "8 × 5 = 40."),
      },
      {
        stem: t("平移时把图形翻转了，行不行？", "平移時把圖形翻轉了，行不行？", "Is flipping during a slide allowed?"),
        options: l(["不行，要保持不翻转", "可以", "必须翻转", "都可以"], ["不行，要保持不翻轉", "可以", "必須翻轉", "都可以"], ["No, keep it unflipped", "Yes", "Must flip", "Either"]),
        answer: 0,
        explain: t("平移保持原样，翻转是另一种变换。", "平移保持原樣，翻轉是另一種變換。", "Translation keeps it as is; flipping is a different move."),
      },
      {
        stem: t("一个 24 平方厘米的图形，割补后还是多少？", "一個 24 平方厘米的圖形，割補後還是多少？", "A 24 cm² shape after cut-and-fill is?"),
        options: l(["24", "12", "48", "不确定"], ["24", "12", "48", "不確定"], ["24", "12", "48", "Uncertain"]),
        answer: 0,
        explain: t("面积守恒，仍是 24 平方厘米。", "面積守恆，仍是 24 平方厘米。", "Area is conserved: still 24 cm²."),
      },
      {
        stem: t("数格子估算曲线图形，问题在哪？", "數格子估算曲線圖形，問題在哪？", "What is wrong with counting squares on a curved shape?"),
        options: l(["边界残缺难数清", "格子太小", "颜色不对", "没有格子"], ["邊界殘缺難數清", "格子太小", "顏色不對", "沒有格子"], ["Broken edges are hard to count", "Squares too small", "Wrong colour", "No squares"]),
        answer: 0,
        explain: t("边缘的半格、残格很难数准，容易出错。", "邊緣的半格、殘格很難數準，容易出錯。", "Half and partial squares at the edge are easy to miscount."),
      },
      {
        stem: t("转化的核心思想是？", "轉化的核心思想是？", "The core idea of conversion?"),
        options: l(["把不会的变成会的", "把会的变难", "多算几遍", "换一道题"], ["把不會的變成會的", "把會的變難", "多算幾遍", "換一道題"], ["Turn the unknown into the known", "Make easy things hard", "Compute more times", "Switch problems"]),
        answer: 0,
        explain: t("把陌生问题变形成熟悉的形状。", "把陌生問題變形成熟悉的形狀。", "Reshape an unfamiliar problem into a familiar one."),
      },
    ],
  },

  /* ══════════════ P009 · 小数点移动 ══════════════ */
  P009: {
    title: t("小数点：往右跳一位，放大十倍", "小數點：往右跳一位，放大十倍", "The Decimal Point: One Hop Right, Ten Times Bigger"),
    summary: t(
      "0.009 米只是绣花针大小的 9 毫米。小数点每往右挪一位，数值就乘 10，连跳三位就变成 9 米。",
      "0.009 米只是繡花針大小的 9 毫米。小數點每往右挪一位，數值就乘 10，連跳三位就變成 9 米。",
      "0.009 m is a 9 mm needle. Each hop of the decimal point to the right multiplies by ten, so three hops turn it into 9 m.",
    ),
    tags: [
      t("小数点", "小數點", "Decimal point"),
      t("单位换算", "單位換算", "Units"),
      t("倍数", "倍數", "Scaling"),
    ],
    concept: {
      topic: t("小数点每向右一位，数值乘 10；向左一位，除以 10。", "小數點每向右一位，數值乘 10；向左一位，除以 10。", "One place right multiplies by ten; one place left divides by ten."),
      rule: t("0.009 米 = 9 毫米，单位一变，数字也变。", "0.009 米 = 9 毫米，單位一變，數字也變。", "0.009 m is 9 mm: change the unit and the number changes with it."),
      insight: t("同一个长度，换个单位就像换了把尺子。", "同一個長度，換個單位就像換了把尺子。", "The same length with another unit is like another ruler."),
    },
    blueprint: {
      variable: t("小数点移动的位数。", "小數點移動的位數。", "How many places the point moves."),
      action: t("拖动小数点向右或向左。", "拖動小數點向右或向左。", "Drag the decimal point right or left."),
      feedback: t("画面显示新数值与对应单位。", "畫面顯示新數值與對應單位。", "The canvas shows the new value and unit."),
      epiphany: t("移动小数点等于乘除 10，数值成倍变化。", "移動小數點等於乘除 10，數值成倍變化。", "Moving the point is multiplying or dividing by ten."),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [
      {
        stem: t("0.5 的小数点向右移一位是？", "0.5 的小數點向右移一位是？", "Move the point in 0.5 one place right:"),
        options: l(["5", "0.05", "50", "0.5"], ["5", "0.05", "50", "0.5"], ["5", "0.05", "50", "0.5"]),
        answer: 0,
        explain: t("向右一位乘 10：0.5 × 10 = 5。", "向右一位乘 10：0.5 × 10 = 5。", "One place right multiplies by ten: 5."),
      },
      {
        stem: t("小数点向右移两位，数值变成几倍？", "小數點向右移兩位，數值變成幾倍？", "Two places right multiplies by?"),
        options: l(["10 倍", "100 倍", "20 倍", "2 倍"], ["10 倍", "100 倍", "20 倍", "2 倍"], ["10×", "100×", "20×", "2×"]),
        answer: 1,
        explain: t("每移一位乘 10，两位就是 ×100。", "每移一位乘 10，兩位就是 ×100。", "Each place is ×10, so two places is ×100."),
      },
      {
        stem: t("0.009 米等于多少毫米？", "0.009 米等於多少毫米？", "0.009 m equals how many mm?"),
        options: l(["9", "0.9", "90", "900"], ["9", "0.9", "90", "900"], ["9", "0.9", "90", "900"]),
        answer: 0,
        explain: t("1 米 = 1000 毫米，0.009 × 1000 = 9。", "1 米 = 1000 毫米，0.009 × 1000 = 9。", "1 m = 1000 mm, so 0.009 × 1000 = 9."),
      },
      {
        stem: t("3.2 的小数点向左移一位是？", "3.2 的小數點向左移一位是？", "Move the point in 3.2 one place left:"),
        options: l(["0.32", "32", "0.032", "3.2"], ["0.32", "32", "0.032", "3.2"], ["0.32", "32", "0.032", "3.2"]),
        answer: 0,
        explain: t("向左一位除以 10：3.2 ÷ 10 = 0.32。", "向左一位除以 10：3.2 ÷ 10 = 0.32。", "One place left divides by ten: 0.32."),
      },
      {
        stem: t("小数点和单位换算有什么关系？", "小數點和單位換算有什麼關係？", "How do decimals relate to units?"),
        options: l(["换单位就是移小数点", "没有关系", "只能相加", "只能相减"], ["換單位就是移小數點", "沒有關係", "只能相加", "只能相減"], ["Changing units shifts the point", "No relation", "Only add", "Only subtract"]),
        answer: 0,
        explain: t("米→毫米乘 1000，就是小数点右移三位。", "米→毫米乘 1000，就是小數點右移三位。", "Metres to millimetres is ×1000, i.e. three places right."),
      },
      {
        stem: t("0.07 × 100 等于？", "0.07 × 100 等於？", "0.07 × 100 equals?"),
        options: l(["7", "0.7", "70", "0.007"], ["7", "0.7", "70", "0.007"], ["7", "0.7", "70", "0.007"]),
        answer: 0,
        explain: t("乘 100 就是右移两位：0.07 → 7。", "乘 100 就是右移兩位：0.07 → 7。", "×100 shifts two places right: 0.07 → 7."),
      },
      {
        stem: t("0.009 米连跳三位小数点后是？", "0.009 米連跳三位小數點後是？", "Three hops right from 0.009 m gives?"),
        options: l(["9 米", "0.9 米", "90 米", "0.009 米"], ["9 米", "0.9 米", "90 米", "0.009 米"], ["9 m", "0.9 m", "90 m", "0.009 m"]),
        answer: 0,
        explain: t("0.009 × 1000 = 9。", "0.009 × 1000 = 9。", "0.009 × 1000 = 9."),
      },
      {
        stem: t("小数点向左移三位，相当于除以多少？", "小數點向左移三位，相當於除以多少？", "Three places left divides by?"),
        options: l(["1000", "100", "10", "3"], ["1000", "100", "10", "3"], ["1000", "100", "10", "3"]),
        answer: 0,
        explain: t("每左移一位除以 10，三位就是 ÷1000。", "每左移一位除以 10，三位就是 ÷1000。", "Each left place is ÷10, so three is ÷1000."),
      },
      {
        stem: t("2.5 米等于多少厘米？", "2.5 米等於多少厘米？", "2.5 m equals how many cm?"),
        options: l(["250", "25", "2500", "0.025"], ["250", "25", "2500", "0.025"], ["250", "25", "2500", "0.025"]),
        answer: 0,
        explain: t("1 米 = 100 厘米，2.5 × 100 = 250。", "1 米 = 100 厘米，2.5 × 100 = 250。", "1 m = 100 cm, so 2.5 × 100 = 250."),
      },
      {
        stem: t("移动小数点会改变长度本身吗？", "移動小數點會改變長度本身嗎？", "Does moving the point change the length itself?"),
        options: l(["不会，只是换单位表达", "会变长", "会变短", "无法确定"], ["不會，只是換單位表達", "會變長", "會變短", "無法確定"], ["No, only the unit changes", "It gets longer", "It gets shorter", "Uncertain"]),
        answer: 0,
        explain: t("9 毫米和 0.009 米是同一长度，只是说法不同。", "9 毫米和 0.009 米是同一長度，只是說法不同。", "9 mm and 0.009 m are the same length described differently."),
      },
    ],
  },

  /* ══════════════ P010 · 分数的单位一 ══════════════ */
  P010: {
    title: t("分数：先看清楚「一」是谁", "分數：先看清楚「一」是誰", "Fractions: First Ask What \"One\" Is"),
    summary: t(
      "大象和河马都拿了一半，可河马的一半小得多。因为分数永远只是「部分」和「单位一」的比，整体不同，一半就不同。",
      "大象和河馬都拿了一半，可河馬的一半小得多。因為分數永遠只是「部分」和「單位一」的比，整體不同，一半就不同。",
      "Elephant and hippo each took half, yet the hippo's half is far smaller. A fraction is always a part compared to its whole, so a different whole means a different half.",
    ),
    tags: [
      t("分数", "分數", "Fractions"),
      t("单位一", "單位一", "Unit whole"),
      t("整体与部分", "整體與部分", "Whole & part"),
    ],
    concept: {
      topic: t("分数表示「部分」占「单位一」的比例。", "分數表示「部分」占「單位一」的比例。", "A fraction is a part measured against its whole."),
      rule: t("同一个分数，整体越大，对应的实际量越大。", "同一個分數，整體越大，對應的實際量越大。", "The bigger the whole, the bigger the same fraction."),
      insight: t("比较分数前，先问「一」是不是同一个。", "比較分數前，先問「一」是不是同一個。", "Before comparing fractions, check the wholes are the same."),
    },
    blueprint: {
      variable: t("整体的大小与分成几份。", "整體的大小與分成幾份。", "The size of the whole and the number of parts."),
      action: t("拖动整体大小，观察同一分数的变化。", "拖動整體大小，觀察同一分數的變化。", "Drag the whole's size and watch the same fraction change."),
      feedback: t("画面显示分数与对应的实际大小。", "畫面顯示分數與對應的實際大小。", "The canvas shows the fraction and its actual size."),
      epiphany: t("分数本身没有绝对大小，必须连着「一」一起看。", "分數本身沒有絕對大小，必須連著「一」一起看。", "A fraction has no absolute size; it must be read with its whole."),
      status: t("交互蓝图 · 已开发", "互動藍圖 · 已開發", "Interaction blueprint · ready"),
    },
    quiz: [
      {
        stem: t("一个披萨平均分给 4 人，每人得到几分之几？", "一個披薩平均分給 4 人，每人得到幾分之幾？", "A pizza shared by 4 equally gives each?"),
        options: l(["1/4", "4", "1/2", "3/4"], ["1/4", "4", "1/2", "3/4"], ["1/4", "4", "1/2", "3/4"]),
        answer: 0,
        explain: t("整体分成 4 份，取 1 份，就是 1/4。", "整體分成 4 份，取 1 份，就是 1/4。", "Four equal parts, one taken, is 1/4."),
      },
      {
        stem: t("大象半个大蛋糕和河马半个小蛋糕，一样多吗？", "大象半個大蛋糕和河馬半個小蛋糕，一樣多嗎？", "Half a big cake vs half a small cake: equal?"),
        options: l(["不一样，大蛋糕的一半更大", "一样", "河马更多", "无法比较"], ["不一樣，大蛋糕的一半更大", "一樣", "河馬更多", "無法比較"], ["No, half the big cake is bigger", "Equal", "The hippo gets more", "Cannot compare"]),
        answer: 0,
        explain: t("分数相同但整体不同，实际量就不同。", "分數相同但整體不同，實際量就不同。", "Same fraction, different whole, different amount."),
      },
      {
        stem: t("分数 1/2 里的「2」表示什么？", "分數 1/2 裡的「2」表示什麼？", "In 1/2, what does the 2 mean?"),
        options: l(["整体分成 2 份", "取了 2 份", "有 2 个整体", "结果是 2"], ["整體分成 2 份", "取了 2 份", "有 2 個整體", "結果是 2"], ["The whole is split into 2", "2 parts taken", "There are 2 wholes", "The result is 2"]),
        answer: 0,
        explain: t("分母是「分成几份」，分子才是「取了几份」。", "分母是「分成幾份」，分子才是「取了幾份」。", "The denominator is how many parts; the numerator is how many taken."),
      },
      {
        stem: t("同一个 1/2，整体越大，实际量怎么样？", "同一個 1/2，整體越大，實際量怎麼樣？", "For the same 1/2, a larger whole gives?"),
        options: l(["越大", "越小", "不变", "为零"], ["越大", "越小", "不變", "為零"], ["Larger", "Smaller", "Unchanged", "Zero"]),
        answer: 0,
        explain: t("一半的大小跟着整体走。", "一半的大小跟著整體走。", "Half scales with the whole."),
      },
      {
        stem: t("比较两个分数大小前，最该先确认什么？", "比較兩個分數大小前，最該先確認什麼？", "Before comparing two fractions, confirm what first?"),
        options: l(["整体是不是同一个", "分子大不大", "颜色", "顺序"], ["整體是不是同一個", "分子大不大", "顏色", "順序"], ["Whether the wholes match", "Whether the numerator is big", "Colour", "Order"]),
        answer: 0,
        explain: t("整体不同，分数大小比较就没有意义。", "整體不同，分數大小比較就沒有意義。", "With different wholes, comparing fractions is meaningless."),
      },
      {
        stem: t("3/4 表示整体分成几份？", "3/4 表示整體分成幾份？", "3/4 splits the whole into how many?"),
        options: l(["4 份", "3 份", "7 份", "1 份"], ["4 份", "3 份", "7 份", "1 份"], ["4 parts", "3 parts", "7 parts", "1 part"]),
        answer: 0,
        explain: t("分母 4 表示分成 4 份，分子 3 表示取了 3 份。", "分母 4 表示分成 4 份，分子 3 表示取了 3 份。", "Denominator 4 splits into four; numerator 3 takes three."),
      },
      {
        stem: t("一张饼的 1/2 和半张饼的 1/2，哪个大？", "一張餅的 1/2 和半張餅的 1/2，哪個大？", "Half of a pancake vs half of half a pancake?"),
        options: l(["一张饼的 1/2 大", "半张饼的 1/2 大", "一样大", "无法比较"], ["一張餅的 1/2 大", "半張餅的 1/2 大", "一樣大", "無法比較"], ["Half of the whole pancake", "Half of the half", "Equal", "Cannot compare"]),
        answer: 0,
        explain: t("整体是整张饼时，一半更大。", "整體是整張餅時，一半更大。", "With the whole pancake as the unit, its half is bigger."),
      },
      {
        stem: t("2/2 等于多少？", "2/2 等於多少？", "2/2 equals?"),
        options: l(["1", "0", "2", "1/2"], ["1", "0", "2", "1/2"], ["1", "0", "2", "1/2"]),
        answer: 0,
        explain: t("取了全部 2 份，就是完整的一个整体。", "取了全部 2 份，就是完整的一個整體。", "Taking both parts is the whole, one."),
      },
      {
        stem: t("为什么孩子常在这里绕晕？", "為什麼孩子常在這裡繞暈？", "Why do children get confused here?"),
        options: l(["忽略了「单位一」不同", "因为分数太难", "因为不会加法", "因为没有格子"], ["忽略了「單位一」不同", "因為分數太難", "因為不會加法", "因為沒有格子"], ["They ignore that the wholes differ", "Fractions are too hard", "They can't add", "There are no squares"]),
        answer: 0,
        explain: t("只盯分子分母，忘了整体可能不一样。", "只盯分子分母，忘了整體可能不一樣。", "Watching only numerator and denominator, they forget the wholes may differ."),
      },
      {
        stem: t("1/3 和 1/3，整体一大一小，哪个实际更大？", "1/3 和 1/3，整體一大一小，哪個實際更大？", "Two 1/3s with different wholes: which is bigger?"),
        options: l(["整体大的那个", "整体小的那个", "一样", "无法判断"], ["整體大的那個", "整體小的那個", "一樣", "無法判斷"], ["The one with the bigger whole", "The smaller whole", "Equal", "Cannot tell"]),
        answer: 0,
        explain: t("同分母同分子，整体越大，对应的量越大。", "同分母同分子，整體越大，對應的量越大。", "Same fraction, bigger whole, bigger amount."),
      },
    ],
  },
};
