/*
类型: 题型
标题: 高等数学 第12章 第2节 常数项级数的审敛法 —— 知识点和题型梳理
科目: 高等数学
写入者: 高等数学科目项目
创建日期: 2026-12-17
更新日期: 2026-12-17
状态: 完成

下册 = 同济第八版下册（转换稿页码标记在每页开头，标记后面的内容属于该页）。
12.2 在下册 p248–261：正项级数 p248，定理1、定理2 比较审敛法及推论、例1 p 级数 p249–250，例2、定理3 极限形式 p250–251，例3、定理4 比值法 p251–252，
例4 p252，例5、*定理5 根值法、例6、定理6 极限审敛法 p253–254，例7、例8、定理7 莱布尼茨 p254–255，绝对收敛与条件收敛 p255–257（定理8 p256，例9、例10 p257），
*绝对收敛级数的性质 p257–260，习题12-2 p260–261；答案 p339。
武忠祥讲义 = 武忠祥高等数学辅导讲义（强化）第7章第一节（转换稿页码标记在每页末尾，标记前面的内容属于该页）：
审敛准则 p220–221（积分判别法 p221），题型一 正项 例1–例4 p222–224，题型二 交错 p224–225，题型三 任意项 例1–例8 p225–229，题型四 证明 p229–231。
武忠祥严选题 = 武忠祥基础篇高等数学基础严选题 第10章（选择1–10 p83–86，填空1 p87，答案 p93）。
江南期末 = Drive「高数下-无穷级数题摘录」里的往年下册卷（级数部分）；复习总纲里的 2023、2025 级 I(1) 卷题号只作为"考过"的依据。
恆期末只用武忠祥，张宇的书不列页码。积分判别法（下册没有，武忠祥 p221）放到章末。*绝对收敛级数的性质（重排、柯西乘积）不考，只在知识点里提一句。
计算都用 mpmath、sympy 验算过（/home/user/verify/c12.py、c12b.py）。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "12.2",
    chapter: 12,
    title: "常数项级数的审敛法",
    pages: "下册 p248–261",
    sources: [
      "教材（同济第八版下册）第十二章第二节 p248–261，习题12-2 答案 p339，总习题十二 p313–314（答案 p342–343）",
      "武忠祥讲义 第7章第一节 审敛准则 p220–221，题型一–题型四 p222–231",
      "武忠祥严选题 第10章 选择1–10（p83–86），填空1（p87），答案 p93",
      "江南期末 2009–2010–2、2010–2011–2 下册卷 级数题"
    ],
    updated: "2026-12-17",

    framework: {
      main: R`判敛按级数的"类型"走三条路：==正项级数==看部分和有没有界，实际操作是==拿 $p$ 级数、等比级数作标尺==去比较（不等式、极限形式、比值、根值）；==交错级数==用==莱布尼茨定理==（单调减 + 趋于 0）；==任意项级数==先看==$\sum|u_n|$ 收不收敛==——收敛就是绝对收敛，不收敛再看原级数是不是条件收敛。动手之前永远先看一眼 ==$u_n\to0$==。`,
      nodes: [
        { id: "POS", go: "p1", col: 0, row: 0, kind: "map", label: "正项级数", sub: "收敛 ⇔ 部分和有界" },
        { id: "CMP", go: "p2", col: 0, row: 1, kind: "func", label: "比较审敛法", sub: "不等式 / 极限形式" },
        { id: "P", go: "p3", col: 0, row: 2, kind: "prop", label: "p 级数", sub: R`$p>1$ 收敛` },
        { id: "RAT", go: "p5", col: 1, row: 1, kind: "func", label: "比值法、根值法", sub: R`$\rho<1$ 收敛，$\rho=1$ 失效` },
        { id: "ALT", go: "p8", col: 2, row: 0, kind: "map", label: "交错级数", sub: "莱布尼茨：单调减、趋于 0" },
        { id: "ABS", go: "p9", col: 1, row: 0, kind: "map", label: "绝对收敛", sub: R`$\sum|u_n|$ 收敛 ⇒ 收敛` },
        { id: "COND", go: "p9", col: 2, row: 1, kind: "prop", label: "条件收敛", sub: R`收敛但 $\sum|u_n|$ 发散` },
        { id: "DIV", go: "p10", col: 1, row: 2, kind: "build", label: "比值判出发散", sub: R`$\rho>1$ ⇒ $u_n\not\to0$` }
      ],
      edges: [
        { from: "POS", to: "CMP", label: "部分和有界" },
        { from: "CMP", to: "P", label: "标尺" },
        { from: "CMP", to: "RAT", label: "和等比比较" },
        { from: "ABS", to: "POS", label: "取绝对值" },
        { from: "ABS", to: "ALT", label: "不绝对收敛时" },
        { from: "ALT", to: "COND", label: "收敛" },
        { from: "RAT", to: "DIV", label: "ρ>1" }
      ],
      keys: [
        { q: R`正项级数有哪些审敛法？各适合什么样的一般项？`, a: R`==比较法==（放缩成 $\frac1{n^p}$、$q^n$）；==极限形式==（$u_n$ 是无穷小，找等价的 $\frac c{n^p}$）；==比值法==（含 $n!$、$a^n$、$n^n$）；==根值法==（整个是 $n$ 次方 $(\cdots)^n$）（下册 定理2–定理6 p249–254）。` },
        { q: R`$p$ 级数的结论？`, a: R`==$\sum\frac1{n^p}$ 当 $p>1$ 收敛，$p\leqslant1$ 发散==（下册 例1 p249–250）。` },
        { q: R`比值法、根值法 $\rho=1$ 时怎么办？`, a: R`==失效==，换比较法：$p$ 级数对任何 $p$ 都有 $\rho=1$（下册 p252）。` },
        { q: R`莱布尼茨定理的条件和结论？`, a: R`$\sum(-1)^{n-1}u_n$（$u_n>0$）满足 ==$u_n\geqslant u_{n+1}$ 且 $u_n\to0$== ⇒ 收敛，和 $s\leqslant u_1$，$|r_n|\leqslant u_{n+1}$（下册 定理7 p254–255）。` },
        { q: R`绝对收敛、条件收敛怎样判？`, a: R`先判 ==$\sum|u_n|$==（正项级数方法）：收敛 ⇒ 绝对收敛；发散时再判 $\sum u_n$（常用莱布尼茨），收敛就是条件收敛。==若 $\sum|u_n|$ 是用比值或根值法判出发散的，原级数也发散==（下册 p256–257）。` }
      ]
    },

    points: [
      {
        group: "一、正项级数及其审敛法",
        items: [
          {
            id: "p1", kind: "定理", name: "正项级数收敛 ⇔ 部分和有界", page: "下册 定理1 p249",
            body: R`$u_n\geqslant0$ 时部分和 $\{s_n\}$ ==单调增加==，所以 ==$\sum u_n$ 收敛 ⇔ $\{s_n\}$ 有界==（单调有界准则）。正项级数发散时一定是 $s_n\to+\infty$，记作 $\sum u_n=+\infty$。`,
            notes: [
              R`它是比较审敛法的依据：$u_n\leqslant v_n$ 时 $\sum u_n$ 的部分和被 $\sum v_n$ 的和压住`,
              R`!!只对正项级数成立!!：$\sum(-1)^{n-1}$ 部分和有界（0 或 1），却发散`
            ],
            quiz: R`为什么正项级数只有"收敛"和"发散到 $+\infty$"两种结局？`
          },
          {
            id: "p2", kind: "定理", name: "比较审敛法及其极限形式", page: "下册 定理2 p249，定理3 p250–251",
            body: R`设 $\sum u_n$、$\sum v_n$ 是正项级数。==不等式形式==：$u_n\leqslant v_n$，则 ==$\sum v_n$ 收敛 ⇒ $\sum u_n$ 收敛；$\sum u_n$ 发散 ⇒ $\sum v_n$ 发散==（"大的收敛小的收敛，小的发散大的发散"）。==极限形式==：$\lim\dfrac{u_n}{v_n}=l$，(1) $0\leqslant l<+\infty$ 且 $\sum v_n$ 收敛 ⇒ $\sum u_n$ 收敛；(2) $l>0$ 或 $+\infty$ 且 $\sum v_n$ 发散 ⇒ $\sum u_n$ 发散。特别地 ==$0<l<+\infty$ 时两者同敛散==。`,
            notes: [
              R`推论：不等式只要 ==$n\geqslant N$ 时成立==，且可以带常数 $u_n\leqslant kv_n$（下册 推论 p249）`,
              R`极限形式就是==比较无穷小的阶==：$u_n$ 与 $\frac1{n^p}$ 同阶，就和 $p$ 级数同敛散；所以先用==等价无穷小==化简 $u_n$（下册 p250–251）`,
              R`例：$\sin\frac1n\sim\frac1n$，$\sum\sin\frac1n$ 发散（下册 例3 p251）；$\frac1{\sqrt{n(n+1)}}>\frac1{n+1}$，发散（下册 例2 p250）`,
              R`!!方向别用反!!：$u_n\leqslant v_n$ 且 $\sum v_n$ 发散，推不出任何结论`
            ],
            quiz: R`$\sum u_n$、$\sum v_n$ 是正项级数，$\lim\frac{u_n}{v_n}=0$，$\sum u_n$ 发散，$\sum v_n$ 怎样？`
          },
          {
            id: "p3", kind: "结论", name: "p 级数", page: "下册 例1 p249–250",
            body: R`$$\sum_{n=1}^\infty\frac1{n^p}\ \begin{cases}\text{收敛},&p>1,\\\text{发散},&p\leqslant1.\end{cases}$$`,
            notes: [
              R`证：$p\leqslant1$ 时 $\frac1{n^p}\geqslant\frac1n$，与调和级数比较；$p>1$ 时 $\frac1{k^p}\leqslant\int_{k-1}^k\frac{\mathrm dx}{x^p}$，部分和 $<1+\frac1{p-1}$ 有界（下册 p249–250）`,
              R`==和反常积分 $\int_1^{+\infty}\frac{\mathrm dx}{x^p}$ 的结论完全一样==（5.4），因为两者可以互相夹住`,
              R`$p$ 级数和等比级数是比较审敛法的两把标尺（下册 p251）`
            ],
            quiz: R`$\sum\frac1{n\sqrt n}$、$\sum\frac1{\sqrt[3]{n^2}}$ 各收敛吗？`
          },
          {
            id: "p4", kind: "定理", name: "极限审敛法（和 $p$ 级数比）", page: "下册 定理6 p253–254",
            body: R`正项级数 $\sum u_n$：(1) ==$\lim nu_n=l>0$（或 $+\infty$）⇒ 发散==；(2) ==$p>1$ 且 $\lim n^pu_n=l$（$0\leqslant l<+\infty$）⇒ 收敛==。就是极限形式比较法取 $v_n=\frac1n$、$\frac1{n^p}$。`,
            notes: [
              R`例：$\ln\left(1+\frac1{n^2}\right)\sim\frac1{n^2}$，$\lim n^2u_n=1$，收敛（下册 例7 p254）`,
              R`例：$\sqrt{n+1}\left(1-\cos\frac\pi n\right)$，$\lim n^{\frac32}u_n=\frac{\pi^2}2$，收敛（下册 例8 p254）`,
              R`!!$\lim nu_n=0$ 推不出收敛!!：$\sum\frac1{n\ln n}$ 发散，但 $nu_n=\frac1{\ln n}\to0$（武忠祥讲义 题型一 例4 p224）`
            ],
            quiz: R`$\lim n^2u_n=+\infty$ 能说明什么？`
          },
          {
            id: "p5", kind: "定理", name: "比值审敛法（达朗贝尔）", page: "下册 定理4 p251–252",
            body: R`正项级数 $\sum u_n$，若 ==$\lim\dfrac{u_{n+1}}{u_n}=\rho$==，则 ==$\rho<1$ 收敛；$\rho>1$（或 $\infty$）发散；$\rho=1$ 不能判定==。`,
            notes: [
              R`适用：一般项含 ==$n!$、$a^n$、$n^n$== 这类乘积结构，相邻项一比能约掉（下册 例4、例5 p252–253）`,
              R`$\rho>1$ 时从某项起 $u_{n+1}>u_n$，所以 ==$u_n\not\to0$==，见知识点 10（下册 p252）`,
              R`!!$\rho=1$ 失效!!：$\sum\frac1n$、$\sum\frac1{n^2}$ 都是 $\rho=1$，一个发散一个收敛（下册 p252）`
            ],
            quiz: R`$\sum\dfrac{n!}{10^n}$ 的 $\rho$ 是多少？收敛吗？`
          },
          {
            id: "p6", kind: "定理", name: "根值审敛法（柯西）", page: "下册 *定理5 p253；武忠祥讲义 p221",
            body: R`正项级数 $\sum u_n$，若 ==$\lim\sqrt[n]{u_n}=\rho$==，则 ==$\rho<1$ 收敛；$\rho>1$（或 $+\infty$）发散；$\rho=1$ 不能判定==。`,
            notes: [
              R`适用：==一般项是某个式子的 $n$ 次方==，如 $\left(\frac n{2n+1}\right)^n$、$\frac1{[\ln(n+1)]^n}$（下册 习题12-2 第4题）`,
              R`常用极限：==$\sqrt[n]n\to1$、$\sqrt[n]a\to1$（$a>0$）==；有界的 $b_n>0$ 且有正下界时 $\sqrt[n]{b_n}\to1$（下册 例6 p253：$\sqrt[n]{2+(-1)^n}\to1$）`,
              R`教材标了 *，但期末填空、选择里的含参数正项级数常用它（复习总纲：2022A 填4）`
            ],
            quiz: R`$\sum\dfrac{2+(-1)^n}{2^n}$ 用根值法，$\rho$ 是多少？`
          },
          {
            id: "p7", kind: "方法", name: "正项级数判敛的顺序", page: "下册 p251；武忠祥讲义 p220–221",
            body: R`① ==先看 $u_n\to0$==，不趋于 0 直接发散；② 一般项是 ==$n$ 次方== → 根值法；含 ==$n!$、$a^n$== → 比值法；③ 是==无穷小的代数式、三角、对数== → 等价无穷小化成 $\frac c{n^p}$，用极限形式比较；④ 都不好用 → ==放缩==成 $p$ 级数或等比级数。`,
            notes: [
              R`比值、根值算出 $\rho=1$ 时立刻换比较法，不要硬算下去`,
              R`含参数时，先求出 $\rho$ 关于参数的表达式，==$\rho=1$ 的临界参数单独代回原级数判==（武忠祥讲义 题型一 例1 p222）`
            ],
            quiz: R`$\sum\dfrac{n^2}{3^n}$ 和 $\sum\dfrac{n+1}{n(n+2)}$ 各先用什么方法？`
          }
        ]
      },
      {
        group: "二、交错级数与任意项级数",
        items: [
          {
            id: "p8", kind: "定理", name: "莱布尼茨定理", page: "下册 定理7 p254–255",
            body: R`交错级数 $\sum\limits_{n=1}^\infty(-1)^{n-1}u_n$（$u_n>0$）若满足 ==(1) $u_n\geqslant u_{n+1}$；(2) $\lim u_n=0$==，则级数收敛，且==和 $s\leqslant u_1$，余项 $|r_n|\leqslant u_{n+1}$==。`,
            notes: [
              R`证：$s_{2n}$ 单调增且 $<u_1$，有极限 $s$；$s_{2n+1}=s_{2n}+u_{2n+1}\to s$（下册 p254–255）`,
              R`例：$\sum\frac{(-1)^{n-1}}n$ 收敛，和 $<1$，用 $s_n$ 近似的误差 $\leqslant\frac1{n+1}$（下册 p255）`,
              R`单调性常用==导数==验证：把 $u_n$ 换成 $f(x)$，证 $f'(x)<0$（$x$ 充分大）（武忠祥讲义 题型二 例1 p224–225）`,
              R`!!条件是充分不必要的!!：$\sum\frac{(-1)^{n-1}}{2^{n+(-1)^n}}$ 收敛但 $u_n$ 不单调（武忠祥讲义 p221）`
            ],
            quiz: R`$\sum\dfrac{(-1)^{n-1}}{\ln(n+1)}$ 满足莱布尼茨条件吗？`
          },
          {
            id: "p9", kind: "定义", name: "绝对收敛与条件收敛", page: "下册 p255–257，定理8 p256",
            body: R`==$\sum|u_n|$ 收敛 ⇒ 称 $\sum u_n$ 绝对收敛==；==$\sum u_n$ 收敛而 $\sum|u_n|$ 发散 ⇒ 称条件收敛==。==定理8：绝对收敛的级数一定收敛==。`,
            notes: [
              R`证：$v_n=\frac12(u_n+|u_n|)$ 满足 $0\leqslant v_n\leqslant|u_n|$，$\sum v_n$ 收敛，$u_n=2v_n-|u_n|$（下册 p256）`,
              R`==条件收敛时，正项部分 $\sum v_n$ 和负项部分 $\sum w_n$ 都发散==；绝对收敛时两者都收敛（下册 p256–257）`,
              R`运算：==绝对 ± 绝对 = 绝对；绝对 ± 条件 = 条件；条件 ± 条件 = 不定==（武忠祥讲义 题型三 例3 注 p226）`,
              R`*绝对收敛级数可以任意重排、可以作柯西乘积，和不变（下册 定理9、定理10 p257–260，不考）`
            ],
            quiz: R`$\sum\dfrac{(-1)^n}{n^p}$ 在 $p$ 取什么值时绝对收敛、条件收敛、发散？`
          },
          {
            id: "p10", kind: "结论", name: R`比值或根值判出 $\sum|u_n|$ 发散 ⇒ 原级数发散`, page: "下册 p257，例10 p257",
            body: R`一般地 $\sum|u_n|$ 发散推不出 $\sum u_n$ 发散；但若是用==比值法或根值法==得到 $\lim\left|\dfrac{u_{n+1}}{u_n}\right|=\rho>1$ 或 $\lim\sqrt[n]{|u_n|}=\rho>1$，则 ==$|u_n|\not\to0$，原级数一定发散==。`,
            notes: [
              R`例：$\sum(-1)^n\frac1{2^n}\left(1+\frac1n\right)^{n^2}$，$\sqrt[n]{|u_n|}=\frac12\left(1+\frac1n\right)^n\to\frac{\mathrm e}2>1$，发散（下册 例10 p257）`,
              R`用比较法判出 $\sum|u_n|$ 发散时没有这个结论：$\sum\frac{(-1)^n}n$ 收敛`,
              R`幂级数求收敛半径时，$|x|>R$ 处发散就是这条（12.3）`
            ],
            quiz: R`$\sum(-1)^{n+1}\dfrac{2^{n^2}}{n!}$ 收敛吗？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", name: "比较审敛法：放缩成 p 级数或等比级数", level: "期末",
        signal: R`正项级数，一般项能==直接看出比某个 $\frac1{n^p}$ 或 $q^n$ 大或小==，如分母含 $a^n$、$n^2+1$，分子有界`,
        example: { q: R`判定 $\sum\limits_{n=1}^\infty\dfrac1{1+a^n}$（$a>0$）的收敛性。`, src: "下册 习题12-2 第2(5)题 p261（答案 p339）" },
        idea: {
          key: R`==收敛就往大放、发散就往小放==，放成已知敛散性的 $p$ 级数或等比级数；含参数时按参数分段。`,
          how: [
            R`++猜结论++：看 $u_n$ 大致像什么`,
            R`++放缩++：猜收敛就找 $u_n\leqslant v_n$（$\sum v_n$ 收敛）；猜发散就找 $u_n\geqslant v_n$（$\sum v_n$ 发散）`,
            R`++不好放时++ 先看 $u_n\to0$ 是否成立`
          ],
          refs: [
            { src: "下册 定理2 p249", text: R`若级数 $\sum v_n$ 收敛，则级数 $\sum u_n$ 收敛；反之，若级数 $\sum u_n$ 发散，则级数 $\sum v_n$ 发散` }
          ]
        },
        think: R`$a>1$ 时 $a^n\to\infty$，$\frac1{1+a^n}<\frac1{a^n}$ 是公比 $\frac1a<1$ 的等比级数；$a\leqslant1$ 时 $a^n\leqslant1$，一般项不趋于 0。`,
        first: R`分 $a>1$ 和 $0<a\leqslant1$ 两种情况`,
        steps: [
          R`++$a>1$++：$0<\dfrac1{1+a^n}<\left(\dfrac1a\right)^n$，等比级数 $\sum\left(\frac1a\right)^n$ 收敛，原级数收敛`,
          R`++$0<a<1$++：$a^n\to0$，$u_n\to1\neq0$，发散；++$a=1$++：$u_n=\dfrac12\not\to0$，发散`,
          R`**++下结论++** $a>1$ 时收敛，$0<a\leqslant1$ 时发散（下册 答案 p339）`
        ],
        pitfall: R`!!$a\leqslant1$ 时还硬去放缩!!；先看必要条件最省事。!!放缩方向反了!!：$\frac1{1+a^n}<1$ 而 $\sum1$ 发散，得不出结论`,
        practice: "下册 例2（p250），习题12-2 第2(1)(3)(5)题（p261）；武忠祥讲义 题型一 例2(1) p222–223"
      },
      {
        id: "t2", name: "极限形式比较：等价无穷小定阶", level: "期末",
        signal: R`正项级数，一般项是==趋于 0 的三角、对数、根式==，如 $1-\cos\frac\pi n$、$\ln\left(1+\frac1{n^2}\right)$、$\sin\frac\pi{2^n}$`,
        example: { q: R`判定 $\sum\limits_{n=1}^\infty\sqrt{n+1}\left(1-\cos\dfrac\pi n\right)$ 的收敛性。`, src: "下册 例8 p254" },
        idea: {
          key: R`用==等价无穷小==把 $u_n$ 化成 $\frac c{n^p}$，看 $p$ 和 1 比；严格写法是==求 $\lim n^pu_n$==。`,
          how: [
            R`++化简++：$1-\cos x\sim\frac{x^2}2$，$\ln(1+x)\sim x$，$\sin x\sim x$，$\sqrt{n+1}\sim\sqrt n$`,
            R`++定阶++：$u_n\sim\frac c{n^p}$`,
            R`++写极限++：$\lim n^pu_n=c$，$p>1$ 收敛，$p\leqslant1$ 发散`
          ],
          refs: [
            { src: "下册 p250–251", text: R`极限形式的比较审敛法，在两个正项级数的一般项均趋于零的情况下，其实是比较它们的一般项作为无穷小量的阶` }
          ]
        },
        think: R`$1-\cos\frac\pi n\sim\frac{\pi^2}{2n^2}$，再乘 $\sqrt{n+1}\sim n^{\frac12}$，得 $\frac{\pi^2}{2}\cdot\frac1{n^{3/2}}$，$p=\frac32>1$。`,
        first: R`$n\to\infty$ 时 $1-\cos\dfrac\pi n\sim\dfrac12\left(\dfrac\pi n\right)^2$，所以 $u_n\sim\dfrac{\pi^2}2\cdot\dfrac1{n^{3/2}}$`,
        steps: [
          R`++写极限++：$\lim\limits_{n\to\infty}n^{\frac32}u_n=\lim\limits_{n\to\infty}n^2\sqrt{\dfrac{n+1}n}\cdot\dfrac12\left(\dfrac\pi n\right)^2=\dfrac{\pi^2}2$`,
          R`++对照 $p$ 级数++：$\sum\dfrac1{n^{3/2}}$ 收敛，$0<\dfrac{\pi^2}2<+\infty$`,
          R`**++下结论++** 原级数收敛（下册 定理6 p253–254）`
        ],
        pitfall: R`!!把等价无穷小用在不是正项的级数上!!（见易错点 e2）；!!定阶时漏乘前面的因子!!，比如只看 $1-\cos\frac\pi n$ 得 $p=2$`,
        practice: "下册 例3、例7、例8（p251–254），习题12-2 第2(4)题、第5(4)题（p261）；武忠祥讲义 题型一 例1(3)、例2 p222–223；武忠祥严选题 填空1（p87）"
      },
      {
        id: "t3", name: "比值审敛法：含阶乘、指数", level: "期末",
        signal: R`一般项含 ==$n!$、$a^n$、$n^n$== 或连乘积，相邻两项一比能约掉一大半`,
        example: { q: R`判定 $\sum\limits_{n=1}^\infty\dfrac{2^n\cdot n!}{n^n}$ 的收敛性。`, src: "下册 习题12-2 第3(3)题 p261（答案 p339）" },
        idea: {
          key: R`算 ==$\rho=\lim\dfrac{u_{n+1}}{u_n}$==，$\rho<1$ 收敛、$\rho>1$ 发散、$\rho=1$ 换方法；$n^n$ 一比常出现 $\left(\frac n{n+1}\right)^n\to\frac1{\mathrm e}$。`,
          how: [
            R`++写比值++：$u_{n+1}$ 除以 $u_n$，阶乘、幂约分`,
            R`++求极限++：常用 $\left(1+\frac1n\right)^n\to\mathrm e$`,
            R`++判断++：和 1 比较`
          ],
          refs: [
            { src: "下册 定理4 p251", text: R`那么当 $\rho<1$ 时级数收敛，$\rho>1$ 时级数发散，$\rho=1$ 时级数可能收敛也可能发散` }
          ]
        },
        think: R`$n!$ 和 $n^n$ 一比是 $\frac{(n+1)!}{n!}\cdot\frac{n^n}{(n+1)^{n+1}}=\left(\frac n{n+1}\right)^n$，极限 $\frac1{\mathrm e}$。`,
        first: R`$\dfrac{u_{n+1}}{u_n}=\dfrac{2^{n+1}(n+1)!}{(n+1)^{n+1}}\cdot\dfrac{n^n}{2^nn!}=2\left(\dfrac n{n+1}\right)^n$`,
        steps: [
          R`++求极限++：$\rho=\lim\limits_{n\to\infty}2\left(1+\dfrac1n\right)^{-n}=\dfrac2{\mathrm e}$`,
          R`++判断++：$\dfrac2{\mathrm e}<1$`,
          R`**++下结论++** 级数收敛（下册 答案 p339）`
        ],
        pitfall: R`!!$(n+1)^{n+1}$ 约分时少一个 $n+1$!!；把 $\left(\frac n{n+1}\right)^n$ 的极限写成 1。若换成 $\frac{3^nn!}{n^n}$，$\rho=\frac3{\mathrm e}>1$ 发散`,
        practice: "下册 例4、例5（p252–253），习题12-2 第3题、第5(1)(2)题（p261）；武忠祥讲义 题型一 例1(2) p222"
      },
      {
        id: "t4", name: "根值审敛法：一般项是 n 次方", level: "期末",
        signal: R`一般项==整个是某式的 $n$ 次方==，如 $\left(\frac{na}{n+1}\right)^n$、$\left(\frac n{3n-1}\right)^{2n-1}$、$\frac1{[\ln(n+1)]^n}$`,
        example: { q: R`判定 $\sum\limits_{n=1}^\infty\left(\dfrac{na}{n+1}\right)^n$（$a>0$）的敛散性。`, src: "武忠祥讲义 题型一 例1(1) p222" },
        idea: {
          key: R`==开 $n$ 次方把指数去掉==，$\rho<1$ 收敛、$\rho>1$ 发散；==$\rho=1$ 的参数值代回原级数单独判==（常看 $u_n\to0$）。`,
          how: [
            R`++开方++：$\sqrt[n]{u_n}$`,
            R`++求 $\rho$++：用 $\sqrt[n]n\to1$`,
            R`++分参数讨论++，临界值单独判`
          ],
          refs: [
            { src: "武忠祥讲义 题型一 例1(1) p222", text: R`$\lim\sqrt[n]{u_n}=\lim\frac{na}{n+1}=a$……当 $a=1$ 时，$\lim u_n=\lim\left(\frac n{n+1}\right)^n=\frac1{\mathrm e}\neq0$，原级数发散` }
          ]
        },
        think: R`开方后只剩 $\frac{na}{n+1}\to a$，所以按 $a$ 与 1 的大小分；$a=1$ 时根值法失效，回到一般项。`,
        first: R`$\sqrt[n]{u_n}=\dfrac{na}{n+1}\to a$`,
        steps: [
          R`++$0<a<1$++：$\rho=a<1$，收敛；++$a>1$++：$\rho>1$，发散`,
          R`++$a=1$++：$u_n=\left(\dfrac n{n+1}\right)^n\to\dfrac1{\mathrm e}\neq0$，发散`,
          R`**++下结论++** $0<a<1$ 收敛，$a\geqslant1$ 发散（武忠祥讲义 p222）`
        ],
        pitfall: R`!!$a=1$ 时直接说"$\rho=1$ 所以发散"或"所以收敛"!!，$\rho=1$ 什么也说明不了，要另判`,
        practice: "下册 例6（p253），习题12-2 第4题（p261）；武忠祥讲义 题型一 例1(1) p222；武忠祥严选题 选择8（p85）"
      },
      {
        id: "t5", name: "含参数的正项级数：分段讨论", level: "期末",
        signal: R`一般项含参数 $a$、$s$、$p$，如 $\frac{a^n}{n^s}$、$\frac1{1+a^n}$、$\frac1{n\ln^pn}$，问"参数取何值时收敛"`,
        example: { q: R`判定 $\sum\limits_{n=1}^\infty\dfrac{a^n}{n^s}$（$a>0$，$s>0$）的收敛性。`, src: "下册 总习题十二 第3(5)题 p313（答案 p342）" },
        idea: {
          key: R`先用比值或根值法求出 ==$\rho$ 关于参数的表达式==，定出收敛、发散的范围；==使 $\rho=1$ 的参数代回去==，一般变成 $p$ 级数或看 $u_n\to0$。`,
          how: [
            R`++求 $\rho$++：比值或根值`,
            R`++分三段++：$\rho<1$、$\rho>1$、$\rho=1$`,
            R`++临界段代回++：通常是 $p$ 级数`
          ],
          refs: [
            { src: "下册 p252", text: R`只根据 $\rho=1$ 不能判定级数的收敛性` }
          ]
        },
        think: R`$a^n$ 主导，比值得 $\rho=a$；$a=1$ 时剩 $\frac1{n^s}$，是 $p$ 级数。`,
        first: R`$\dfrac{u_{n+1}}{u_n}=a\left(\dfrac n{n+1}\right)^s\to a$`,
        steps: [
          R`++$a<1$++：收敛；++$a>1$++：发散`,
          R`++$a=1$++：级数为 $\sum\dfrac1{n^s}$，$s>1$ 收敛，$s\leqslant1$ 发散`,
          R`**++下结论++** $a<1$ 收敛；$a>1$ 发散；$a=1$ 时 $s>1$ 收敛、$s\leqslant1$ 发散（下册 答案 p342）`
        ],
        pitfall: R`!!漏了 $a=1$ 这一段!!，这是填空、选择最爱考的地方`,
        practice: "下册 习题12-2 第2(5)题、第4(4)题（p261），总习题十二 第3(5)题（p313）；武忠祥讲义 题型一 例1(1)(2)、例1(4) p222；武忠祥严选题 选择4、填空1（p84、p87）"
      },
      {
        id: "t6", name: "交错级数：莱布尼茨（用导数证单调）", level: "期末",
        signal: R`一般项带 ==$(-1)^n$==，去掉符号后的 $u_n$ 趋于 0，但单调性不明显，如 $\frac{\ln n}{\sqrt n}$`,
        example: { q: R`判定 $\sum\limits_{n=1}^\infty(-1)^n\dfrac{\ln n}{\sqrt n}$ 的敛散性。`, src: "武忠祥讲义 题型二 例1(1) p224–225" },
        idea: {
          key: R`验证莱布尼茨两个条件：==$u_n\to0$== 和 ==$u_n$ 单调减（从某项起）==；单调性看不出来就令 $f(x)=u_x$ 求导。`,
          how: [
            R`++写出 $u_n$++（去掉 $(-1)^n$）`,
            R`++证 $u_n\to0$++：洛必达等`,
            R`++证单调++：$f'(x)<0$（$x$ 充分大），或 $\frac{u_{n+1}}{u_n}\leqslant1$、$u_n-u_{n+1}\geqslant0$`
          ],
          refs: [
            { src: "下册 定理7 p254", text: R`如果交错级数满足条件：(1) $u_n\geqslant u_{n+1}$；(2) $\lim u_n=0$，那么级数收敛` }
          ]
        },
        think: R`$\frac{\ln n}{\sqrt n}$ 前几项是增的（$n=1,2,\cdots$），但 $\ln x$ 比 $\sqrt x$ 慢，迟早减；看导数的符号。`,
        first: R`令 $f(x)=\dfrac{\ln x}{\sqrt x}$，$f'(x)=\dfrac{2-\ln x}{2x\sqrt x}$`,
        steps: [
          R`++单调++：$x>\mathrm e^2$ 时 $f'(x)<0$，所以 $u_n$ 从某项起单调减`,
          R`++趋于 0++：$\lim\limits_{x\to+\infty}\dfrac{\ln x}{\sqrt x}=\lim\dfrac{1/x}{1/(2\sqrt x)}=\lim\dfrac2{\sqrt x}=0$（洛必达）`,
          R`**++下结论++** 由莱布尼茨定理，原级数收敛（武忠祥讲义 p225）`
        ],
        pitfall: R`!!以为单调要从第一项开始!!：去掉有限项不影响敛散性，"从某项起"就够；!!只验证了 $u_n\to0$!! 就说收敛`,
        practice: "下册 p255 例子，习题12-2 第6(1)(4)题（p261）；武忠祥讲义 题型二 例1 p224–225"
      },
      {
        id: "t7", name: "判断绝对收敛还是条件收敛", level: "期末",
        signal: R`题目问"==绝对收敛、条件收敛还是发散=="，一般项带 $(-1)^n$`,
        example: { q: R`讨论 $\sum\limits_{n=1}^\infty(-1)^n\ln\dfrac{n+1}n$ 的绝对收敛性与条件收敛性。`, src: "下册 总习题十二 第6(3)题 p314（答案 p343）" },
        idea: {
          key: R`==两步走==：先判 $\sum|u_n|$（正项级数的方法），收敛就是绝对收敛；发散再判原级数（莱布尼茨），收敛就是条件收敛。`,
          how: [
            R`++取绝对值++：用等价无穷小或比较法判 $\sum|u_n|$`,
            R`++$\sum|u_n|$ 发散时++ 用莱布尼茨判原级数`,
            R`++下结论++：绝对收敛 / 条件收敛 / 发散`
          ],
          refs: [
            { src: "下册 p256", text: R`如果级数 $\sum u_n$ 收敛，而级数 $\sum|u_n|$ 发散，那么称级数 $\sum u_n$ 条件收敛` }
          ]
        },
        think: R`$\ln\frac{n+1}n=\ln\left(1+\frac1n\right)\sim\frac1n$，绝对值级数和调和级数同敛散；而它单调减、趋于 0。`,
        first: R`$|u_n|=\ln\left(1+\dfrac1n\right)$，$\lim\limits_{n\to\infty}\dfrac{|u_n|}{1/n}=1$`,
        steps: [
          R`++绝对值级数++：与 $\sum\dfrac1n$ 同敛散，发散，所以不绝对收敛`,
          R`++原级数++：$\ln\left(1+\dfrac1n\right)$ 随 $n$ 增大而减小，且趋于 0，由莱布尼茨定理收敛`,
          R`**++下结论++** 条件收敛（下册 答案 p343）`
        ],
        pitfall: R`!!判出 $\sum|u_n|$ 发散就说原级数发散!!（用比较法判出的发散不能推原级数）；!!只判了原级数收敛!! 就答"收敛"，没区分绝对还是条件`,
        practice: "下册 例9（p257），习题12-2 第6题（p261），总习题十二 第6题（p313–314）；江南期末 2010–2011–2 选择(4)；武忠祥讲义 题型三 例2 p226"
      },
      {
        id: "t8", name: "含参数的交错级数：三段结论", level: "期末",
        signal: R`$\sum(-1)^nu_n(p)$ 含参数，问参数取何值时==绝对收敛、条件收敛、发散==`,
        example: { q: R`讨论 $\sum\limits_{n=1}^\infty(-1)^{n+1}\dfrac{\sqrt{n+1}-\sqrt n}{n^p}$ 何时绝对收敛、条件收敛、发散。`, src: "江南期末 2009–2010–2 下册卷 七（6 分）" },
        idea: {
          key: R`先把 $|u_n|$ ==定阶成 $\frac c{n^q}$==：$q>1$ 绝对收敛；$0<q\leqslant1$ 再用莱布尼茨得条件收敛；$q\leqslant0$ 时 $u_n\not\to0$ 发散。`,
          how: [
            R`++分子有理化或等价无穷小++，得 $|u_n|\sim\frac c{n^q}$，$q$ 是参数的函数`,
            R`++三段++：$q>1$ / $0<q\leqslant1$ / $q\leqslant0$`,
            R`++条件收敛段++ 验证单调减、趋于 0`
          ],
          refs: [
            { src: "武忠祥讲义 题型三 例2 p226", text: R`若 $a=-1$，原级数为 $\sum\frac{(-1)^n}{n^p}$，该级数在 $p>1$ 时绝对收敛；在 $0<p\leqslant1$ 时条件收敛；在 $p\leqslant0$ 时发散` }
          ]
        },
        think: R`$\sqrt{n+1}-\sqrt n=\frac1{\sqrt{n+1}+\sqrt n}\sim\frac1{2\sqrt n}$，所以 $|u_n|\sim\frac1{2n^{p+\frac12}}$，$q=p+\frac12$。`,
        first: R`$|u_n|=\dfrac1{n^p(\sqrt{n+1}+\sqrt n)}\sim\dfrac1{2n^{p+\frac12}}$`,
        steps: [
          R`++绝对收敛++：$p+\dfrac12>1$，即 ==$p>\dfrac12$==`,
          R`++条件收敛++：$0<p+\dfrac12\leqslant1$，即 $-\dfrac12<p\leqslant\dfrac12$：$\sum|u_n|$ 发散；$u_n\to0$，且 $n^p(\sqrt{n+1}+\sqrt n)$ 从某项起单调增（$p\geqslant0$ 显然；$-\frac12<p<0$ 时它 $\sim2n^{p+\frac12}$，求导可证），由莱布尼茨定理收敛`,
          R`++发散++：$p\leqslant-\dfrac12$ 时 $|u_n|\to\dfrac12$ 或 $+\infty$，不趋于 0`,
          R`**++下结论++** $p>\frac12$ 绝对收敛，$-\frac12<p\leqslant\frac12$ 条件收敛，$p\leqslant-\frac12$ 发散`
        ],
        pitfall: R`!!忘了 $p$ 可以是负数!!，只讨论 $p>0$；!!三段的边界值归错段!!（$p=\frac12$ 时 $|u_n|\sim\frac1{2n}$，是条件收敛）`,
        practice: "下册 总习题十二 第6(1)题（p313）；江南期末 2009–2010–2 七；武忠祥讲义 题型三 例2 p226"
      },
      {
        id: "t9", name: "一般项含 sin、cos：取绝对值放缩", level: "期末",
        signal: R`一般项里有 ==$\sin n\alpha$、$\cos n$、$\sin(n!)$== 这种符号不规则的有界因子`,
        example: { q: R`级数 $\sum\limits_{n=1}^\infty\left[\dfrac{\sin n\alpha}{n^2}-\dfrac1{\sqrt n}\right]$ 收敛还是发散？`, src: "江南期末 2009–2010–2 下册卷 选择(5)" },
        idea: {
          key: R`符号不规则的有界因子用 ==$|\sin n\alpha|\leqslant1$ 放掉==，判绝对收敛；和别的项相加时用==收敛 ± 发散 = 发散==。`,
          how: [
            R`++拆开++：有界振荡部分和其余部分分开`,
            R`++振荡部分取绝对值++：$\left|\frac{\sin n\alpha}{n^2}\right|\leqslant\frac1{n^2}$，绝对收敛`,
            R`++合并结论++：按线性性质`
          ],
          refs: [
            { src: "下册 例9 p257", text: R`因为 $\left|\frac{\sin n\alpha}{n^2}\right|\leqslant\frac1{n^2}$，而级数 $\sum\frac1{n^2}$ 收敛……级数 $\sum\frac{\sin n\alpha}{n^2}$ 收敛` }
          ]
        },
        think: R`第一部分绝对收敛，第二部分 $p=\frac12$ 发散，收敛 − 发散 = 发散。`,
        first: R`$\left|\dfrac{\sin n\alpha}{n^2}\right|\leqslant\dfrac1{n^2}$，所以 $\sum\dfrac{\sin n\alpha}{n^2}$ 绝对收敛`,
        steps: [
          R`++第二部分++：$\sum\dfrac1{\sqrt n}$ 是 $p=\dfrac12$ 的 $p$ 级数，发散`,
          R`++合并++：收敛 − 发散 = 发散（性质2 推论）`,
          R`**++下结论++** 原级数发散`
        ],
        pitfall: R`!!对 $\sin n\alpha$ 用莱布尼茨!!：它不是交错级数，符号没有规律；!!直接对整个一般项取绝对值!!，得到的 $\sum|u_n|$ 发散也推不出原级数发散`,
        practice: "下册 例9（p257）；江南期末 2009–2010–2 选择(5)；武忠祥讲义 题型三 例1 p225"
      },
      {
        id: "t10", name: "一般项是两部分之和：拆开分别判", level: "期末",
        signal: R`一般项的分子是==两项之和==，如 $\frac{k+n}{n^2}$、$\frac{1+(-1)^nn}{n^2}$，或明显是"一个快收敛的 + 一个慢的"`,
        example: { q: R`设常数 $k>0$，则级数 $\sum\limits_{n=1}^\infty(-1)^n\dfrac{k+n}{n^2}$（　）。(A) 发散　(B) 绝对收敛　(C) 条件收敛　(D) 敛散性与 $k$ 有关`, src: "武忠祥讲义 题型三 例3 p226" },
        idea: {
          key: R`==拆成两个级数分别判==，再用"绝对 ± 绝对 = 绝对、绝对 ± 条件 = 条件、收敛 ± 发散 = 发散"合起来。`,
          how: [
            R`++拆项++：分子各项分别除以分母`,
            R`++分别判++：每个都是 $p$ 级数或交错 $p$ 级数`,
            R`++合并++：按运算规律`
          ],
          refs: [
            { src: "武忠祥讲义 题型三 例3 注 p226", text: R`① 绝对收敛 ± 条件收敛 = 条件收敛；② 绝对收敛 ± 绝对收敛 = 绝对收敛；③ 条件收敛 ± 条件收敛 = 条件收敛或绝对收敛` }
          ]
        },
        think: R`$\frac{k+n}{n^2}=\frac k{n^2}+\frac1n$：前一部分带 $(-1)^n$ 绝对收敛，后一部分是交错调和级数，条件收敛。`,
        first: R`$\sum(-1)^n\dfrac{k+n}{n^2}=k\sum\dfrac{(-1)^n}{n^2}+\sum\dfrac{(-1)^n}n$`,
        steps: [
          R`++分别判++：$\sum\dfrac{(-1)^n}{n^2}$ 绝对收敛；$\sum\dfrac{(-1)^n}n$ 条件收敛`,
          R`++合并++：绝对收敛 + 条件收敛 = 条件收敛`,
          R`**++下结论++** 选 (C)（武忠祥讲义 p226）`
        ],
        pitfall: R`!!对整体用比较法!!："$\frac{k+n}{n^2}\sim\frac1n$ 所以发散"——这只说明不绝对收敛；!!$\frac{1+(-1)^nn}{n^2}$ 不是交错级数!!，不能直接用莱布尼茨，要拆成 $\frac1{n^2}+\frac{(-1)^n}n$（复习总纲：2023 选 10）`,
        practice: "武忠祥讲义 题型三 例3 及注（p226）；复习总纲 易错4（2023 选 10）；下册 习题12-2 第6题（p261）"
      },
      {
        id: "t11", name: "抽象级数选择题：用性质或举反例", level: "期末",
        signal: R`选择题只给 $\{a_n\}$、$\{b_n\}$ 的抽象条件（$\lim a_n=0$、$\sum b_n$ 收敛等），问乘积、平方、绝对值的级数`,
        example: { q: R`设 $\lim\limits_{n\to\infty}a_n=0$，则（　）。(A) $\sum b_n$ 收敛时 $\sum a_nb_n$ 收敛　(B) $\sum b_n$ 发散时 $\sum a_nb_n$ 发散　(C) $\sum|b_n|$ 收敛时 $\sum|a_nb_n|$ 收敛　(D) $\sum|b_n|$ 发散时 $\sum|a_nb_n|$ 发散`, src: "下册 习题12-2 第1(2)题 p260–261（答案 p339）" },
        idea: {
          key: R`有==绝对值、正项==的选项试着用比较法证；没有绝对值的选项多半是错的，用 ==$\frac{(-1)^n}{\sqrt n}$、$\frac1n$、$\frac1{n^2}$== 举反例。`,
          how: [
            R`++能证的++：收敛数列有界 ⇒ $|a_nb_n|\leqslant M|b_n|$，比较法`,
            R`++举反例++：常用 $a_n=b_n=\frac{(-1)^n}{\sqrt n}$（乘积变成 $\frac1n$）`
          ],
          refs: [
            { src: "武忠祥讲义 题型三 例6 p227–228", text: R`取 $u_n=\frac{(-1)^{n-1}}{\sqrt n}$，显然 $\sum u_n$ 收敛，$\sum u_n^2=\sum\frac1n$ 发散` }
          ]
        },
        think: R`$a_n\to0$ 说明 $a_n$ 有界，$|a_nb_n|\leqslant M|b_n|$，(C) 能用比较法证；其余三个都没有"正项"保护。`,
        first: R`$\lim a_n=0$ ⇒ 存在 $M>0$，$|a_n|\leqslant M$`,
        steps: [
          R`++证 (C)++：$|a_nb_n|\leqslant M|b_n|$，$\sum|b_n|$ 收敛 ⇒ $\sum|a_nb_n|$ 收敛`,
          R`++反例++：(A) $a_n=b_n=\frac{(-1)^n}{\sqrt n}$，$\sum a_nb_n=\sum\frac1n$ 发散；(B)(D) $a_n=b_n=\frac1n$，$\sum a_nb_n=\sum\frac1{n^2}$ 收敛`,
          R`**++下结论++** 选 (C)（下册 答案 p339）`
        ],
        pitfall: R`!!把正项级数的结论搬到一般级数!!：$\sum b_n$ 收敛、$a_n$ 有界推不出 $\sum a_nb_n$ 收敛（要 $\sum|b_n|$ 收敛）`,
        practice: "下册 习题12-2 第1题（p260–261）；武忠祥讲义 题型三 例4–例6 p227–228；武忠祥严选题 选择1、2、6、7、10（p83–86）"
      },
      {
        id: "t12", name: "证明题：用比较审敛法证收敛", level: "期末",
        signal: R`"设正项级数 $\sum u_n$、$\sum v_n$ 收敛，证明 $\sum(u_n+v_n)^2$（或 $\sum u_n^2$、$\sum\sqrt{u_nv_n}$）收敛"`,
        example: { q: R`设正项级数 $\sum u_n$ 和 $\sum v_n$ 都收敛，证明级数 $\sum(u_n+v_n)^2$ 也收敛。`, src: "下册 总习题十二 第4题 p313；江南期末 2010–2011–2 下册卷 七" },
        idea: {
          key: R`把目标一般项==放大成已知收敛级数一般项的线性组合==：常用 $u_n\to0$ ⇒ $u_n^2\leqslant u_n$（$n$ 充分大），$2ab\leqslant a^2+b^2$。`,
          how: [
            R`++用必要条件++：$u_n\to0$，所以 $n$ 充分大时 $0\leqslant u_n<1$，$u_n^2\leqslant u_n$`,
            R`++放缩++：$(a+b)^2\leqslant2(a^2+b^2)$，或 $\sqrt{ab}\leqslant\frac{a+b}2$`,
            R`++比较审敛法++ 下结论`
          ],
          refs: [
            { src: "武忠祥讲义 题型三 例4 p227", text: R`由不等式 $ab\leqslant\frac{a^2+b^2}2$ 知 $\frac{|a_n|}{\sqrt{n^2+\lambda}}\leqslant\frac12\left(a_n^2+\frac1{n^2+\lambda}\right)$` }
          ]
        },
        think: R`$(u_n+v_n)^2\leqslant2u_n^2+2v_n^2$，只要 $\sum u_n^2$、$\sum v_n^2$ 收敛；而收敛的正项级数一般项趋于 0，平方比自己小。`,
        first: R`$\sum u_n$、$\sum v_n$ 收敛 ⇒ $u_n\to0$、$v_n\to0$，存在 $N$，$n>N$ 时 $0\leqslant u_n<1$，$0\leqslant v_n<1$`,
        steps: [
          R`++平方变小++：$n>N$ 时 $u_n^2\leqslant u_n$，$v_n^2\leqslant v_n$，由比较法 $\sum u_n^2$、$\sum v_n^2$ 收敛`,
          R`++放缩++：$(u_n+v_n)^2\leqslant2(u_n^2+v_n^2)$（因 $2u_nv_n\leqslant u_n^2+v_n^2$）`,
          R`**++下结论++** $\sum2(u_n^2+v_n^2)$ 收敛，由比较审敛法，$\sum(u_n+v_n)^2$ 收敛`
        ],
        pitfall: R`!!直接写 $u_n^2\leqslant u_n$!!，没说明 $n$ 充分大时 $u_n<1$；!!不是正项级数也这么用!!：$\sum\frac{(-1)^n}{\sqrt n}$ 收敛，但平方后发散`,
        practice: "下册 总习题十二 第4题、第5题（p313）；江南期末 2010–2011–2 七；武忠祥讲义 题型三 例4 p227、题型四 例2 p229"
      }
    ],

    pitfalls: [
      { id: "e1", wrong: R`$\sum\dfrac1{n^2}$ 用比值法：$\dfrac{u_{n+1}}{u_n}=\dfrac{n^2}{(n+1)^2}\to1$，所以级数发散（或"所以收敛"）`, why: R`$\rho=1$ 时比值法、根值法都失效；$\sum\frac1n$ 和 $\sum\frac1{n^2}$ 的 $\rho$ 都是 1，结论相反`, right: R`$\rho=1$ 时换比较法：$\sum\frac1{n^2}$ 是 $p=2$ 的 $p$ 级数，收敛（下册 p252）`, test: R`$\sum\dfrac{n+1}{n(n+2)}$ 用比值法得到什么？应该怎样判？`, ans: R`$\rho=1$ 失效；$u_n\sim\frac1n$，与调和级数比较，发散（下册 习题12-2 第5(3)题）`, link: "知识点 5、题型 3" },
      { id: "e2", wrong: R`$\lim\dfrac n{u_n}=1$，所以 $(-1)^{n+1}\left(\dfrac1{u_n}+\dfrac1{u_{n+1}}\right)\sim(-1)^{n+1}\dfrac2n$，与 $\sum\dfrac{2(-1)^{n+1}}n$ 同敛散，条件收敛`, why: R`比较法（含等价无穷小代换）只适用于正项级数；交错级数的一般项等价，敛散性不一定相同`, right: R`绝对值级数可以比较：$\sum|\cdots|$ 与 $\sum\frac2n$ 同敛散，发散；原级数要用部分和 $s_n=\frac1{u_1}+\frac{(-1)^{n+1}}{u_{n+1}}\to\frac1{u_1}$ 证收敛，结论条件收敛（武忠祥讲义 题型三 例7 注 p228）`, test: R`$\sum\dfrac{(-1)^n}{\sqrt n}$ 收敛，$\dfrac{(-1)^n}{\sqrt n}+\dfrac1n\sim\dfrac{(-1)^n}{\sqrt n}$，$\sum\left[\dfrac{(-1)^n}{\sqrt n}+\dfrac1n\right]$ 收敛吗？`, ans: R`发散（收敛 + 发散）；说明一般项等价但级数不同敛散（下册 总习题十二 第5题答案 p343）`, link: "知识点 2、题型 2、题型 10" },
      { id: "e3", wrong: R`$\sum\left|\dfrac{(-1)^n}n\right|=\sum\dfrac1n$ 发散，所以 $\sum\dfrac{(-1)^n}n$ 发散`, why: R`绝对收敛 ⇒ 收敛，反过来不成立；绝对值级数发散时原级数可能条件收敛`, right: R`再用莱布尼茨判原级数：$\frac1n$ 单调减趋于 0，收敛，所以条件收敛。只有用比值或根值法判出 $\sum|u_n|$ 发散时才能推原级数发散（下册 p257）`, test: R`$\sum(-1)^n\dfrac{n}{3^{n-1}}$ 绝对收敛吗？`, ans: R`绝对收敛：$\left|\frac{u_{n+1}}{u_n}\right|\to\frac13<1$（下册 习题12-2 第6(2)题）`, link: "知识点 9、知识点 10、题型 7" },
      { id: "e4", wrong: R`$\sum\dfrac{(-1)^{n-1}}{2^{n+(-1)^n}}$ 的 $u_n$ 不单调，不满足莱布尼茨条件，所以发散`, why: R`莱布尼茨定理是充分条件，不满足时不能下"发散"的结论`, right: R`$|u_n|\leqslant\frac2{2^n}$，绝对收敛（武忠祥讲义 p221 注）`, test: R`莱布尼茨定理的两个条件是必要条件吗？`, ans: R`$u_n\to0$ 是必要的（收敛的必要条件）；单调减不是必要的`, link: "知识点 8、题型 6" },
      { id: "e5", wrong: R`$\dfrac1{2^n+n}\leqslant\dfrac1n$，$\sum\dfrac1n$ 发散，所以 $\sum\dfrac1{2^n+n}$ 发散`, why: R`比较法的方向：$u_n\leqslant v_n$ 时只能"大的收敛 ⇒ 小的收敛""小的发散 ⇒ 大的发散"；小于一个发散级数什么也说明不了`, right: R`往收敛的方向放：$\frac1{2^n+n}<\frac1{2^n}$，等比级数收敛，所以收敛（下册 定理2 p249）`, test: R`$\sum\dfrac1{\sqrt{n(n+1)}}$ 往哪边放？`, ans: R`往小放：$\frac1{\sqrt{n(n+1)}}>\frac1{n+1}$，$\sum\frac1{n+1}$ 发散，所以发散（下册 例2 p250）`, link: "知识点 2、题型 1" },
      { id: "e6", wrong: R`$\sum\dfrac{\mathrm e^nn!}{n^n}$：$\rho=\dfrac{\mathrm e}{\mathrm e}=1$，比值法失效，换比较法也不好比，所以无法判断`, why: R`$\rho=1$ 时还可以看比值本身和 1 的大小：$\frac{u_{n+1}}{u_n}=\frac{\mathrm e}{(1+\frac1n)^n}$，而 $(1+\frac1n)^n$ 单调增趋于 $\mathrm e$，所以比值恒大于 1`, right: R`$u_{n+1}>u_n>0$，$u_n$ 单调增，不趋于 0，发散（武忠祥讲义 题型一 例1(2) $a=\mathrm e$ 情形 p222）`, test: R`$\sum\dfrac{a^nn!}{n^n}$（$a>0$）何时收敛？`, ans: R`$0<a<\mathrm e$ 收敛，$a\geqslant\mathrm e$ 发散`, link: "题型 3、题型 5" },
      { id: "e7", wrong: R`正项级数 $\sum u_n$ 满足 $\lim nu_n=0$，所以收敛（"比 $\frac1n$ 小"）`, why: R`$nu_n\to0$ 只说明 $u_n$ 比 $\frac1n$ 高阶，但可能只高一点点，比如 $\frac1{n\ln n}$`, right: R`$\sum\frac1{n\ln n}$ 发散（积分判别法，见章末），而 $nu_n=\frac1{\ln n}\to0$；要收敛需 $\lim n^pu_n$ 有限且 $p>1$（武忠祥讲义 题型一 例4 p224）`, test: R`正项级数 $\lim nu_n=\lambda\neq0$，能得出什么？`, ans: R`$\sum u_n$ 与 $\sum\frac1n$ 同敛散，发散（下册 定理6 p253）`, link: "知识点 4" }
    ]
  });
})();
