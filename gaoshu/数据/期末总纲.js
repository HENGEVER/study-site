/*
类型: 总纲
标题: 高等数学 I(1) 期末总纲 —— 卷面骨架、题型总表（按频率）、四块主线、6 份真题逐题索引
科目: 高等数学
写入者: 高等数学科目项目
创建日期: 2026-12-17
状态: 完成
照线代 #final 的规则和结构做（xiandai/说明.md「期末总纲页」）。
统计来源：Drive 学习仓库/知识库/高等数学/江南期末真题/ 里 6 份 I(1) 卷的转写稿：2025级A（I、II 同卷）、2024级A（只有答案，填空选择缺题目）、2023级A、2022级A、2022级B、2021级补考（只取 1–9 题，10–12 是微分方程）。
「高数下-无穷级数题摘录」（2009、2010、2019 三份 I(2) 卷的级数题）放在最后一张卷里，标 extra，不计频率。
转写稿是克看图写的，没对原 PDF；题干这里只记要点，完整题目看原卷。
范围：同济上册 1–6 章（不考第 7 章微分方程）+ 下册第 12 章无穷级数。
资料只用武忠祥（辅导讲义强化 + 基础篇严选题），不给张宇页码。
讲义页码按转换稿「标记在页末」算 = 纸质书页码；复习总纲.md 里的讲义页码整体早一页，这里已统一 +1，并和缺口清单、不定积分梳理里逐条核过的页码对上（p58、p67、p89、p98、p105–115、p119、p125、p132、p141、p143、p146、p227）。
频率不手写：页面按 papers[].qs[].tp（考点 id）自动数卷数；tiers [4, 2] = 6 份里 ≥4 必拿、2–3 常考、1 偶考。
links 写题型卡键「节号/题型号」，章末写「cN-end/tM」；spine[].must[].k 写知识点键。
*/
(function () {
  const R = String.raw;
  KB.setFinal({
    updated: "2026-12-17",
    examDate: "2027-01-11",
    source: "江南期末真题 I(1) 6 份 + 下册级数摘录",
    tiers: [4, 2],
    spineName: "四块主线",
    intro: R`按 2021 后 6 份江南 I(1) 期末卷排：先看**卷面骨架**知道一份卷长什么样，再按**题型总表**从高频往低频练，刷卷时用**逐卷索引**一题跳一张卡。每个题型块下面写了**武忠祥**讲义和严选题去哪练（讲义页码 = 纸质书页码）。卡后面的状态就是你在那张卡上的标记。`,
    skelNote: R`以 2025 级为准：填空 5×4｜选择 5×4｜计算 8+8+7+7｜解答 2×8｜证明 8+6。**解答 15 固定是几何应用 + 最值，解答 16 固定是幂级数收敛域 + 和函数**，三年没变。`,
    papersNote: R`红框是先做的 5 份，顺序就是总纲里 1月4日–8日的整卷安排。2024 级填空选择只有答案，能认出考点的才挂了卡；2021 补考只收 1–9 题。完整题目看原卷（Drive 知识库/高等数学/江南期末真题/原卷）。`,

    /* 题型块：页面按块内考点的出现卷数并集自动排序、分档 */
    groups: [
      { id: "lim", name: R`求极限：$\frac00$、$\infty-\infty$、$1^\infty$`, how: R`每卷 1–3 题（填空或 7 分计算）：先化简（提非零因子、等价替换乘除因子），再洛必达或泰勒；$1^\infty$ 用 $e^{\lim v(u-1)}$`, wzx: R`讲义第 1 章题型二 求极限 p17–42，题型三 确定参数 p43；严选第 1 章 填 1–12、解 1–9` },
      { id: "varint", name: "变限积分：求极限、求导、证恒等式", how: R`每卷都有：分子是 $\int_0^{\varphi(x)}$ 先等价替换分母再洛必达；被积函数含 $x$ 先拆出或换元；证 $f(x)+f(\frac1x)$ 用倒代换`, wzx: R`讲义第 3 章 变上限积分 p126 起；倒代换先做 p141 例 4；$\int_0^1f(nx)dx$ 讲义没有同类题，直接做 2022B 四` },
      { id: "infcmp", name: "无穷小比较、泰勒定阶", how: R`4 分小题：$\sim ax^k$ 型用泰勒展开到第一个不为 0 的项；变限积分型先求导再比阶`, wzx: R`讲义第 1 章题型四 无穷小阶 p45；严选第 1 章 选 1、5–8` },
      { id: "discont", name: "间断点类型", how: R`4 分选择或 8 分解答：先找无定义点和分段点，每个点算左右极限；含 $e^{\frac1x}$ 一定分左右`, wzx: R`讲义第 1 章 连续 p50–56（间断点 p51）；严选第 1 章 选 12–18` },
      { id: "limexist", name: "极限是否存在、左右极限求参数", how: R`4 分选择：含 $e^{\frac1x}$、$\arctan\frac1x$、$|x|$ 的分左右；无穷小乘有界是无穷小`, wzx: R`讲义第 1 章题型一 概念性质 p14` },
      { id: "limn", name: "数列极限：n 项和、单调有界", how: R`偶考：能求和先求和（裂项），求不出就夹逼或凑定积分定义；递推数列用单调有界`, wzx: R`讲义第 1 章 n 项和 p35 附近（夹逼、定积分定义）；裂项讲义没有，做教材习题 1-5 第 1 题 (11)(12)（p43）` },
      { id: "derdef", name: "导数定义、分段点求导", how: R`每卷必考：分段点只能用定义求 $f'(0)$；「导函数在 0 处连续」再看 $\lim_{x\to0}f'(x)$；凑 $\frac{f(x_0+\square)-f(x_0)}{\square}$`, wzx: R`讲义第 2 章要点 p58，题型一 导数概念 p60（例 7 p67 = 导函数连续性）；严选第 2 章 选 1–4、6、7，填 1–7` },
      { id: "implicit", name: "隐函数、参数方程求导（含切线）", how: R`每卷 1–2 题：隐函数两边对 $x$ 求导，二阶导要把 $y'$ 代回；参数方程 $\frac{d^2y}{dx^2}=\frac{(dy/dx)'_t}{x'(t)}$`, wzx: R`讲义第 2 章 导数计算 p68，几何意义 p67；严选第 2 章 解 4、5` },
      { id: "dercalc", name: "一般求导、高阶导数", how: "7 分计算或小题：先化简再求导，链式法则逐层写", wzx: R`讲义第 2 章 导数计算 p68` },
      { id: "diff", name: R`微分：求 $dy$、$dy$ 与 $\Delta x$ 的阶`, how: R`4 分小题：$dy=f'(x_0)\Delta x$；$f'(x_0)\ne0$ 时 $dy$ 与 $\Delta x$ 同阶，$\Delta y-dy=o(\Delta x)$`, wzx: R`讲义 p58 只有定义、没有例题（缺口清单第 2 条）：读教材 p109–110 再做 2.5 题型 10` },
      { id: "mvt", name: "零点定理、罗尔、拉格朗日证明", how: R`6–10 分证明：存在性用零点定理，唯一性用单调；含 $\xi f'(\xi)+kf(\xi)=0$ 构造 $x^kf(x)$ 用罗尔；两个中值点先找分点再分段用两次拉格朗日`, wzx: R`讲义第 1 章 零点定理证明 p53；第 2 章 根的个数 p85，中值定理证明 p91 起，**双中值 p98 例 4 不要跳**（= 2022A 五）；严选第 3 章 解 7、8` },
      { id: "mono", name: "单调性：比较大小、证不等式", how: R`4 分选择：$f'>g'$ 就看 $F=f-g$ 单调递增；证不等式作差求导定号`, wzx: R`讲义第 2 章 单调极值最值 p79，函数不等式 p89 例 1、例 2` },
      { id: "opt", name: "最值应用题", how: "藏在几何大题里或单独 10 分：设变量 → 列目标函数 → 求驻点 → 唯一驻点即最值", wzx: R`讲义第 2 章 单调极值最值 p79；严选第 3 章 解 1（和 2023 解 15 同模型）` },
      { id: "ind", name: "不定积分：原函数概念与计算", how: R`每卷 1–2 题：概念小题「已知 $\int xf$ 或 $f'(\varphi)$ 求 $f$」；计算题凑微分、分部、换元；验证公式就对右边求导`, wzx: R`讲义第 3 章 p105–115（题型一 计算 p108，题型二 杂例 p113）；$\frac{\cos x}{\cos x+\sin x}$ 看 p125 例 8；严选第 4 章 选 1，填 1–8，解 2、3、6、7` },
      { id: "defint", name: "定积分计算", how: R`每卷 1–2 题：对称区间先拆奇函数；$f(x-1)$ 先换元再按分段拆；换元必换限，分部先代限`, wzx: R`讲义第 3 章 定积分计算 p121；严选第 5 章 选 2–5、8、9，填 1–6、8、9，解 1–12` },
      { id: "improper", name: "反常积分计算", how: R`4 分填空：求原函数再取极限；$\frac1{\sqrt x(1+x)}$ 型令 $t=\sqrt x$`, wzx: R`讲义第 3 章 反常积分计算 p141（判敛 p138–140 可跳）` },
      { id: "intcmp", name: "积分比较与估计", how: "只在 2022 年和 2021 补考出现：比较大小看被积函数在区间上的大小；估计题偏难，可跳", wzx: R`讲义 p132 题型四 例 1；严选第 5 章 选 4、5` },
      { id: "geo", name: "面积、旋转体 + 最值（解答 15）", how: R`每卷一道 8–10 分：画图定上下（左右）边界；绕 $x$ 轴 $\pi\int y^2dx$，绕 $y$ 轴柱壳 $2\pi\int x|f(x)|dx$；参数方程代 $x=x(t)$ 换限`, wzx: R`讲义第 3 章 几何应用 p142–146（柱壳公式 p143，星形线 p146 例 5）；严选第 6 章 选 1–4，填 1–7，解 1、3、4` },
      { id: "powsum", name: "幂级数收敛域 + 和函数（解答 16）", how: R`每卷一道 8–10 分：比值法求半径，**端点单独判**；系数含 $\frac1n$ 先求导再积分，含 $n$ 先积分再求导；$x=0$ 单独写`, wzx: R`讲义第 7 章 幂级数 收敛域 p235，求和 p240；严选第 10 章 选、填、解（跳填 14、解 11 傅里叶）` },
      { id: "powexp", name: "函数展开成幂级数", how: R`8 分（2022 两卷、老卷都有）：有理分式拆部分分式，凑 $\frac1{1-u}$；在 $x_0$ 展开令 $t=x-x_0$；写收敛域`, wzx: R`讲义第 7 章 展开 p237；严选第 10 章 解 2、解 4（$\arctan\frac{1+x}{1-x}$ = 2009 卷六）` },
      { id: "serjudge", name: "级数敛散性、级数性质（选择填空）", how: R`4 分小题：先看 $u_n\to0$；正项用比较（等价无穷小定阶）或比值；一般项是两部分之和就拆开判；抽象选择举反例`, wzx: R`讲义第 7 章 正项 p222，交错 p224，任意项 p225；严选第 10 章 选 1–12` },
      { id: "serproof", name: "级数证明（比较判别）", how: R`6–10 分证明：把通项放大到收敛的 $p$ 级数或已知收敛级数，常用 $\sqrt{ab}\le\frac{a+b}2$、积分估计`, wzx: R`讲义第 7 章 p227 例 4（= 2023 证 18 的放缩），证明题 p229` }
    ],

    /* 考点：一个考点对应几张题型卡；group 是它属于哪个题型块 */
    topics: [
      { id: "lim-00", group: "lim", name: R`$\frac00$ 型：等价替换、泰勒`, links: ["1.7/t3", "1.7/t4", "3.3/t3", "c1-end/t7"] },
      { id: "lim-im", group: "lim", name: R`$\infty-\infty$：通分、有理化，含参数先 $a$ 后 $b$`, links: ["3.2/t4", "c1-end/t10", "c1-end/t22"] },
      { id: "lim-1inf", group: "lim", name: R`$1^\infty$ 型（含反求参数）`, links: ["1.6/t4", "c1-end/t11", "1.7/t5"] },

      { id: "vi-lim", group: "varint", name: "变限积分求极限", links: ["5.2/t3", "5.2/t2"] },
      { id: "vi-der", group: "varint", name: "变限积分求导（被积函数含 x 先换元）", links: ["5.2/t1", "5.2/t2"] },
      { id: "vi-n", group: "varint", name: R`$\lim\int_0^1f(nx)dx$：换元成变限积分`, links: ["c5-end/t5", "5.2/t3"] },
      { id: "vi-prf", group: "varint", name: R`倒代换证 $f(x)+f(\frac1x)$ 恒等式`, links: ["c5-end/t9"] },

      { id: "inf-cmp", group: "infcmp", name: "比较两个无穷小、由等价反求参数", links: ["1.7/t6", "1.7/t2", "c1-end/t23"] },
      { id: "inf-taylor", group: "infcmp", name: R`泰勒定阶：$f\sim ax^k$ 求 $a$`, links: ["3.3/t6", "c1-end/t25", "c1-end/t21"] },

      { id: "dc", group: "discont", name: "求间断点并判断类型", links: ["1.8/t5", "c1-end/t27"] },
      { id: "dc-lim", group: "discont", name: "极限定义的函数：先求表达式再判间断", links: ["1.8/t4", "c1-end/t26"] },

      { id: "le-lr", group: "limexist", name: R`含 $e^{\frac1x}$、$\arctan\frac1x$：分左右极限`, links: ["1.3/t2", "c1-end/t28"] },
      { id: "le-bdd", group: "limexist", name: "有界乘无穷小", links: ["1.5/t6"] },

      { id: "ln-sum", group: "limn", name: "n 项和：夹逼或定积分定义", links: ["c1-end/t16", "1.6/t1", "5.1/t1"] },
      { id: "ln-tel", group: "limn", name: "先裂项求和再求极限", links: ["1.5/t3", "12.1/t1"] },
      { id: "ln-mono", group: "limn", name: "单调有界证数列收敛", links: ["1.6/t2", "c1-end/t18"] },

      { id: "dd-def", group: "derdef", name: "凑导数定义求极限、由极限式求导数", links: ["2.1/t5", "2.1/t4", "c2-end/t1"] },
      { id: "dd-piece", group: "derdef", name: "分段点用定义求导（含求参数）", links: ["2.1/t2", "2.2/t5"] },
      { id: "dd-cont", group: "derdef", name: "导函数在分段点的连续性", links: ["2.2/t6", "c2-end/t5"] },
      { id: "dd-abs", group: "derdef", name: "含绝对值：数不可导点", links: ["2.1/t3", "c2-end/t4"] },

      { id: "im-imp", group: "implicit", name: "隐函数求导（含二阶、切线）", links: ["2.4/t2", "2.4/t1", "2.4/t9"] },
      { id: "im-par", group: "implicit", name: "参数方程求导、切线（y 可由方程隐式给出）", links: ["2.4/t6", "2.4/t8", "2.4/t7"] },

      { id: "dc-calc", group: "dercalc", name: "初等函数求导", links: ["2.2/t1", "2.2/t2"] },
      { id: "dc-high", group: "dercalc", name: "某点的二阶导数", links: ["2.3/t1", "2.3/t9"] },

      { id: "df-calc", group: "diff", name: "求某点的微分 dy", links: ["2.5/t1"] },
      { id: "df-def", group: "diff", name: R`$dy$ 与 $\Delta x$、$\Delta y-dy$ 的阶`, links: ["2.5/t10", "c2-end/t15"] },

      { id: "mv-zero", group: "mvt", name: "零点定理 + 单调性证根唯一", links: ["1.10/t2", "3.4/t5", "c3-end/t12"] },
      { id: "mv-rolle", group: "mvt", name: "构造辅助函数用罗尔定理", links: ["3.1/t2", "c3-end/t1"] },
      { id: "mv-roots", group: "mvt", name: R`罗尔定理判断 $f'=0$ 的根`, links: ["3.1/t5"] },
      { id: "mv-two", group: "mvt", name: "两个中值点：先找分点，再分段用拉格朗日", links: ["3.1/t12", "c3-end/t3"] },

      { id: "mo-sel", group: "mono", name: R`$f'>g'$ 推函数不等式（选择）`, links: ["3.1/t6", "3.4/t1"] },
      { id: "mo-prf", group: "mono", name: "作差求导证函数不等式", links: ["3.4/t3", "c3-end/t5"] },

      { id: "op-app", group: "opt", name: "实际问题、几何问题的最值", links: ["3.5/t10", "3.5/t8"] },

      { id: "in-con", group: "ind", name: R`已知 $\int xf$、$f'(\varphi(x))$ 或原函数，求积分`, links: ["4.1/t2", "4.1/t4", "4.3/t5"] },
      { id: "in-calc", group: "ind", name: "凑微分、分部积分", links: ["4.2/t1", "4.3/t7", "4.3/t1"] },
      { id: "in-trig", group: "ind", name: R`$\frac{\cos x}{a\sin x+b\cos x}$：分子拆成分母 + 分母导数`, links: ["4.4/t10"] },
      { id: "in-ver", group: "ind", name: "用原函数定义验证积分公式", links: ["4.1/t1"] },

      { id: "de-calc", group: "defint", name: "凑微分 + 分部、拆项", links: ["5.3/t1", "5.3/t11", "5.3/t2"] },
      { id: "de-sym", group: "defint", name: "对称区间：拆出奇函数", links: ["5.3/t5"] },
      { id: "de-piece", group: "defint", name: R`分段函数 $f(x-1)$：先换元再拆区间`, links: ["5.3/t6", "5.2/t7"] },

      { id: "im-calc", group: "improper", name: "无穷限积分（换元）", links: ["5.4/t1", "5.4/t6"] },

      { id: "ic-cmp", group: "intcmp", name: "比较定积分的大小", links: ["5.1/t3"] },
      { id: "ic-est", group: "intcmp", name: "积分估计不等式", links: ["5.1/t4"] },

      { id: "ge-opt", group: "geo", name: "面积或体积 + 最值", links: ["6.2/t6"] },
      { id: "ge-area", group: "geo", name: "直角坐标、参数方程面积", links: ["6.2/t1", "6.2/t2"] },
      { id: "ge-vol", group: "geo", name: R`旋转体：绕 $x$ 轴、绕 $y$ 轴柱壳`, links: ["6.2/t4", "6.2/t5"] },

      { id: "ps-sum", group: "powsum", name: "收敛域 + 和函数（逐项求导或积分）", links: ["12.3/t1", "12.3/t6", "12.3/t7", "12.3/t8"] },
      { id: "ps-num", group: "powsum", name: "数项级数求和：构造幂级数再代值", links: ["12.3/t9"] },
      { id: "ps-abel", group: "powsum", name: "阿贝尔定理定收敛区间", links: ["12.3/t5"] },

      { id: "pe-frac", group: "powexp", name: R`有理分式在 $x_0$ 处展开`, links: ["12.4/t1", "12.4/t2"] },
      { id: "pe-int", group: "powexp", name: "arctan、ln 型：先求导再积分", links: ["12.4/t4"] },

      { id: "sj-judge", group: "serjudge", name: "具体级数判敛（含拆项、绝对与条件收敛）", links: ["12.2/t10", "12.2/t7", "12.2/t2"] },
      { id: "sj-par", group: "serjudge", name: "含参数的正项级数", links: ["12.2/t5", "12.2/t8"] },
      { id: "sj-prop", group: "serjudge", name: "抽象级数的性质（选择题）", links: ["12.2/t11", "12.1/t4"] },

      { id: "sp-cmp", group: "serproof", name: "比较审敛法证收敛（放缩、积分估计）", links: ["12.2/t12", "12.2/t1"] }
    ],

    /* 卷面骨架：chips 指向题型块 */
    skeleton: [
      { part: "填空 + 选择 10 题", score: "每题 4 分，共 40 分", groups: ["lim", "infcmp", "derdef", "implicit", "ind", "defint", "discont", "mono", "serjudge", "limexist", "diff", "improper", "mvt"] },
      { part: "计算 4 题（11–14）", score: "2025 级 8+8+7+7 = 30 分；11 极限，12 求导，13、14 积分", groups: ["varint", "lim", "derdef", "implicit", "dercalc", "ind", "defint"] },
      { part: "解答 2 题（15、16）", score: "每题 8–10 分，位置固定", groups: ["geo", "powsum", "powexp", "opt"] },
      { part: "证明 2 题（17、18）", score: "共 12–14 分；2022 级三道共 26 分", groups: ["mvt", "serproof", "varint", "ind"] }
    ],

    skip: [
      "定义域、反函数、值域、初等函数的连续区间（0/6）",
      "曲率、渐近线、拐点、函数作图五步（0/6；2024 级填空选择缺题目，不能完全排除）",
      "相关变化率、微分近似计算、误差估计、方程近似解（0/6）",
      R`$\varepsilon$–$N$、$\varepsilon$–$\delta$ 定义证明（0/6）`,
      R`$n$ 阶导数公式、莱布尼茨公式（0/6，严选可跳）`,
      "反常积分敛散性判别、物理应用（做功、水压力、引力）（0/6）",
      "傅里叶级数、一致收敛（12.5–12.8 不做）",
      "第 7 章微分方程今年不考（2021 补考 10–12 题跳过）"
    ],

    /* 四块主线：k 是知识点键 */
    spine: [
      { ch: 1, title: "函数 · 极限 · 连续（第一章）", line: R`极限的计算方法（等价、泰勒、洛必达）→ 用极限判连续、分间断点 → 闭区间上零点定理`, must: [
        { k: "1.7/p4", t: R`$x\to0$：$\sin x,\tan x,\arcsin x,\arctan x,\ln(1+x),e^x-1\sim x$；$1-\cos x\sim\frac12x^2$；$(1+x)^a-1\sim ax$` },
        { k: "c1-end/p10", t: R`泰勒到 $x^3$：$e^x,\sin x,\cos x,\ln(1+x),\arctan x$` },
        { k: "1.6/p11", t: R`$1^\infty$：$\lim u^v=e^{\lim v(u-1)}$` },
        { k: "1.7/p7", t: R`等价替换只能用在乘除因子上，加减里先变成乘积` },
        { k: "1.5/p2", t: R`有界函数乘无穷小 = 无穷小` },
        { k: "1.3/p5", t: R`极限存在 $\Leftrightarrow$ 左右极限存在且相等` },
        { k: "1.8/p9", t: R`第一类（可去、跳跃）左右极限都存在；其余是第二类（无穷、振荡）` },
        { k: "1.10/p5", t: R`零点定理：$[a,b]$ 上连续、$f(a)f(b)<0$ ⇒ $(a,b)$ 内有零点` }
      ] },
      { ch: 2, title: "一元微分（第二、三章）", line: R`导数定义 → 求导（隐函数、参数方程）→ 中值定理 → 单调、极值、最值`, must: [
        { k: "2.1/p1", t: R`$f'(x_0)=\lim_{h\to0}\frac{f(x_0+h)-f(x_0)}{h}$，分段点只能用定义` },
        { k: "c2-end/p1", t: R`可导 ⇒ 连续；可导 $\Leftrightarrow$ 可微；可导 ⇏ 导函数连续` },
        { k: "2.4/p8", t: R`参数方程：$\frac{dy}{dx}=\frac{y'(t)}{x'(t)}$，$\frac{d^2y}{dx^2}=\frac{(dy/dx)'_t}{x'(t)}$` },
        { k: "2.5/p4", t: R`$dy=f'(x_0)\Delta x$；$\Delta y-dy=o(\Delta x)$` },
        { k: "3.1/p2", t: R`罗尔：闭区间连续、开区间可导、$f(a)=f(b)$ ⇒ $f'(\xi)=0$` },
        { k: "3.1/p4", t: R`拉格朗日：$f(b)-f(a)=f'(\xi)(b-a)$` },
        { k: "3.5/p6", t: R`$f'(x_0)=0$、$f''(x_0)>0$ ⇒ 极小值；$<0$ ⇒ 极大值` },
        { k: "3.5/p11", t: R`区间内唯一的极值点就是最值点（应用题的依据）` }
      ] },
      { ch: 4, title: "一元积分（第四、五、六章）", line: R`不定积分（凑微分、换元、分部）→ 变限积分与牛顿-莱布尼茨 → 定积分算面积体积`, must: [
        { k: "4.1/p3", t: R`连续必有原函数；有第一类间断点必没有原函数` },
        { k: "4.3/p1", t: R`$\int u\,dv=uv-\int v\,du$` },
        { k: "5.2/p3", t: R`$\frac{d}{dx}\int_{a}^{\varphi(x)}f(t)dt=f(\varphi(x))\varphi'(x)$` },
        { k: "5.3/p2", t: R`定积分换元必换限；只凑微分不写新变量就不换限` },
        { k: "5.3/p4", t: R`对称区间：奇函数积分为 0，偶函数 $=2\int_0^a$` },
        { k: "5.3/p9", t: R`华里士：$\int_0^{\pi/2}\sin^nx\,dx=\int_0^{\pi/2}\cos^nx\,dx$` },
        { k: "5.4/p4", t: R`$\int_1^{+\infty}\frac{dx}{x^p}$：$p>1$ 收敛；$\int_0^1\frac{dx}{x^q}$：$q<1$ 收敛` },
        { k: "6.2/p5", t: R`绕 $y$ 轴：$V=2\pi\int_a^bx|f(x)|dx$（柱壳）；绕 $x$ 轴：$V=\pi\int_a^bf^2(x)dx$` }
      ] },
      { ch: 12, title: "无穷级数（下册第十二章）", line: R`判敛（必要条件 → 正项比较、比值 → 交错莱布尼茨 → 绝对收敛）→ 幂级数收敛域 → 和函数与展开`, must: [
        { k: "12.1/p7", t: R`收敛 ⇒ $u_n\to0$；反过来不成立（$\sum\frac1n$）` },
        { k: "12.2/p3", t: R`$\sum\frac1{n^p}$：$p>1$ 收敛；$\sum q^n$：$|q|<1$ 收敛` },
        { k: "12.2/p2", t: R`比较判别只用于正项级数；极限形式：$u_n\sim v_n$ 同敛散` },
        { k: "12.2/p8", t: R`莱布尼茨：$u_n$ 单调减且 $\to0$ ⇒ $\sum(-1)^nu_n$ 收敛` },
        { k: "12.2/p9", t: R`绝对收敛 ⇒ 收敛` },
        { k: "12.3/p5", t: R`$R=\lim\left|\frac{a_n}{a_{n+1}}\right|$，端点 $x=\pm R$ 单独判` },
        { k: "12.3/p8", t: R`幂级数逐项求导、逐项积分，半径不变（端点可能变）` },
        { k: "12.4/p4", t: R`$\frac1{1-x},e^x,\sin x,\cos x,\ln(1+x)$ 的展开式和收敛域` }
      ] }
    ],

    /* 刷卷顺序 */
    plan: [
      R`1月4日–8日按顺序做 5 份：**23A → 22A → 24A（计算以后 8 题）+ 22B → 回炉 → 25A**，最后一份严格 120 分钟当模拟。`,
      R`每份做完对答案，错的题在逐卷索引里点卡，重做那张卡的例题和练习，再把这道题拍给高数项目批改，进错题区。`,
      R`**江南会出旧题**：2025 填 5 = 2024 计 13；2025 选 8 ≈ 2022A 选二(1)；2025 解 16 ≈ 2019-20 I(2) 12(1)；2025 证 17 = 2019-20 I(2) 12(2)。往年原题要做到熟。`,
      R`严选题里和往年卷同模型的：第 3 章解 1（= 2023 解 15），第 3 章解 7、8（= 2024 证 17），第 10 章解 4（= 2009 卷六）。`,
      R`待核对：2025 选 10 答案给 D，克举了反例；2022A 选二(1) 间断点类型和转写可能对不上；2024 证 17 辅助函数指数和题里系数对不上（方法不变）。`
    ],

    /* 逐题索引。tp 是考点 id（可多个）；先做的 5 份带 order；extra 不计频率 */
    papers: [
      { id: "23A", name: "2023 级 A 卷", order: 1, struct: "填空 5×4｜选择 5×4｜计算 4×7｜解答 2×10｜证明 2×6", qs: [
        { no: "1", sc: 4, q: R`$\lim\left(\frac{n+2a}{n-a}\right)^n=8$，求 $a$`, tp: ["lim-1inf"] },
        { no: "2", sc: 4, q: R`$\lim_{h\to0}\frac{f(x_0+2h)-f(x_0-3h)}{h}$`, tp: ["dd-def"] },
        { no: "3", sc: 4, q: R`$\int xf(x)dx=\arcsin x+C$，求 $\int\frac{dx}{f(x)}$`, tp: ["in-con"] },
        { no: "4", sc: 4, q: R`$\int_1^{+\infty}\frac{dx}{\sqrt x(1+x)}$`, tp: ["im-calc"] },
        { no: "5", sc: 4, q: R`$x=2t-t^2,y=3t-t^3$ 在 $t=2$ 处的切线`, tp: ["im-par"] },
        { no: "6", sc: 4, q: R`选择：$\alpha\sim\beta$，$\sin\alpha-\sin\beta$ 是 $\beta$ 的几阶无穷小`, tp: ["inf-cmp"] },
        { no: "7", sc: 4, q: R`选择：$f=(x-1)(x-2)(x-3)(x-4)$，$f'=0$ 的根`, tp: ["mv-roots"] },
        { no: "8", sc: 4, q: R`选择：$f'>g'$，$a<x<b$ 时必有`, tp: ["mo-sel"] },
        { no: "9", sc: 4, q: R`选择：$f(x)=\lim_{n\to\infty}\frac{1+x}{1+x^{2n}}$ 的间断点`, tp: ["dc-lim"] },
        { no: "10", sc: 4, q: R`选择：$\sum\frac{1+(-1)^nn}{n^2}$ 条件收敛（拆两部分）`, tp: ["sj-judge"] },
        { no: "11", sc: 7, q: R`$\lim_{x\to0}\frac{\int_0^{x^2}\ln(1+t)dt}{x^4}$`, tp: ["vi-lim"] },
        { no: "12", sc: 7, q: R`$x-y+\frac12\cos y=1$，求 $y''$`, tp: ["im-imp"] },
        { no: "13", sc: 7, q: R`$y=2x\arcsin x-\frac{x^2}{\sqrt{1-x^2}}$，求 $y'$`, tp: ["dc-calc"] },
        { no: "14", sc: 7, q: R`分段函数 $f$，求 $\int_0^2f(x-1)dx$`, tp: ["de-piece"] },
        { no: "15", sc: 10, q: R`$y=1-x^2$ 的切线与坐标轴围成面积最小`, tp: ["ge-opt", "im-imp"] },
        { no: "16", sc: 10, q: R`$\sum\frac{(x-1)^n}{n2^n}$ 的收敛域与和函数`, tp: ["ps-sum"] },
        { no: "17", sc: 6, q: R`$F(x)=2x-1-\int_0^xf(t)dt$ 在 $(0,1)$ 内只有一个零点`, tp: ["mv-zero"] },
        { no: "18", sc: 6, q: R`$\sum a_n$ 收敛，证 $\sum\frac{\sqrt{a_n}}{n}$ 收敛`, tp: ["sp-cmp"] }
      ] },
      { id: "22A", name: "2022 级 A 卷", order: 2, struct: "填空 4×4｜选择 4×4｜解答 4×8｜10｜证明 10+10+6", qs: [
        { no: "一(1)", sc: 4, q: R`$\lim_{x\to0}\frac{\ln(e^x-x)}{1-\cos x}$`, tp: ["lim-00"] },
        { no: "一(2)", sc: 4, q: R`$\int_0^{\tan x}(e^{t^2}-1)dt$ 与 $\ln(1-ax^3)$ 等价，求 $a$`, tp: ["inf-cmp"] },
        { no: "一(3)", sc: 4, q: R`$\int_{-1}^1\frac{x}{x-\sqrt{x^2+1}}dx$（有理化 + 奇偶）`, tp: ["de-sym"] },
        { no: "一(4)", sc: 4, q: R`$\sum n(1-\cos\frac1n)^\alpha$ 收敛，求 $\alpha$`, tp: ["sj-par"] },
        { no: "二(1)", sc: 4, q: R`选择：$\frac1{1-e^{\frac{x}{x-1}}}$ 的间断点类型（转写待核）`, tp: ["dc"] },
        { no: "二(2)", sc: 4, q: R`选择：$(x-2)|x^3-4x|$ 不可导点个数`, tp: ["dd-abs"] },
        { no: "二(3)", sc: 4, q: R`选择：$\int_0^{\pi/4}\ln\sin x$、$\ln\cos x$、$\ln\cot x$ 比大小`, tp: ["ic-cmp"] },
        { no: "二(4)", sc: 4, q: "选择：哪个级数发散", tp: ["sj-judge"] },
        { no: "三(1)", sc: 8, q: R`$\lim\frac{\int_0^x(x-t)\ln(3+t^2)dt}{x\sin x}$`, tp: ["vi-lim"] },
        { no: "三(2)", sc: 8, q: R`$y=x^2-1$ 与 $y=7-x^2$ 围成的面积`, tp: ["ge-area"] },
        { no: "三(3)", sc: 8, q: R`$\int x^2\ln(1-x)dx$`, tp: ["in-calc"] },
        { no: "三(4)", sc: 8, q: R`$\frac{3x}{x^2+x-2}$ 展开成 $x-2$ 的幂级数`, tp: ["pe-frac"] },
        { no: "四", sc: 10, q: "抛物线上法线弦 PQ 最短", tp: ["op-app"] },
        { no: "五", sc: 10, q: R`$f(a)=b,f(b)=a$：证 $f(c)=c$；证 $f'(\xi)f'(\eta)=1$`, tp: ["mv-two"] },
        { no: "六", sc: 10, q: R`斐波那契型数列，证 $\sum\frac1{a_n}$ 收敛并估值`, tp: ["sp-cmp"] },
        { no: "七", sc: 6, q: R`$f(x)=\int_x^{x+1}\sin t^2dt$，证 $|f(x)|<\frac1x$`, tp: ["ic-est"] }
      ] },
      { id: "24A", name: "2024 级 A 卷（只有答案）", order: 3, struct: "填空 5×4｜选择 5×4｜计算 4×7｜解答 2×10｜证明 2×6", qs: [
        { no: "1–2", sc: 4, q: R`填空：题目缺（答案 $\frac12$、6）`, tp: [] },
        { no: "3", sc: 4, q: R`填空：某点的微分（答案 $8(\ln2+1)dx$）`, tp: ["df-calc"] },
        { no: "4", sc: 4, q: R`填空：不定积分（答案 $-2e^{-x/2}+C$）`, tp: ["in-calc"] },
        { no: "5", sc: 4, q: R`填空：题目缺（答案 $\frac\pi2$）`, tp: [] },
        { no: "6–10", sc: 4, q: "选择：题目缺（B D C B A）", tp: [] },
        { no: "11", sc: 7, q: R`$\lim_{x\to0}\left(\frac1{x\tan x}-\frac1{x^2}\right)$`, tp: ["lim-im"] },
        { no: "12", sc: 7, q: R`分段 $f$，$y=f[f(x)]$，求 $\frac{dy}{dx}\big|_{x=\pi}$（先用定义求 $f'(0)$）`, tp: ["dd-piece"] },
        { no: "13", sc: 7, q: R`$x=t(t-1)$，$te^y+y+1=0$，求 $\frac{dy}{dx}\big|_{t=0}$`, tp: ["im-par"] },
        { no: "14", sc: 7, q: R`$\int_1^{e^2}\left(\frac1{x\sqrt{1+\ln x}}+\frac{\ln x}{\sqrt x}\right)dx$`, tp: ["de-calc"] },
        { no: "15", sc: 10, q: R`绕 $y$ 轴旋转体积 $V(a)$ 最大，再求面积`, tp: ["ge-opt", "ge-vol"] },
        { no: "16", sc: 10, q: R`$\sum\frac{x^{n-1}}{n3^n}$ 的收敛域与和函数（$x=0$ 单独写）`, tp: ["ps-sum"] },
        { no: "17", sc: 6, q: R`$f(0)<0<f(1)$，证 $\xi f'(\xi)+3f(\xi)=0$`, tp: ["mv-rolle", "mv-zero"] },
        { no: "18", sc: 6, q: R`$f(x)=\int_1^x\frac{\ln t}{t+1}dt$，证 $f(x)+f(\frac1x)=\frac12\ln^2x$`, tp: ["vi-prf"] }
      ] },
      { id: "22B", name: "2022 级 B 卷", order: 4, struct: "填空 4×4｜选择 4×4｜解答 4×8｜10｜证明 10｜10｜证明 6", qs: [
        { no: "一(1)", sc: 4, q: R`$\lim\left(\frac1{1\cdot2}+\cdots+\frac1{n(n+1)}\right)^n$`, tp: ["ln-tel", "lim-1inf"] },
        { no: "一(2)", sc: 4, q: R`$\sin(xy)+\ln(y-x)=x$ 在 $(0,1)$ 处的切线`, tp: ["im-imp"] },
        { no: "一(3)", sc: 4, q: R`$\int_0^2(x-1)^5(x+1)dx$（换元 + 奇偶）`, tp: ["de-sym"] },
        { no: "一(4)", sc: 4, q: R`$\sum\frac{n}{2^n}$ 的和`, tp: ["ps-num"] },
        { no: "二(1)", sc: 4, q: R`选择：$\lim(\sqrt{x^2-x+2}+ax-b)=0$ 求 $a,b$`, tp: ["lim-im"] },
        { no: "二(2)", sc: 4, q: "选择：参数方程切线与 x 轴交点", tp: ["im-par"] },
        { no: "二(3)", sc: 4, q: R`选择：原函数 $\cos2x$，求 $\int xf'(x)dx$`, tp: ["in-con"] },
        { no: "二(4)", sc: 4, q: R`选择：$\sum a_n$ 收敛则必收敛的是`, tp: ["sj-prop"] },
        { no: "三(1)", sc: 8, q: R`$\lim\frac{(\sin x-\sin\sin x)\sin x}{1-\cos x^2}$`, tp: ["lim-00"] },
        { no: "三(2)", sc: 8, q: R`$\frac{(x-2)e^{\frac1{x-2}}}{\sin(x-2)}$ 的间断点`, tp: ["dc"] },
        { no: "三(3)", sc: 8, q: R`$\lim(\sin\frac1{n+1}+\cdots+\sin\frac1{2n})$`, tp: ["ln-sum"] },
        { no: "三(4)", sc: 8, q: R`$\frac{x}{2-x-x^2}$ 展开成 $x+1$ 的幂级数`, tp: ["pe-frac"] },
        { no: "四", sc: 10, q: R`$f(+\infty)=2022$，求 $\lim\int_0^1f(nx)dx$`, tp: ["vi-n"] },
        { no: "五", sc: 10, q: R`$e^x-x-\frac1x=0$ 在 $(0,+\infty)$ 有唯一根`, tp: ["mv-zero"] },
        { no: "六", sc: 10, q: R`$y=e^x$ 围成两块绕 $x$ 轴体积，证唯一 $\xi$ 使 $V_1=2V_2$`, tp: ["ge-vol", "mv-zero"] },
        { no: "七", sc: 6, q: R`$f(x)=1+\int_1^x\frac{dt}{t^2+f^2(t)}$，证 $\{f(n)\}$ 收敛`, tp: ["ln-mono"] }
      ] },
      { id: "25A", name: "2025 级 A 卷（I、II 同卷，当模拟）", order: 5, struct: "填空 5×4｜选择 5×4｜计算 8+8+7+7｜解答 2×8｜证明 8+6", qs: [
        { no: "1", sc: 4, q: R`$1+x-e^x+\frac12x\sin x\sim ax^3$，求 $a$`, tp: ["inf-taylor"] },
        { no: "2", sc: 4, q: R`分段 $\ln(1+ax)$ / $e^{2x}+b$，$f'(0)$ 存在求 $a,b$`, tp: ["dd-piece"] },
        { no: "3", sc: 4, q: R`$f'(\sin x)=x$，求 $f(x)$`, tp: ["in-con"] },
        { no: "4", sc: 4, q: R`$\int_{-1}^1\left(\frac1{\sqrt[3]{5-4x}}+xe^{x^2}\right)dx$`, tp: ["de-sym"] },
        { no: "5", sc: 4, q: R`同 24A 第 13 题（参数 + 隐函数）`, tp: ["im-par"] },
        { no: "6", sc: 4, q: R`选择：哪个极限存在（$x\arctan\frac1x$）`, tp: ["le-bdd", "le-lr"] },
        { no: "7", sc: 4, q: R`选择：$f'(x_0)=1$，$dy$ 与 $\Delta x$ 的关系`, tp: ["df-def"] },
        { no: "8", sc: 4, q: R`选择：$\frac1{e^{\frac{x}{x-1}}-1}$ 的间断点`, tp: ["dc"] },
        { no: "9", sc: 4, q: R`选择：$f'>g'$，在 $[a,b]$ 上有`, tp: ["mo-sel"] },
        { no: "10", sc: 4, q: R`选择：$\sum u_n$ 收敛则必收敛的是（答案待核）`, tp: ["sj-prop"] },
        { no: "11", sc: 8, q: R`$\lim\frac{\int_0^{\sin^2x}\ln(1+t)dt}{(\sqrt[3]{1+x^3}-1)\sin x}$`, tp: ["vi-lim"] },
        { no: "12", sc: 8, q: R`$x^2\cos\frac1x$：求 $f'$，讨论 $f'$ 在 0 处连续性`, tp: ["dd-cont", "dd-piece"] },
        { no: "13", sc: 7, q: R`$\int\frac{\cos x}{\cos x+\sin x}dx$`, tp: ["in-trig"] },
        { no: "14", sc: 7, q: R`$\int_0^{1/2}\frac{x-1}{\sqrt{1-x^2}}dx$（拆项）`, tp: ["de-calc"] },
        { no: "15", sc: 8, q: R`摆线一拱的面积，绕 $y$ 轴体积（柱壳 + 华里士）`, tp: ["ge-area", "ge-vol"] },
        { no: "16", sc: 8, q: R`$\sum(2n+1)x^n$ 的收敛域与和函数`, tp: ["ps-sum"] },
        { no: "17", sc: 8, q: R`证 $\sum\int_0^{1/n}\frac{\sin\pi x}{1+x^5}dx$ 收敛`, tp: ["sp-cmp"] },
        { no: "18", sc: 6, q: R`验证 $\int\frac{dx}{a^2+x^2}=\frac1a\arctan\frac xa+C$`, tp: ["in-ver"] }
      ] },
      { id: "21补", name: "2021 级补考卷（只收 1–9 题）", struct: "12 道大题，10–12 是微分方程，今年不考", qs: [
        { no: "1", sc: 8, q: R`$\frac{\ln|1+x|}{(e^x-1)(x-2)}$ 的间断点`, tp: ["dc"] },
        { no: "2", sc: 8, q: R`$a\arctan\frac1x+(1+2x)^{\frac1{|x|}}$ 极限存在，求 $a$`, tp: ["le-lr"] },
        { no: "3", sc: 8, q: R`$\lim\left(\frac{2+e^x}3\right)^{\cot x}$`, tp: ["lim-1inf"] },
        { no: "4", sc: 8, q: R`$\lim_{x\to1}\frac{f(x)}{\ln x}=1$，求 $f'(1)$`, tp: ["dd-def"] },
        { no: "5", sc: 8, q: R`$e^{\sin x}-e^{-\sin x}$，求 $f''(2\pi)$`, tp: ["dc-high"] },
        { no: "6", sc: 8, q: R`$y=\sqrt x\sin\pi x$ 绕 $x$ 轴的体积`, tp: ["ge-vol"] },
        { no: "7", sc: 8, q: R`$x^2+xy+y^3=1$，求 $y''(0)$`, tp: ["im-imp"] },
        { no: "8", sc: 8, q: R`证 $\frac x2<\ln(1+x)<x$；比较三个积分`, tp: ["mo-prf", "ic-cmp"] },
        { no: "9", sc: 8, q: R`$g(x)=\int_0^{1/2}f(xt)dt$：求 $g'$，证 $g'$ 在 0 连续`, tp: ["vi-der", "dd-cont"] }
      ] },
      { id: "级数摘录", extra: true, name: "高数下 I(2) 卷的级数题（2009、2010、2019，不计频率）", struct: "级数一章学完马上做", qs: [
        { no: "09 填5", sc: 4, q: R`$\sum\frac{(x-1)^n}{n3^n}$ 的收敛域`, tp: ["ps-sum"] },
        { no: "09 选5", sc: 4, q: R`$\sum\left[\frac{\sin n\alpha}{n^2}-\frac1{\sqrt n}\right]$ 敛散性`, tp: ["sj-judge"] },
        { no: "09 六", sc: 10, q: R`$\arctan\frac{1-x}{1+x}$ 展开，求 $\sum\frac{(-1)^n}{2n+1}$`, tp: ["pe-int", "ps-num"] },
        { no: "09 七", sc: 6, q: R`$\sum(-1)^{n+1}\frac{\sqrt{n+1}-\sqrt n}{n^p}$ 绝对、条件收敛`, tp: ["sj-par"] },
        { no: "10 填4", sc: 4, q: R`$\frac1{1+x}$ 展开成 $x-1$ 的幂级数`, tp: ["pe-frac"] },
        { no: "10 选4", sc: 4, q: R`$\sum(-1)^n\frac1n\ln(1+\frac kn)$ 绝对收敛`, tp: ["sj-judge"] },
        { no: "10 三4", sc: 6, q: R`$\sum n\sin\frac\pi{2^n}$ 的收敛性`, tp: ["sj-judge"] },
        { no: "10 六", sc: 8, q: R`$\sum\frac{x^{2n+1}}{2n+1}$ 的收敛域与和函数`, tp: ["ps-sum"] },
        { no: "10 七", sc: 6, q: R`$\sum u_n,\sum v_n$ 收敛正项，证 $\sum(u_n+v_n)^2$ 收敛`, tp: ["sp-cmp"] },
        { no: "19 5", sc: 6, q: R`$\sum a_n(x-2)^n$ 在 $x=-1$ 条件收敛，求收敛区间`, tp: ["ps-abel"] },
        { no: "19 12(1)", sc: 7, q: R`$\sum(2n+1)x^n$ 的和函数（= 2025 解 16）`, tp: ["ps-sum"] },
        { no: "19 12(2)", sc: 5, q: R`证 $\sum\int_0^{1/n}\frac{\sin\pi x}{1+x^5}dx$ 收敛（= 2025 证 17）`, tp: ["sp-cmp"] }
      ] }
    ]
  });
})();
