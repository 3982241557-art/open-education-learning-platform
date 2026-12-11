/*
 * H001 · 集合的交并补
 * ===================
 *
 * 14 道题（单选 / 多选 / 填空），三语齐全，每个选项带独立解析。
 * 数学符号统一写成文本形式：∁_U A、∪、∩、∅、≠、≤、≥、x²。
 */
const t = (a, b, c) => ({ "zh-CN": a, "zh-TW": b, en: c });
const o = (a, b, c) => ({ "zh-CN": a, "zh-TW": b, en: c });

module.exports = [
  /* ── 1 ── */
  {
    id: "H001-q1",
    type: "single",
    stem: t(
      "在微信社交圈的数学模型中，若集合 A 代表“喜爱看小众电影的人”，集合 B 代表“在深夜有空聊天的人”。当你想要寻找“深夜能陪你聊小众电影的死党”时，在数学上应当求这两个集合的某种运算。关于这一运算的本质，下列说法正确的是？",
      "在微信社交圈的數學模型中，若集合 A 代表「喜愛看小眾電影的人」，集合 B 代表「在深夜有空聊天的人」。當你想要尋找「深夜能陪你聊小眾電影的死黨」時，在數學上應當求這兩個集合的某種運算。關於這一運算的本質，下列說法正確的是？",
      "In a WeChat social-circle model, set A is “people who love niche films” and set B is “people free to chat late at night”. You want the “late-night friend who watches niche films with you”. Which statement about the operation you need is correct?",
    ),
    options: o(
      ["应求 A ∪ (∁_U B)，本质是排除所有深夜没空聊天的人。", "应求补集 ∁_U A，本质是探索自己认知圈子之外的未知好友。", "应求交集 A ∩ B，本质是寻找同时满足两个条件的“共同底线”。", "应求并集 A ∪ B，本质是把所有认识的人加起来拓宽资源总量。"],
      ["應求 A ∪ (∁_U B)，本質是排除所有深夜沒空聊天的人。", "應求補集 ∁_U A，本質是探索自己認知圈子之外的未知好友。", "應求交集 A ∩ B，本質是尋找同時滿足兩個條件的「共同底線」。", "應求並集 A ∪ B，本質是把所有認識的人加起來拓寬資源總量。"],
      ["Use A ∪ (∁_U B) to exclude everyone busy at night.", "Use the complement ∁_U A to explore friends outside your circle.", "Use the intersection A ∩ B to find the “shared baseline” meeting both conditions.", "Use the union A ∪ B to pool everyone and widen your resources."],
    ),
    optionExplains: o(
      ["该运算逻辑将所有看小众电影的人与没空聊天的人进行了合并，无法准确过滤出兼具两项特征的交叠对象。", "补集代表除了集合 A 之外的全集其余部分，即不看小众电影的人，与目标诉求背道而驰。", "交集代表“既要……又要……”，用于筛选同时具备两个条件（既看小众电影又深夜有空）的特定人群。", "并集是把两个圈子的人照单全收并去重，包含只看电影没空聊天或只有空聊天不看电影的人，无法满足“既要又要”的筛选要求。"],
      ["該運算邏輯將所有看小眾電影的人與沒空聊天的人進行了合併，無法準確過濾出兼具兩項特徵的交疊對象。", "補集代表除了集合 A 之外的全集其餘部分，即不看小眾電影的人，與目標訴求背道而馳。", "交集代表「既要……又要……」，用於篩選同時具備兩個條件（既看小眾電影又深夜有空）的特定人群。", "並集是把兩個圈子的人照單全收並去重，包含只看電影沒空聊天或只有空聊天不看電影的人，無法滿足「既要又要」的篩選要求。"],
      ["This merges film lovers with people busy at night, so it cannot filter for those with both traits.", "The complement is everything outside A, i.e. non-film-lovers, the opposite of what you want.", "Intersection means “both…and…”, selecting people with both traits (film lover and free at night).", "Union takes everyone from both circles and de-duplicates, including people with only one trait, so it fails the “both” filter."],
    ),
    answer: 2,
    explain: t(
      "“既要看小众电影，又要深夜有空”对应交集 A ∩ B，即同时属于两个集合的部分。",
      "「既要看小眾電影，又要深夜有空」對應交集 A ∩ B，即同時屬於兩個集合的部分。",
      "“Both a film lover and free at night” is the intersection A ∩ B, the part in both sets.",
    ),
  },

  /* ── 2 ── */
  {
    id: "H001-q2",
    type: "single",
    stem: t(
      "某班级组织社团活动，已知加入篮球社的同学组成集合 A（共 30 人），加入电竞社的同学组成集合 B（共 25 人），其中既打篮球又打电竞的同学有 10 人。那么该班级至少参加了这两个社团之一的总人数（即 A ∪ B 的元素个数）是多少？",
      "某班級組織社團活動，已知加入籃球社的同學組成集合 A（共 30 人），加入電競社的同學組成集合 B（共 25 人），其中既打籃球又打電競的同學有 10 人。那麼該班級至少參加了這兩個社團之一的總人數（即 A ∪ B 的元素個數）是多少？",
      "A class has 30 students in the basketball club (set A) and 25 in the e-sports club (set B), with 10 in both. How many joined at least one of the two clubs (the size of A ∪ B)?",
    ),
    options: o(
      ["15 人", "35 人", "45 人", "55 人"],
      ["15 人", "35 人", "45 人", "55 人"],
      ["15", "35", "45", "55"],
    ),
    optionExplains: o(
      ["该选项误将仅参加其中一个社团的人数差额当成了并集元素总数。", "该选项错误地用总人数减去了重叠人数的两倍，导致计算数值偏小。", "根据并集运算的去重原理，|A ∪ B| = |A| + |B| - |A ∩ B| = 30 + 25 - 10 = 45 人。", "该选项直接将两个集合的人数相加（30 + 25），忽略了重叠区域 10 人被重复计算的去重规则。"],
      ["該選項誤將僅參加其中一個社團的人數差額當成了並集元素總數。", "該選項錯誤地用總人數減去了重疊人數的兩倍，導致計算數值偏小。", "根據並集運算的去重原理，|A ∪ B| = |A| + |B| - |A ∩ B| = 30 + 25 - 10 = 45 人。", "該選項直接將兩個集合的人數相加（30 + 25），忽略了重疊區域 10 人被重複計算的去重規則。"],
      ["This mistakes the difference of the one-club-only counts for the union size.", "This subtracts twice the overlap, making the result too small.", "By de-duplication, |A ∪ B| = |A| + |B| - |A ∩ B| = 30 + 25 - 10 = 45.", "This simply adds 30 + 25, ignoring that the 10 in both were double-counted."],
    ),
    answer: 2,
    explain: t(
      "并集去重：30 + 25 - 10 = 45 人。",
      "並集去重：30 + 25 - 10 = 45 人。",
      "Union with de-duplication: 30 + 25 - 10 = 45.",
    ),
  },

  /* ── 3 ── */
  {
    id: "H001-q3",
    type: "single",
    stem: t(
      "已知集合 A = {1, 2, 3, 4}，集合 B = {3, 4, 5, 6}。下列关于求并集 A ∪ B 的计算结果与去重逻辑的表述，正确的是哪一项？",
      "已知集合 A = {1, 2, 3, 4}，集合 B = {3, 4, 5, 6}。下列關於求並集 A ∪ B 的計算結果與去重邏輯的表述，正確的是哪一項？",
      "Given A = {1, 2, 3, 4} and B = {3, 4, 5, 6}, which statement about A ∪ B and its de-duplication is correct?",
    ),
    options: o(
      ["A ∪ B = {3, 4}，因为并集只保留两个集合都存在的公共元素。", "A ∪ B = {1, 2, 3, 4, 5, 6}，重复元素 3 和 4 在合并时只记录一次。", "A ∪ B = {1, 2, 5, 6}，因为合并时相同的元素会抵消剔除。", "A ∪ B = {1, 2, 3, 3, 4, 4, 5, 6}，因为并集是将两集合所有元素直接拼合。"],
      ["A ∪ B = {3, 4}，因為並集只保留兩個集合都存在的公共元素。", "A ∪ B = {1, 2, 3, 4, 5, 6}，重複元素 3 和 4 在合併時只記錄一次。", "A ∪ B = {1, 2, 5, 6}，因為合併時相同的元素會抵消剔除。", "A ∪ B = {1, 2, 3, 3, 4, 4, 5, 6}，因為並集是將兩集合所有元素直接拼合。"],
      ["A ∪ B = {3, 4}, keeping only shared elements.", "A ∪ B = {1, 2, 3, 4, 5, 6}, with 3 and 4 recorded once.", "A ∪ B = {1, 2, 5, 6}, since equal elements cancel.", "A ∪ B = {1, 2, 3, 3, 4, 4, 5, 6}, simply concatenating both."],
    ),
    optionExplains: o(
      ["仅保留公共元素属于“交集（A ∩ B）”的定义，而非“并集（A ∪ B）”。", "并集运算代表“照单全收”，且集合中的元素具有互异性，重复元素必须去重保留一份。", "并集包含所有属于 A 或属于 B 的元素，公共元素去重后依然包含在并集中，不会被完全消除。", "集合的元素具有互异性，集合表达式中绝不能出现重复的相同元素。"],
      ["僅保留公共元素屬於「交集（A ∩ B）」的定義，而非「並集（A ∪ B）」。", "並集運算代表「照單全收」，且集合中的元素具有互異性，重複元素必須去重保留一份。", "並集包含所有屬於 A 或屬於 B 的元素，公共元素去重後依然包含在並集中，不會被完全消除。", "集合的元素具有互異性，集合表達式中絕不能出現重複的相同元素。"],
      ["Keeping only shared elements is the intersection (A ∩ B), not the union.", "The union takes everything, and since elements are distinct, duplicates are kept once.", "The union has every element of A or B; shared elements stay after de-duplication.", "Sets have distinct elements, so a set expression never repeats one."],
    ),
    answer: 1,
    explain: t(
      "并集包含所有元素并去重：{1, 2, 3, 4, 5, 6}。",
      "並集包含所有元素並去重：{1, 2, 3, 4, 5, 6}。",
      "The union holds all elements, de-duplicated: {1, 2, 3, 4, 5, 6}.",
    ),
  },

  /* ── 4 ── */
  {
    id: "H001-q4",
    type: "single",
    stem: t(
      "在数轴上，已知集合 A = {x | x < 2}，集合 B = {x | x > -1}。求并集 A ∪ B 的结果为？",
      "在數軸上，已知集合 A = {x | x < 2}，集合 B = {x | x > -1}。求並集 A ∪ B 的結果為？",
      "On the number line, A = {x | x < 2} and B = {x | x > -1}. What is A ∪ B?",
    ),
    options: o(
      ["{x | x ≤ -1 或 x ≥ 2}", "R（全体实数）", "{x | -1 < x < 2}", "∅（空集）"],
      ["{x | x ≤ -1 或 x ≥ 2}", "R（全體實數）", "{x | -1 < x < 2}", "∅（空集）"],
      ["{x | x ≤ -1 or x ≥ 2}", "R (all real numbers)", "{x | -1 < x < 2}", "∅ (empty set)"],
    ),
    optionExplains: o(
      ["该结果是交集 A ∩ B 在全集 R 下的补集，混淆了并集与补集的运算逻辑。", "区间 (-∞, 2) 与 (-1, +∞) 在数轴上拼接重叠后覆盖了整条实数轴，因此其并集为全体实数。", "该区间是两集合在数轴上重叠的线段，属于交集 A ∩ B 的运算结果，而非并集。", "两个集合在数轴上存在广阔的重叠与拼接区域，并集不可能为空。"],
      ["該結果是交集 A ∩ B 在全集 R 下的補集，混淆了並集與補集的運算邏輯。", "區間 (-∞, 2) 與 (-1, +∞) 在數軸上拼接重疊後覆蓋了整條實數軸，因此其並集為全體實數。", "該區間是兩集合在數軸上重疊的線段，屬於交集 A ∩ B 的運算結果，而非並集。", "兩個集合在數軸上存在廣闊的重疊與拼接區域，並集不可能為空。"],
      ["This is the complement of A ∩ B in R, confusing union with complement.", "(-∞, 2) and (-1, +∞) together cover the whole line, so the union is all reals.", "This interval is the overlap, i.e. the intersection A ∩ B, not the union.", "The sets overlap and extend widely, so the union cannot be empty."],
    ),
    answer: 1,
    explain: t(
      "(-∞, 2) ∪ (-1, +∞) = R。",
      "(-∞, 2) ∪ (-1, +∞) = R。",
      "(-∞, 2) ∪ (-1, +∞) = R.",
    ),
  },

  /* ── 5 ── */
  {
    id: "H001-q5",
    type: "multiple",
    stem: t(
      "已知数轴上的两个区间集合 A = {x | 1 ≤ x ≤ 5} 与 B = {x | 3 ≤ x ≤ 8}。关于它们的交集 A ∩ B 与并集 A ∪ B，下列说法正确的有哪些？（请选择所有适用选项）",
      "已知數軸上的兩個區間集合 A = {x | 1 ≤ x ≤ 5} 與 B = {x | 3 ≤ x ≤ 8}。關於它們的交集 A ∩ B 與並集 A ∪ B，下列說法正確的有哪些？（請選擇所有適用選項）",
      "For the intervals A = {x | 1 ≤ x ≤ 5} and B = {x | 3 ≤ x ≤ 8}, which statements about A ∩ B and A ∪ B are correct? (Select all that apply)",
    ),
    options: o(
      ["在计算 A ∪ B 时，重叠区间 [3, 5] 被计算了两次，因此实际并集应扣除该区间。", "并集 A ∪ B = {x | 1 ≤ x ≤ 8}，通过拼接两线段拓宽了取值边界。", "交集 A ∩ B 的边界端点 x = 3 和 x = 5 均可取到，因为它们同时属于集合 A 和集合 B。", "交集 A ∩ B = {x | 3 ≤ x ≤ 5}，代表两区间在数轴上重叠的“共同底线”。"],
      ["在計算 A ∪ B 時，重疊區間 [3, 5] 被計算了兩次，因此實際並集應扣除該區間。", "並集 A ∪ B = {x | 1 ≤ x ≤ 8}，通過拼接兩線段拓寬了取值邊界。", "交集 A ∩ B 的邊界端點 x = 3 和 x = 5 均可取到，因為它們同時屬於集合 A 和集合 B。", "交集 A ∩ B = {x | 3 ≤ x ≤ 5}，代表兩區間在數軸上重疊的「共同底線」。"],
      ["When forming A ∪ B, the overlap [3, 5] is counted twice, so it must be subtracted.", "The union A ∪ B = {x | 1 ≤ x ≤ 8}, widening the range by joining the segments.", "The endpoints x = 3 and x = 5 of A ∩ B are included, since they lie in both sets.", "The intersection A ∩ B = {x | 3 ≤ x ≤ 5}, the “shared baseline” where the intervals overlap."],
    ),
    optionExplains: o(
      ["错误，并集对重叠区间只需去重保留一次，不能将其扣除。", "正确，两区间拼接覆盖了从 1 到 8 的全部闭区间。", "正确，两个端点均同时满足 1 ≤ x ≤ 5 与 3 ≤ x ≤ 8。", "正确，两区间在数轴上的公共重叠部分即为闭区间 [3, 5]。"],
      ["錯誤，並集對重疊區間只需去重保留一次，不能將其扣除。", "正確，兩區間拼接覆蓋了從 1 到 8 的全部閉區間。", "正確，兩個端點均同時滿足 1 ≤ x ≤ 5 與 3 ≤ x ≤ 8。", "正確，兩區間在數軸上的公共重疊部分即為閉區間 [3, 5]。"],
      ["Wrong: the union keeps the overlap once after de-duplication; it is not subtracted.", "Correct: together they cover the whole closed interval from 1 to 8.", "Correct: both endpoints satisfy 1 ≤ x ≤ 5 and 3 ≤ x ≤ 8.", "Correct: the shared part is the closed interval [3, 5]."],
    ),
    answer: [1, 2, 3],
    explain: t(
      "A ∪ B = [1, 8]，A ∩ B = [3, 5]，端点 3、5 同时属于两集合。",
      "A ∪ B = [1, 8]，A ∩ B = [3, 5]，端點 3、5 同時屬於兩集合。",
      "A ∪ B = [1, 8] and A ∩ B = [3, 5]; endpoints 3 and 5 lie in both sets.",
    ),
  },

  /* ── 6 ── */
  {
    id: "H001-q6",
    type: "single",
    stem: t(
      "在“信息茧房”的社会心理学现象中，算法不断向用户推送符合其偏好的内容，这本质上是在无限强化用户的“交集”。若将互联网上所有信息的全集记为 U，用户个人认知舒适区记为集合 A，那么要打破信息茧房，数学上的破局之道是主动探索哪一部分？",
      "在「資訊繭房」的社會心理學現象中，演算法不斷向用戶推送符合其偏好的內容，這本質上是在無限強化用戶的「交集」。若將網際網路上所有資訊的全集記為 U，用戶個人認知舒適區記為集合 A，那麼要打破資訊繭房，數學上的破局之道是主動探索哪一部分？",
      "In the “information cocoon”, algorithms keep pushing content that matches your preferences, endlessly reinforcing your “intersection”. If U is all information online and A is your comfort zone, which part should you explore to break out?",
    ),
    options: o(
      ["子集 A ⊆ U，即进一步收缩自己的阅读范围以提高专注度。", "空集 ∅，即清空现有的全部认知标签重新开始。", "补集 ∁_U A，即主动接触并吸收自己认知圈子之外的新知识与新视角。", "交集 A ∩ U，即继续在全集 U 中寻找与自己完全一致的观点。"],
      ["子集 A ⊆ U，即進一步收縮自己的閱讀範圍以提高專注度。", "空集 ∅，即清空現有的全部認知標籤重新開始。", "補集 ∁_U A，即主動接觸並吸收自己認知圈子之外的新知識與新視角。", "交集 A ∩ U，即繼續在全集 U 中尋找與自己完全一致的觀點。"],
      ["The subset A ⊆ U, shrinking your reading range to focus.", "The empty set ∅, wiping all your tags to restart.", "The complement ∁_U A, reaching for knowledge and views outside your circle.", "The intersection A ∩ U, hunting in U for views that match you."],
    ),
    optionExplains: o(
      ["进一步收缩认知范围会加剧茧房效应，无法达到“打破茧房”的效果。", "清空现有认知不符合吸收新知识的逻辑，破局关键在于向外拓展而非归零。", "全集 U 挖掉已有认知 A 后剩下的无垠空间即为补集 ∁_U A，探索它才能突破原有舒适区。", "A ∩ U 仍然等于 A 本身，这只会进一步加固原有的信息茧房。"],
      ["進一步收縮認知範圍會加劇繭房效應，無法達到「打破繭房」的效果。", "清空現有認知不符合吸收新知識的邏輯，破局關鍵在於向外拓展而非歸零。", "全集 U 挖掉已有認知 A 後剩下的無垠空間即為補集 ∁_U A，探索它才能突破原有舒適區。", "A ∩ U 仍然等於 A 本身，這只會進一步加固原有的資訊繭房。"],
      ["Shrinking further worsens the cocoon; it cannot break it.", "Wiping your knowledge is not how you take in the new; the key is reaching outward, not resetting.", "U minus A is the complement ∁_U A; exploring it breaks the comfort zone.", "A ∩ U is just A, which only reinforces the cocoon."],
    ),
    answer: 2,
    explain: t(
      "补集 ∁_U A 是全集里你尚未接触的部分，探索它才能突破茧房。",
      "補集 ∁_U A 是全集裡你尚未接觸的部分，探索它才能突破繭房。",
      "The complement ∁_U A is the part of U you have not met; exploring it breaks the cocoon.",
    ),
  },

  /* ── 7 ── */
  {
    id: "H001-q7",
    type: "single",
    stem: t(
      "设全集 U = {x ∈ R | -5 ≤ x ≤ 5}，集合 A = {x ∈ R | 1 < x ≤ 4}。则补集 ∁_U A 等于？",
      "設全集 U = {x ∈ R | -5 ≤ x ≤ 5}，集合 A = {x ∈ R | 1 < x ≤ 4}。則補集 ∁_U A 等於？",
      "With U = {x ∈ R | -5 ≤ x ≤ 5} and A = {x ∈ R | 1 < x ≤ 4}, what is ∁_U A?",
    ),
    options: o(
      ["{x | -5 ≤ x ≤ 1 或 4 < x ≤ 5}", "{x | -5 < x < 1 或 4 < x < 5}", "{x | 1 ≤ x < 4}", "{x | -5 ≤ x < 1 或 4 ≤ x ≤ 5}"],
      ["{x | -5 ≤ x ≤ 1 或 4 < x ≤ 5}", "{x | -5 < x < 1 或 4 < x < 5}", "{x | 1 ≤ x < 4}", "{x | -5 ≤ x < 1 或 4 ≤ x ≤ 5}"],
      ["{x | -5 ≤ x ≤ 1 or 4 < x ≤ 5}", "{x | -5 < x < 1 or 4 < x < 5}", "{x | 1 ≤ x < 4}", "{x | -5 ≤ x < 1 or 4 ≤ x ≤ 5}"],
    ),
    optionExplains: o(
      ["求补集时须在全集范围内挖去 A，且开闭边界取反：原开区间端点 1 在补集中变闭，原闭区间端点 4 在补集中变开。", "该选项将全集 U 原本闭合的外边界端点 -5 和 5 错误地变为了开区间。", "该选项仅对集合 A 的内部端点取反，完全忽略了全集 U 的外层边界限制。", "该选项在求补集时忘记颠倒边界端点的开闭状态（误将开端点留为开、闭端点留为闭）。"],
      ["求補集時須在全集範圍內挖去 A，且開閉邊界取反：原開區間端點 1 在補集中變閉，原閉區間端點 4 在補集中變開。", "該選項將全集 U 原本閉合的外邊界端點 -5 和 5 錯誤地變為了開區間。", "該選項僅對集合 A 的內部端點取反，完全忽略了全集 U 的外層邊界限制。", "該選項在求補集時忘記顛倒邊界端點的開閉狀態（誤將開端點留為開、閉端點留為閉）。"],
      ["The complement removes A from U and flips open/closed: endpoint 1 becomes closed, endpoint 4 becomes open.", "This wrongly opens U's outer endpoints -5 and 5, which are closed.", "This only flips A's inner endpoints and ignores U's outer bounds.", "This forgets to flip the open/closed state of the endpoints."],
    ),
    answer: 0,
    explain: t(
      "∁_U A = [-5, 1] ∪ (4, 5]。",
      "∁_U A = [-5, 1] ∪ (4, 5]。",
      "∁_U A = [-5, 1] ∪ (4, 5].",
    ),
  },

  /* ── 8 ── */
  {
    id: "H001-q8",
    type: "fill",
    stem: t(
      "在数轴上联立解不等式组：满足条件 2x - 4 > 0 且 x + 1 ≤ 6。将解集表示为集合交集的形式，则 x 的取值范围是 2 < x ≤ ___。",
      "在數軸上聯立解不等式組：滿足條件 2x - 4 > 0 且 x + 1 ≤ 6。將解集表示為集合交集的形式，則 x 的取值範圍是 2 < x ≤ ___。",
      "Solve the system 2x - 4 > 0 and x + 1 ≤ 6. Written as an intersection, the solution is 2 < x ≤ ___.",
    ),
    fillAnswer: "5",
    explain: t(
      "由 2x - 4 > 0 解得 x > 2，由 x + 1 ≤ 6 解得 x ≤ 5。取两者的交集即得 2 < x ≤ 5。",
      "由 2x - 4 > 0 解得 x > 2，由 x + 1 ≤ 6 解得 x ≤ 5。取兩者的交集即得 2 < x ≤ 5。",
      "2x - 4 > 0 gives x > 2, and x + 1 ≤ 6 gives x ≤ 5; their intersection is 2 < x ≤ 5.",
    ),
  },

  /* ── 9 ── */
  {
    id: "H001-q9",
    type: "single",
    stem: t(
      "已知集合 A = {x | x ≥ -2}，集合 B = {x | x < 3}。在数轴上画线寻找两者的重叠线段（交集 A ∩ B），其结果是？",
      "已知集合 A = {x | x ≥ -2}，集合 B = {x | x < 3}。在數軸上畫線尋找兩者的重疊線段（交集 A ∩ B），其結果是？",
      "With A = {x | x ≥ -2} and B = {x | x < 3}, what is the overlap A ∩ B on the number line?",
    ),
    options: o(
      ["R（全体实数）", "{x | -2 < x ≤ 3}", "{x | -2 ≤ x < 3}", "{x | x < -2 或 x ≥ 3}"],
      ["R（全體實數）", "{x | -2 < x ≤ 3}", "{x | -2 ≤ x < 3}", "{x | x < -2 或 x ≥ 3}"],
      ["R (all reals)", "{x | -2 < x ≤ 3}", "{x | -2 ≤ x < 3}", "{x | x < -2 or x ≥ 3}"],
    ),
    optionExplains: o(
      ["全体实数是 A ∪ B（并集）的结果，而非交集。", "该选项颠倒了端点 -2 与 3 的开闭状态。", "集合 A 包含端点 -2（实心点），集合 B 不包含端点 3（空心点），重叠区域为 [-2, 3)。", "该选项求的是交集 A ∩ B 的补集，而非交集本身。"],
      ["全體實數是 A ∪ B（並集）的結果，而非交集。", "該選項顛倒了端點 -2 與 3 的開閉狀態。", "集合 A 包含端點 -2（實心點），集合 B 不包含端點 3（空心點），重疊區域為 [-2, 3)。", "該選項求的是交集 A ∩ B 的補集，而非交集本身。"],
      ["All reals is the union A ∪ B, not the intersection.", "This swaps the open/closed states of -2 and 3.", "A includes -2 (solid) and B excludes 3 (open), so the overlap is [-2, 3).", "This is the complement of A ∩ B, not the intersection itself."],
    ),
    answer: 2,
    explain: t(
      "A ∩ B = [-2, 3)。",
      "A ∩ B = [-2, 3)。",
      "A ∩ B = [-2, 3).",
    ),
  },

  /* ── 10 ── */
  {
    id: "H001-q10",
    type: "fill",
    stem: t(
      "已知集合 A = {x | x > a}，集合 B = {x | x ≤ 4}。若两个集合的交集不为空集（即 A ∩ B ≠ ∅），则实数 a 必须满足的条件是 a < ___。",
      "已知集合 A = {x | x > a}，集合 B = {x | x ≤ 4}。若兩個集合的交集不為空集（即 A ∩ B ≠ ∅），則實數 a 必須滿足的條件是 a < ___。",
      "With A = {x | x > a} and B = {x | x ≤ 4}, if A ∩ B ≠ ∅ then a must satisfy a < ___.",
    ),
    fillAnswer: "4",
    explain: t(
      "在数轴上，x > a 向右延伸，x ≤ 4 向左延伸。要使两条射线存在重叠线段，起点 a 必须严格位于 4 的左侧，即 a < 4。",
      "在數軸上，x > a 向右延伸，x ≤ 4 向左延伸。要使兩條射線存在重疊線段，起點 a 必須嚴格位於 4 的左側，即 a < 4。",
      "On the line, x > a goes right and x ≤ 4 goes left; for them to overlap, the start a must be strictly left of 4, so a < 4.",
    ),
  },

  /* ── 11 ── */
  {
    id: "H001-q11",
    type: "single",
    stem: t(
      "设全集 U = R，已知集合 A = {x | x² - 4 ≤ 0}，集合 B = {x | x > 1}。则集合 (∁_U B) ∩ A 为？",
      "設全集 U = R，已知集合 A = {x | x² - 4 ≤ 0}，集合 B = {x | x > 1}。則集合 (∁_U B) ∩ A 為？",
      "With U = R, A = {x | x² - 4 ≤ 0}, B = {x | x > 1}, what is (∁_U B) ∩ A?",
    ),
    options: o(
      ["{x | x ≤ -2}", "{x | -2 ≤ x < 1}", "{x | 1 < x ≤ 2}", "{x | -2 ≤ x ≤ 1}"],
      ["{x | x ≤ -2}", "{x | -2 ≤ x < 1}", "{x | 1 < x ≤ 2}", "{x | -2 ≤ x ≤ 1}"],
      ["{x | x ≤ -2}", "{x | -2 ≤ x < 1}", "{x | 1 < x ≤ 2}", "{x | -2 ≤ x ≤ 1}"],
    ),
    optionExplains: o(
      ["该选项未正确求解二次不等式 A 的取值区间。", "在求 ∁_U B 时，原开区间 x > 1 取补后应包含端点 1（即 x ≤ 1），该选项漏掉了端点 1。", "该选项误算成了未取补集前的交集 A ∩ B。", "解得 A = [-2, 2]，而 ∁_U B = (-∞, 1]。两者的交集重叠区域为 [-2, 1]。"],
      ["該選項未正確求解二次不等式 A 的取值區間。", "在求 ∁_U B 時，原開區間 x > 1 取補後應包含端點 1（即 x ≤ 1），該選項漏掉了端點 1。", "該選項誤算成了未取補集前的交集 A ∩ B。", "解得 A = [-2, 2]，而 ∁_U B = (-∞, 1]。兩者的交集重疊區域為 [-2, 1]。"],
      ["This does not solve the quadratic inequality for A.", "The complement of x > 1 includes 1, i.e. x ≤ 1; this option drops endpoint 1.", "This is A ∩ B before taking the complement.", "A = [-2, 2] and ∁_U B = (-∞, 1], so the overlap is [-2, 1]."],
    ),
    answer: 3,
    explain: t(
      "A = [-2, 2]，∁_U B = (-∞, 1]，交集为 [-2, 1]。",
      "A = [-2, 2]，∁_U B = (-∞, 1]，交集為 [-2, 1]。",
      "A = [-2, 2] and ∁_U B = (-∞, 1], so the intersection is [-2, 1].",
    ),
  },

  /* ── 12 ── */
  {
    id: "H001-q12",
    type: "single",
    stem: t(
      "设全集 U = R，集合 A = {x | 0 < x < 3}，集合 B = {x | x ≥ 2}。则 ∁_U (A ∩ B) 为？",
      "設全集 U = R，集合 A = {x | 0 < x < 3}，集合 B = {x | x ≥ 2}。則 ∁_U (A ∩ B) 為？",
      "With U = R, A = {x | 0 < x < 3}, B = {x | x ≥ 2}, what is ∁_U (A ∩ B)?",
    ),
    options: o(
      ["{x | x < 2 或 x ≥ 3}", "{x | 0 < x < 2}", "{x | 2 ≤ x < 3}", "{x | x ≤ 2 或 x > 3}"],
      ["{x | x < 2 或 x ≥ 3}", "{x | 0 < x < 2}", "{x | 2 ≤ x < 3}", "{x | x ≤ 2 或 x > 3}"],
      ["{x | x < 2 or x ≥ 3}", "{x | 0 < x < 2}", "{x | 2 ≤ x < 3}", "{x | x ≤ 2 or x > 3}"],
    ),
    optionExplains: o(
      ["先求交集 A ∩ B = [2, 3)，再对其求补集，开闭端点反转后得到 (-∞, 2) ∪ [3, +∞)。", "该选项错误地只求了集合 A 内部去除 B 后的剩余部分，未考虑整个实数集 U。", "该选项直接给出了交集 A ∩ B 的结果，忘记了最外层的补集运算 ∁_U。", "在对 [2, 3) 求补集时，端点 2 应该变为开区间（即 x < 2），该选项保留了闭区间。"],
      ["先求交集 A ∩ B = [2, 3)，再對其求補集，開閉端點反轉後得到 (-∞, 2) ∪ [3, +∞)。", "該選項錯誤地只求了集合 A 內部去除 B 後的剩餘部分，未考慮整個實數集 U。", "該選項直接給出了交集 A ∩ B 的結果，忘記了最外層的補集運算 ∁_U。", "在對 [2, 3) 求補集時，端點 2 應該變為開區間（即 x < 2），該選項保留了閉區間。"],
      ["First A ∩ B = [2, 3), then its complement flips the endpoints to (-∞, 2) ∪ [3, +∞).", "This only takes the rest of A after removing B, ignoring all of U.", "This is A ∩ B itself, forgetting the outer complement.", "Complementing [2, 3) makes 2 open (x < 2); this option keeps it closed."],
    ),
    answer: 0,
    explain: t(
      "A ∩ B = [2, 3)，∁_U (A ∩ B) = (-∞, 2) ∪ [3, +∞)。",
      "A ∩ B = [2, 3)，∁_U (A ∩ B) = (-∞, 2) ∪ [3, +∞)。",
      "A ∩ B = [2, 3), so ∁_U (A ∩ B) = (-∞, 2) ∪ [3, +∞).",
    ),
  },

  /* ── 13 ── */
  {
    id: "H001-q13",
    type: "multiple",
    stem: t(
      "设全集 U = R，集合 A = {x | x < 1 或 x > 4}，集合 B = {x | 2 ≤ x ≤ 5}。下列结论正确的有哪些？（请选择所有适用选项）",
      "設全集 U = R，集合 A = {x | x < 1 或 x > 4}，集合 B = {x | 2 ≤ x ≤ 5}。下列結論正確的有哪些？（請選擇所有適用選項）",
      "With U = R, A = {x | x < 1 or x > 4}, B = {x | 2 ≤ x ≤ 5}, which conclusions are correct? (Select all that apply)",
    ),
    options: o(
      ["∁_U A = {x | 1 ≤ x ≤ 4}", "A ∪ B = R", "(∁_U A) ∩ B = {x | 2 ≤ x ≤ 4}", "A ∩ B = {x | 4 < x ≤ 5}"],
      ["∁_U A = {x | 1 ≤ x ≤ 4}", "A ∪ B = R", "(∁_U A) ∩ B = {x | 2 ≤ x ≤ 4}", "A ∩ B = {x | 4 < x ≤ 5}"],
      ["∁_U A = {x | 1 ≤ x ≤ 4}", "A ∪ B = R", "(∁_U A) ∩ B = {x | 2 ≤ x ≤ 4}", "A ∩ B = {x | 4 < x ≤ 5}"],
    ),
    optionExplains: o(
      ["正确，挖去 x < 1 和 x > 4 后，剩余中间闭区间 [1, 4]。", "不正确，区间 [1, 2) 既不属于集合 A 也不属于集合 B，因此并集未覆盖全体实数。", "正确，补集 [1, 4] 与集合 B = [2, 5] 的重叠线段即为 [2, 4]。", "正确，集合 A 中只有 x > 4 的区域与 B = [2, 5] 产生交集，重叠部分为 (4, 5]。"],
      ["正確，挖去 x < 1 和 x > 4 後，剩餘中間閉區間 [1, 4]。", "不正確，區間 [1, 2) 既不屬於集合 A 也不屬於集合 B，因此並集未覆蓋全體實數。", "正確，補集 [1, 4] 與集合 B = [2, 5] 的重疊線段即為 [2, 4]。", "正確，集合 A 中只有 x > 4 的區域與 B = [2, 5] 產生交集，重疊部分為 (4, 5]。"],
      ["Correct: removing x < 1 and x > 4 leaves the middle [1, 4].", "Incorrect: [1, 2) is in neither A nor B, so the union is not all of R.", "Correct: [1, 4] overlapped with B = [2, 5] is [2, 4].", "Correct: only the x > 4 part of A meets B = [2, 5], giving (4, 5]."],
    ),
    answer: [0, 2, 3],
    explain: t(
      "∁_U A = [1, 4]，(∁_U A) ∩ B = [2, 4]，A ∩ B = (4, 5]；而 A ∪ B 缺 [1, 2)，不等于 R。",
      "∁_U A = [1, 4]，(∁_U A) ∩ B = [2, 4]，A ∩ B = (4, 5]；而 A ∪ B 缺 [1, 2)，不等於 R。",
      "∁_U A = [1, 4], (∁_U A) ∩ B = [2, 4], A ∩ B = (4, 5]; A ∪ B misses [1, 2), so it is not R.",
    ),
  },

  /* ── 14 ── */
  {
    id: "H001-q14",
    type: "single",
    stem: t(
      "根据高一数学人教A版大纲的理解，“解不等式本质上是在玩交并补的游戏”。关于第一性原理在集合运算中的映射，下列说法正确的是？",
      "根據高一數學人教A版大綱的理解，「解不等式本質上是在玩交並補的遊戲」。關於第一性原理在集合運算中的映射，下列說法正確的是？",
      "Following the senior-high syllabus idea that “solving inequalities is a game of intersection, union and complement”, which mapping of first principles to set operations is correct?",
    ),
    options: o(
      ["补集运算是在已知集合内部寻找子集，代表在已有知识库中深入精研。", "解带有绝对值的不等式通常求交集，而联立不等式组求解集通常求并集。", "交集运算对应联立条件（“且”），用于寻找共同底线；并集运算对应分类拼接（“或”），用于拓宽边界。", "交集运算对应逻辑词“或”，用于合并所有可能性；并集运算对应逻辑词“且”，用于筛选严格条件。"],
      ["補集運算是在已知集合內部尋找子集，代表在已有知識庫中深入精研。", "解帶有絕對值的不等式通常求交集，而聯立不等式組求解集通常求並集。", "交集運算對應聯立條件（「且」），用於尋找共同底線；並集運算對應分類拼接（「或」），用於拓寬邊界。", "交集運算對應邏輯詞「或」，用於合併所有可能性；並集運算對應邏輯詞「且」，用於篩選嚴格條件。"],
      ["The complement searches for a subset inside a known set, like deepening existing knowledge.", "Absolute-value inequalities usually use intersection, while systems use union.", "Intersection matches combined conditions (“and”) to find a shared baseline; union matches case-splitting (“or”) to widen the range.", "Intersection matches “or” to merge possibilities; union matches “and” to filter strict conditions."],
    ),
    optionExplains: o(
      ["补集是在全集中“挖掉已知集合”，代表探索已知认知之外的无垠空间，而非在已有集合内部做文章。", "联立不等式组求共同解是找“交集”，而带有绝对值的不等式（如 |x| > 1 分解为 x > 1 或 x < -1）往往求“并集”。", "第一性原理指出：交集是在多重约束下找共同重叠（共同底线），并集是在多种可能中拼接资源（拓宽边界）。", "该选项颠倒了交集（既要……又要…… / 且）与并集（或者……或者…… / 或）对应的逻辑词。"],
      ["補集是在全集中「挖掉已知集合」，代表探索已知認知之外的無垠空間，而非在已有集合內部做文章。", "聯立不等式組求共同解是找「交集」，而帶有絕對值的不等式（如 |x| > 1 分解為 x > 1 或 x < -1）往往求「並集」。", "第一性原理指出：交集是在多重約束下找共同重疊（共同底線），並集是在多種可能中拼接資源（拓寬邊界）。", "該選項顛倒了交集（既要……又要…… / 且）與並集（或者……或者…… / 或）對應的邏輯詞。"],
      ["The complement removes the known set from U, exploring beyond it, not within it.", "Systems seek shared solutions via intersection, while absolute-value ones (|x| > 1 → x > 1 or x < -1) use union.", "First principles: intersection finds the shared overlap under constraints; union combines possibilities to widen.", "This swaps the logical words: intersection is “and”, union is “or”."],
    ),
    answer: 2,
    explain: t(
      "交集对应“且”（共同底线），并集对应“或”（分类拼接）。",
      "交集對應「且」（共同底線），並集對應「或」（分類拼接）。",
      "Intersection is “and” (shared baseline); union is “or” (case-splitting).",
    ),
  },
];
