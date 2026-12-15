/*
类型: 题型
标题: 线性代数 第2章 章末 —— 第二章复习（教材复习题2）与期末高频题型
科目: 线性代数
写入者: 线性代数科目项目
创建日期: 2026-12-15
更新日期: 2026-12-15
状态: 完成
恆说的「第二章复习」就是这一页：教材「复习题 2」（p78–81，26 小题）全部归到题型，每题在「混合自测」里有提示和每步写依据的解答；
题型分类和补充题型按李永乐《线性代数辅导讲义》第3章（n 维向量）、第4章（线性方程组）。张宇的书不再用（2026-11-25）。
期末高频：统计江南期末真题 2020 后 10 份转写稿（20秋A、21秋A、22.5补考、22秋A、22秋补考B、23春A、23秋A、24春A、25秋A、25秋B），
exam 写「出现这个题型的卷数/10」（统计口径见各卡 examNote）。
页码一律是印刷页。教材 = 学校教材《线性代数》（第2版）第2章；李永乐 = 2027 李永乐《线性代数辅导讲义》，
页码按转换稿的页码标记（标记在每页末尾，标记前面的内容属于这一页）。所有数字答案已用代码验算。
小节 2.1–2.3 由别的线程做，这一页只链到小节页本身，不链小节里的条目号。
*/
(function () {
  const R = String.raw;
  KB.addChapterEnd({
    chapter: 2,
    pages: "教材 复习题2 p78–81；李永乐 第3章 p68–97、第4章 p98–130",
    sources: ["教材 第2章 2.1–2.3、复习题2（p78–81）", "李永乐 第3章 定理3.1–3.10、例3.4、3.5、3.12–3.20（p70–87）", "李永乐 第4章 定义4.2、定理4.4–4.7（p101–102）、例4.3、4.8、4.14、4.20（p105–122）", "江南期末真题 2020 后 10 份（Drive 知识库/线性代数/江南期末真题/）"],
    updated: "2026-12-15",

    mindmap: {
      title: "第二章复习导图",
      main: R`一条主线：把向量组排成矩阵 $A=(\alpha_1,\cdots,\alpha_s)$，三个问题都变成方程组和秩——能不能表示看 $Ax=\beta$ 有没有解（$r(A)=r(A,\beta)$），相关不相关看 $Ax=0$ 有没有非零解（$r(A)<s$），解有多少看 $n-r(A)$。所以第二章的题，第一步几乎都是「写成矩阵、求秩」。`,
      root: "第二章 向量与线性方程组",
      go: "b1",
      branches: [
        { label: "2.1 向量及其线性相关性", go: "2.1", kids: [
          { label: "线性表示 ⇔ 方程组有解", go: "t1" },
          { label: "线性相关 ⇔ 齐次有非零解", go: "p1" },
          { label: "部分与整体 · 多数由少数表示", go: "t2" },
          { label: "极大无关组与秩", go: "t3" },
          { label: "向量组等价", go: "t4" }
        ] },
        { label: "2.2 向量空间", go: "2.2", kids: [
          { label: "基 · 维数 · 坐标（这一页不展开）", go: "2.2" }
        ] },
        { label: "2.3 线性方程组解的结构", go: "2.3", kids: [
          { label: "基础解系含 n − r 个解", go: "t6" },
          { label: "通解 = 特解 + 齐次通解", go: "t7" },
          { label: "AB = O：B 的列是解", go: "t8" },
          { label: "公共解", go: "t9" },
          { label: "判断是不是基础解系", go: "t14" }
        ] },
        { label: "证明题（期末必考）", go: "b4", kids: [
          { label: "定义法：设组合为零，左乘 A", go: "t10" },
          { label: "矩阵法：β = αK，看 |K|", go: "t11" },
          { label: "秩的证明", go: "t12" }
        ] }
      ]
    },

    /* 小节页顶部显示「章末同类」：小节号 → 本页题型号 */
    sectionLinks: {
      "2.1": ["t1", "t2", "t3", "t10"],
      "2.3": ["t7", "t9", "t14"]
    },

    blocks: [
      { id: "b1", name: "① 线性表示与线性相关" },
      { id: "b2", name: "② 秩与极大无关组" },
      { id: "b3", name: "③ 方程组解的结构" },
      { id: "b4", name: "④ 证明题" }
    ],

    framework: {
      title: "复习题2 的四个板块",
      main: R`四块都绕着「秩」转：①问能不能表示、相不相关，翻译成 $r(A)$ 与 $r(A,\beta)$、$r(A)$ 与向量个数比；②直接求秩、找极大无关组；③用 $n-r(A)$ 数基础解系，再按「特解 + 齐次通解」写通解；④证明题把①②③的结论倒过来用。期末大题最常见的是②的极大无关组（12 分）和④的线性无关证明（7–8 分）。`,
      nodes: [
        { id: "B1", go: "b1", col: 0, row: 0, kind: "build", label: "① 表示与相关", sub: R`$r(A)$ vs $r(A,\beta)$、vs 个数` },
        { id: "B2", go: "b2", col: 1, row: 0, kind: "map", label: "② 秩与极大无关组", sub: "行变换 · 看主元列" },
        { id: "B3", go: "b3", col: 0, row: 1, kind: "prop", label: "③ 解的结构", sub: R`$n-r$ 个 · 特解 + 齐次通解` },
        { id: "B4", go: "b4", col: 1, row: 1, kind: "func", label: "④ 证明题", sub: "定义法 · 矩阵法 · 秩" }
      ],
      edges: [
        { from: "B1", to: "B2", label: "相关 ⇔ 秩 < 个数" },
        { from: "B2", to: "B3", label: "n − r(A) 个解" },
        { from: "B1", to: "B3", label: "表示 ⇔ Ax = β 有解" },
        { from: "B1", to: "B4", label: "定义：系数全为 0" },
        { from: "B2", to: "B4", label: "r(AB) ≤ min" },
        { from: "B3", to: "B4", label: "基础解系无关" }
      ],
      keys: [
        { q: R`向量组 $\alpha_1,\cdots,\alpha_s$ 线性相关有哪些等价说法？`, a: R`存在不全为零的 $k_i$ 使 $\sum k_i\alpha_i=0$ $\Leftrightarrow$ $(\alpha_1,\cdots,\alpha_s)x=0$ 有非零解 $\Leftrightarrow$ $r(\alpha_1,\cdots,\alpha_s)<s$ $\Leftrightarrow$（$s\geqslant2$）其中某个向量能由其余向量表示；$n$ 个 $n$ 维向量时 $\Leftrightarrow$ 行列式为 0（李永乐 定理3.1、推论1 p70，定理3.5 p79）。` },
        { q: R`$\beta$ 能由 $\alpha_1,\cdots,\alpha_s$ 线性表示，怎么判定？`, a: R`$\Leftrightarrow$ $(\alpha_1,\cdots,\alpha_s)x=\beta$ 有解 $\Leftrightarrow$ $r(\alpha_1,\cdots,\alpha_s)=r(\alpha_1,\cdots,\alpha_s,\beta)$；若 $\alpha_i$ 无关而加上 $\beta$ 后相关，则表示法唯一（李永乐 定理3.4、3.6 p79）。` },
        { q: R`怎样求极大无关组并表示其余向量？`, a: R`向量按列排成矩阵，只做初等行变换化成行最简形；主元所在的列对应的原向量就是一个极大无关组，非主元列里的数就是表示系数（行变换不改变列向量之间的线性关系）。` },
        { q: R`方程组的解有什么结构？`, a: R`$Ax=0$ 的基础解系含 $n-r(A)$ 个解；$Ax=b$ 的通解 = 一个特解 + $Ax=0$ 的通解；两个 $Ax=b$ 的解相减是 $Ax=0$ 的解，$\sum k_i\eta_i$ 是 $Ax=b$ 的解 $\Leftrightarrow\sum k_i=1$（李永乐 定理4.4、4.6、4.7 p102）。` },
        { q: R`证明一组向量线性无关有哪几种办法？`, a: R`①定义法：设 $\sum k_i\beta_i=0$，用条件（左乘 $A$、重组成原来的无关组）推出 $k_i$ 全为 0；②矩阵法：$(\beta_1,\cdots,\beta_s)=(\alpha_1,\cdots,\alpha_s)K$，$\alpha$ 无关时看 $|K|\neq0$；③秩：证 $r(\beta_1,\cdots,\beta_s)=s$；④反证（李永乐 p73）。` }
      ]
    },

    points: [
      {
        group: "① 线性表示与线性相关",
        items: [
          {
            id: "p1", kind: "结论", name: "线性相关的四种说法", page: "李永乐 定理3.1、推论1–2 p70；定理3.5 p79",
            body: R`$\alpha_1,\cdots,\alpha_s$ 线性相关 $\Leftrightarrow$ ==$(\alpha_1,\cdots,\alpha_s)x=0$ 有非零解== $\Leftrightarrow$ ==$r(\alpha_1,\cdots,\alpha_s)<s$== $\Leftrightarrow$（$s\geqslant2$）至少有一个向量能由其余向量线性表示。$n$ 个 $n$ 维向量相关 $\Leftrightarrow$ ==$|\alpha_1,\cdots,\alpha_n|=0$==；$n+1$ 个 $n$ 维向量一定相关。`,
            notes: [R`!!「某一个能由其余表示」不是「每一个都能由其余表示」!!：$(1,0),(2,0),(0,1)$ 相关，但 $(0,1)$ 不能由前两个表示`, R`单个向量相关 $\Leftrightarrow$ 它是零向量；含零向量的组一定相关`],
            quiz: R`$(1,1,0)^{\mathrm T},(1,3,-1)^{\mathrm T},(5,3,t)^{\mathrm T}$ 线性相关，$t=$？`
          },
          {
            id: "p2", kind: "结论", name: "部分与整体、延伸与缩短", page: "李永乐 定理3.2 p70、定理3.3 p71",
            body: R`==部分相关 $\Rightarrow$ 整体相关==，等价地 ==整体无关 $\Rightarrow$ 部分无关==；==无关组每个向量添分量（延伸）仍无关==，相关组去掉分量（缩短）仍相关。四条的逆命题都不成立。`,
            notes: [R`记法：相关是「有多余」，加向量只会更多余；无关是「没多余」，加分量只会更不容易凑成零`],
            quiz: R`$\alpha_1,\alpha_2,\alpha_3$ 无关，$\alpha_1,\alpha_2$ 一定无关吗？反过来呢？`
          },
          {
            id: "p3", kind: "结论", name: "线性表示的三条定理", page: "李永乐 定理3.4、3.6、3.7 p79",
            body: R`① $\beta$ 能由 $\alpha_1,\cdots,\alpha_s$ 表示 $\Leftrightarrow$ ==$r(\alpha_1,\cdots,\alpha_s)=r(\alpha_1,\cdots,\alpha_s,\beta)$==；② ==$\alpha$ 组无关、加上 $\beta$ 后相关 $\Rightarrow$ $\beta$ 能由 $\alpha$ 组表示且表示法唯一==；③ ==多数向量由少数向量表示，多数向量必相关==（$s$ 个能由 $t$ 个表示且 $s>t$ $\Rightarrow$ 那 $s$ 个相关）。`,
            notes: [R`②是选择题和证明题里用得最多的一条：先找一个无关组，再看加进去的向量`, R`③的推论：无关组能由 $t$ 个向量表示，则个数 $\leqslant t$`],
            quiz: R`$\alpha,\beta,\gamma$ 无关，$\alpha,\beta,\delta$ 相关，$\delta$ 能由谁表示？`
          }
        ]
      },
      {
        group: "② 秩与极大无关组",
        items: [
          {
            id: "p4", kind: "方法", name: "行变换不改变列向量之间的线性关系", page: "李永乐 定理3.9 p87；例3.17 p84",
            body: R`矩阵 $A$ 经==初等行变换==化为 $B$，则 $A$ 的列向量与 $B$ 的列向量有==相同的线性关系==（$Ax=0$ 与 $Bx=0$ 同解）。所以把向量按列排好、化成行最简形，主元列就是极大无关组，非主元列的数就是表示系数；==$r(A)=A$ 的列秩 $=A$ 的行秩==。`,
            notes: [R`!!只能做行变换!!：做了列变换，列向量之间的关系就变了`, R`给的是行向量，先转置成列再排`],
            quiz: R`为什么求极大无关组时不能做列变换？`
          },
          {
            id: "p5", kind: "结论", name: "向量组等价的判定", page: "李永乐 定理3.8 p84、「向量组等价」p86",
            body: R`(I)(II) 等价 $\Leftrightarrow$ ==$r(\mathrm I)=r(\mathrm{II})=r(\mathrm I,\mathrm{II})$==；也 $\Leftrightarrow$ $r(\mathrm I)=r(\mathrm{II})$ 且 (I) 能由 (II) 表示。(I) 能由 (II) 表示 $\Rightarrow$ $r(\mathrm I)\leqslant r(\mathrm{II})$。`,
            notes: [R`!!秩相等不等于等价!!：$(1,0)^{\mathrm T}$ 和 $(0,1)^{\mathrm T}$ 秩都是 1，但不等价`],
            quiz: R`两个向量组秩相等，它们一定等价吗？还要补什么？`
          },
          {
            id: "p6", kind: "公式", name: "秩的常用不等式", page: "李永乐 p73、例3.20 p87、例3.21 p88",
            body: R`==$r(AB)\leqslant\min\{r(A),r(B)\}$==；$A$ 列满秩（或可逆）时 $r(AB)=r(B)$；==$A_{m\times n}B_{n\times s}=O\Rightarrow r(A)+r(B)\leqslant n$==；$r(A+B)\leqslant r(A)+r(B)$；$r(A)=r(A^{\mathrm T})$。`,
            notes: [R`$AB=O$ 的那条来自：$B$ 的每一列都是 $Ax=0$ 的解，个数受 $n-r(A)$ 限制`],
            quiz: R`$A,B$ 都是 $n$ 阶非零矩阵且 $AB=O$，$r(A)$ 可能等于 $n$ 吗？`
          }
        ]
      },
      {
        group: "③ 方程组解的结构",
        items: [
          {
            id: "p7", kind: "结论", name: "基础解系与 n − r(A)", page: "李永乐 定义4.2 p101、定理4.4 p102",
            body: R`$\eta_1,\cdots,\eta_t$ 是 $Ax=0$ 的基础解系：==都是解、线性无关、任一解都能由它们表示==。$A$ 是 $m\times n$ 矩阵时，基础解系含 ==$n-r(A)$ 个解==（$n$ 是未知数个数，即列数）。`,
            notes: [R`所以「是不是基础解系」只要验三件事：是解、无关、个数 $=n-r(A)$`, R`!!$n$ 是列数，不是行数!!：$A^{\mathrm T}y=0$ 的未知数个数是 $A$ 的行数`],
            quiz: R`$A$ 为 $s\times n$、$r(A)=r$，$A^{\mathrm T}y=0$ 的基础解系有几个解？`
          },
          {
            id: "p8", kind: "结论", name: "非齐次方程组解的性质和结构", page: "李永乐 定理4.5–4.7 p102",
            body: R`==两个 $Ax=b$ 的解之差是 $Ax=0$ 的解==；$Ax=b$ 的解 + $Ax=0$ 的解仍是 $Ax=b$ 的解；$\eta_1,\cdots,\eta_s$ 是 $Ax=b$ 的解时，==$\sum k_i\eta_i$ 是 $Ax=b$ 的解 $\Leftrightarrow\sum k_i=1$==，是 $Ax=0$ 的解 $\Leftrightarrow\sum k_i=0$。通解 $=$ ==一个特解 + 导出组的通解==。`,
            notes: [R`有解判定：$r(A)=r(A,b)$；$=n$ 唯一，$<n$ 无穷多（李永乐 定理4.5 p102）`],
            quiz: R`$\eta_1,\eta_2,\eta_3$ 是 $Ax=b$ 的解，$3\eta_2-2\eta_3$ 是谁的解？`
          },
          {
            id: "p9", kind: "方法", name: "公共解的三种求法", page: "李永乐 「公共解」p116",
            body: R`① 两个方程组都给出：==联立 $\begin{pmatrix}A\\B\end{pmatrix}x=0$== 求解；② 都只给基础解系：设 $k_1\alpha_1+\cdots=l_1\beta_1+\cdots$，解出系数；③ ==一个给方程、一个给通解：把通解代入方程==，求出系数满足的关系。`,
            notes: [R`有非零公共解 $\Leftrightarrow r\begin{pmatrix}A\\B\end{pmatrix}<n$`],
            quiz: R`(I) 给的是方程组，(II) 给的是通解，最省事的做法是什么？`
          }
        ]
      }
    ],

    types: [
      /* ---------- ① 线性表示与线性相关 ---------- */
      {
        id: "t1", block: "b1", level: "期末", exam: "5/10", examNote: "填空：含参相关求参数或写表示式",
        name: "具体向量：判相关、求表示式",
        signal: R`给出==具体坐标==的向量，问「线性相关吗 / 求参数使相关 / 把 $\gamma$ 表示成 $\alpha,\beta$ 的组合」`,
        example: { q: R`已知向量 $\alpha=(1,1)^{\mathrm T}$，$\beta=(-1,1)^{\mathrm T}$，$\gamma=(5,1)^{\mathrm T}$，将 $\gamma$ 表示成 $\alpha,\beta$ 的线性组合，则表达式为 ____。`, src: "教材 复习题2 第1(1)题（p78）" },
        idea: {
          key: R`==表示 = 解方程组 $(\alpha_1,\cdots,\alpha_s)x=\beta$==；==相关 = 齐次方程组有非零解==，$n$ 个 $n$ 维向量直接看行列式是否为 0。`,
          how: [R`++向量按列排成矩阵++（表示问题再拼上 $\beta$）`, R`++方阵先算行列式++：$=0$ 相关，$\neq0$ 无关且表示唯一`, R`++不是方阵就做行变换++，比秩或读出解`],
          refs: [
            { src: "李永乐 定理3.4 p79", text: R`向量 $\beta$ 可由向量组 $\alpha_1,\alpha_2,\cdots,\alpha_s$ 线性表出 $\Leftrightarrow$ 非齐次线性方程组 $[\alpha_1,\alpha_2,\cdots,\alpha_s]x=\beta$ 有解` },
            { src: "李永乐 定理3.1 推论1 p70", text: R`$n$ 个 $n$ 维向量 $\alpha_1,\alpha_2,\cdots,\alpha_n$ 线性相关的充分必要条件是行列式 $|\alpha_1,\alpha_2,\cdots,\alpha_n|=0$` }
          ]
        },
        think: R`题目只是把「解方程组」换了个说法：设 $\gamma=x\alpha+y\beta$，按分量写出就是一个二元方程组`,
        first: R`设 $\gamma=x\alpha+y\beta$，按分量列方程`,
        steps: [
          R`++列方程++：$x(1,1)^{\mathrm T}+y(-1,1)^{\mathrm T}=(5,1)^{\mathrm T}$，即 $x-y=5$，$x+y=1$（定义：线性组合按分量相加）`,
          R`++解方程++：两式相加 $2x=6$，$x=3$；代回 $y=-2$；系数行列式 $\begin{vmatrix}1&-1\\1&1\end{vmatrix}=2\neq0$，所以解唯一`,
          R`++写答案++：$\gamma=3\alpha-2\beta$；代回检查 $3(1,1)+(-2)(-1,1)=(5,1)$ ✓`
        ],
        pitfall: R`!!把向量按行排、再做列变换!!，表示系数会乱；!!求出参数后不代回检查!!`,
        practice: R`教材 复习题2 第1(1)题（p78）；李永乐 例3.2、3.3（p71–72）、例3.12（p79）；期末同类：22秋A 填空(4)、23春A 填空8、24春A 填空6`
      },
      {
        id: "t2", block: "b1", level: "期末", exam: "3/10", examNote: "选择题",
        name: "抽象向量组：相关性与能否表示（选择题）",
        signal: R`没有坐标，只给「某组无关、某组相关、$\beta$ 能 / 不能由谁表示」，问哪个结论一定成立`,
        example: { q: R`向量组 $\alpha,\beta,\gamma$ 线性无关，$\alpha,\beta,\delta$ 线性相关，则 (　) (A) $\alpha$ 必可由 $\beta,\gamma,\delta$ 线性表示　(B) $\beta$ 必不可由 $\alpha,\gamma,\delta$ 线性表示　(C) $\delta$ 必可由 $\alpha,\beta,\gamma$ 线性表示　(D) $\delta$ 必不可由 $\alpha,\beta,\gamma$ 线性表示`, src: "教材 复习题2 第2(5)题（p79）" },
        idea: {
          key: R`==先找一个无关组，再看加进来的向量==：无关组 + 新向量变相关 $\Rightarrow$ 新向量能由无关组唯一表示；「必不可」的选项==用一个特例（比如令 $\delta=\beta$）就能排除==。`,
          how: [R`++从条件里找出无关的部分组++（整体无关则部分无关）`, R`++用定理 3.6++：无关组加一个向量后相关，这个向量能由无关组表示`, R`++「能由更少的向量表示」再扩充到更多向量++也能表示（多出的系数取 0）`, R`++对「必」字选项举特例++排除`],
          refs: [
            { src: "李永乐 定理3.6 p79", text: R`如果 $\alpha_1,\alpha_2,\cdots,\alpha_s$ 线性无关，$\alpha_1,\alpha_2,\cdots,\alpha_s,\beta$ 线性相关，则 $\beta$ 可由 $\alpha_1,\alpha_2,\cdots,\alpha_s$ 线性表出，且表示法唯一` },
            { src: "李永乐 例3.16 p83", text: R`此时必有 $l_m\neq0$，否则 $\beta$ 可以由 $\alpha_1,\cdots,\alpha_{m-1}$ 线性表出，与已知矛盾` }
          ]
        },
        think: R`$\alpha,\beta,\gamma$ 无关 $\Rightarrow$ 部分组 $\alpha,\beta$ 无关；再加 $\delta$ 变相关，于是 $\delta$ 能由 $\alpha,\beta$ 表示，当然也能由 $\alpha,\beta,\gamma$ 表示`,
        first: R`由整体无关得 $\alpha,\beta$ 无关`,
        steps: [
          R`++找无关组++：$\alpha,\beta,\gamma$ 无关，所以部分组 $\alpha,\beta$ 无关（整体无关 $\Rightarrow$ 部分无关）`,
          R`++用定理 3.6++：$\alpha,\beta$ 无关，$\alpha,\beta,\delta$ 相关，所以 $\delta=l_1\alpha+l_2\beta$`,
          R`++扩充++：$\delta=l_1\alpha+l_2\beta+0\cdot\gamma$，能由 $\alpha,\beta,\gamma$ 表示，选 (C)，(D) 同时被否定`,
          R`++排除 (A)(B)++：取 $\delta=\beta$（满足 $\alpha,\beta,\delta$ 相关），则 $\beta,\gamma,\delta$ 实际只有 $\beta,\gamma$，$\alpha$ 不能由它们表示（否则 $\alpha,\beta,\gamma$ 相关），(A) 错；而 $\beta=\delta$ 能由 $\alpha,\gamma,\delta$ 表示，(B) 错`
        ],
        pitfall: R`!!把「某一个能由其余表示」当成「指定的那一个能表示」!!；!!看到「必」不举特例!!`,
        practice: R`教材 复习题2 第2(3)(4)(5)(6)题（p79）；李永乐 例3.14、3.15（p82）、例3.16（p83）；期末同类：22秋A 选择(4)、23秋A 选择4（同李永乐 例3.15）、25秋B 选择10`
      },

      /* ---------- ② 秩与极大无关组 ---------- */
      {
        id: "t3", block: "b2", level: "期末", exam: "8/10", examNote: "12 分大题",
        name: "求秩、极大无关组，并表示其余向量",
        signal: R`给出一组具体向量，问==秩、一个极大无关组，并把其余向量用它表示==`,
        example: { q: R`设向量组 $\alpha_1=(1,-1,2,4)$，$\alpha_2=(0,3,1,2)$，$\alpha_3=(3,0,7,14)$，$\alpha_4=(1,-2,2,0)$，$\alpha_5=(2,1,5,10)$，求它的秩、一个极大无关组，并把其余向量用它表示（教材原题是选择题，问极大无关组是 $\alpha_1,\alpha_2,\alpha_3$ / $\alpha_1,\alpha_2,\alpha_4$ / $\alpha_1,\alpha_2,\alpha_5$ / $\alpha_1,\alpha_2,\alpha_4,\alpha_5$ 中的哪个）。`, src: "教材 复习题2 第2(2)题（p78），按期末大题问法改写" },
        idea: {
          key: R`==按列排、只做行变换、化到行最简形==：主元列对应的原向量是极大无关组，非主元列直接读出表示系数。`,
          how: [R`++把向量转成列向量，排成矩阵 $A$++`, R`++只做初等行变换++，化成行最简形（主元为 1、主元列其余为 0）`, R`++数主元个数++ = 秩；++主元列++对应的原向量 = 极大无关组`, R`++读非主元列++：第 $j$ 列的数就是 $\alpha_j$ 关于极大无关组的系数`],
          refs: [
            { src: "李永乐 定理3.9 p87", text: R`如果 $r(A)=r$，则 $A$ 中有 $r$ 个线性无关的列向量，而其他列向量都是这 $r$ 个线性无关列向量的线性组合，也就是 $r(A)=A$ 的列秩` },
            { src: "李永乐 例3.17 p84", text: R`求向量组 $\alpha_1,\alpha_2,\alpha_3,\alpha_4$ 的秩，求其一个极大线性无关组，并将其余向量用该极大线性无关组线性表出` }
          ]
        },
        think: R`行变换把 $A$ 变成 $B$ 时，$Ax=0$ 与 $Bx=0$ 同解，所以列之间的线性关系不变；在行最简形里关系一眼能读出来，再搬回原向量`,
        first: R`把 5 个行向量转置成列，排成 $4\times5$ 矩阵`,
        steps: [
          R`++排矩阵++：$A=(\alpha_1^{\mathrm T},\cdots,\alpha_5^{\mathrm T})=\begin{pmatrix}1&0&3&1&2\\-1&3&0&-2&1\\2&1&7&2&5\\4&2&14&0&10\end{pmatrix}$`,
          R`++行变换++：$r_2+r_1$，$r_3-2r_1$，$r_4-4r_1$ 得第 1 列以下全 0；再用第 2 行消去其余，化成行最简形 $\begin{pmatrix}1&0&3&0&2\\0&1&1&0&1\\0&0&0&1&0\\0&0&0&0&0\end{pmatrix}$（已用代码验算）`,
          R`++读秩和极大无关组++：主元在第 1、2、4 列，所以秩为 3，$\alpha_1,\alpha_2,\alpha_4$ 是一个极大无关组（行变换不改变列的线性关系）`,
          R`++读表示式++：第 3 列 $(3,1,0)$ 给出 $\alpha_3=3\alpha_1+\alpha_2$；第 5 列 $(2,1,0)$ 给出 $\alpha_5=2\alpha_1+\alpha_2$。选择题选 (B)；(A)(C) 各含一个可表示的向量，秩只有 2`
        ],
        pitfall: R`!!做了列变换!!；!!写成行最简形里的向量当极大无关组!!（要写原向量 $\alpha_1,\alpha_2,\alpha_4$）；!!化到阶梯形就停,表示系数读不出!!`,
        practice: R`教材 复习题2 第2(2)题（p78）；李永乐 例3.17（p84）、例3.18（p85）；期末原题：24春A 第12题（同一组向量，只把 $\alpha_5$ 换成 $(1,3,3,10)^{\mathrm T}$）、23秋A 第13题、22秋A 第四题、25秋A 第13题`
      },
      {
        id: "t4", block: "b2", level: "期末",
        name: "含参数的两个向量组等价，求参数并写表示式",
        signal: R`两组含参数的向量，「==等价==」「能互相表示」「能由 (II) 表示但 (II) 不能由 (I) 表示」，求参数`,
        example: { q: R`已知向量组 (I) $\alpha_1=(1,1,4)^{\mathrm T}$，$\alpha_2=(1,0,4)^{\mathrm T}$，$\alpha_3=(1,2,a^2+3)^{\mathrm T}$；(II) $\beta_1=(1,1,a+3)^{\mathrm T}$，$\beta_2=(0,2,1-a)^{\mathrm T}$，$\beta_3=(1,3,a^2+3)^{\mathrm T}$。若 (I) 和 (II) 等价，求 $a$ 值，并将 $\beta_3$ 用 $\alpha_1,\alpha_2,\alpha_3$ 表示出来。`, src: "教材 复习题2 第3(1)题（p80）" },
        idea: {
          key: R`==等价 $\Leftrightarrow r(\mathrm I)=r(\mathrm{II})=r(\mathrm I,\mathrm{II})$==。三维三个向量先算两个行列式，找出「掉秩」的参数值，==每个值单独代回比秩==。`,
          how: [R`++算 $|\alpha_1,\alpha_2,\alpha_3|$ 和 $|\beta_1,\beta_2,\beta_3|$++，找使它们为 0 的参数`, R`++两个行列式都不为 0++：两组都是 $\mathbb R^3$ 的基，一定等价`, R`++逐个代入掉秩的参数++，比较 $r(\mathrm I)$、$r(\mathrm{II})$、$r(\mathrm I,\mathrm{II})$`, R`++对 $(\alpha_1,\alpha_2,\alpha_3\mid\beta_3)$ 做行变换++，写表示式（无穷多种时写通式）`],
          refs: [
            { src: "李永乐 「向量组等价」p86", text: R`$r(\mathrm I)=r(\mathrm{II})=r(\mathrm I,\mathrm{II})\Leftrightarrow$ 向量组(I)(II)等价` },
            { src: "李永乐 例3.13 p80", text: R`确定常数 $a$，使向量组 $\alpha_1,\alpha_2,\alpha_3$ 可由向量组 $\beta_1,\beta_2,\beta_3$ 线性表示，但向量组 $\beta_1,\beta_2,\beta_3$ 不能由向量组 $\alpha_1,\alpha_2,\alpha_3$ 线性表示` }
          ]
        },
        think: R`两组都是 3 个三维向量：行列式都不为 0 时两组都能张成整个 $\mathbb R^3$，自然等价；麻烦只在行列式为 0 的那几个 $a$，要一个个验`,
        first: R`算两个行列式：$|\alpha_1,\alpha_2,\alpha_3|=1-a^2$，$|\beta_1,\beta_2,\beta_3|=2(a^2-1)$`,
        steps: [
          R`++算行列式++：$|\alpha_1,\alpha_2,\alpha_3|=\begin{vmatrix}1&1&1\\1&0&2\\4&4&a^2+3\end{vmatrix}=1-a^2$，$|\beta_1,\beta_2,\beta_3|=2(a-1)(a+1)$（已用代码验算）`,
          R`++$a\neq\pm1$++：两个行列式都不为 0，$r(\mathrm I)=r(\mathrm{II})=r(\mathrm I,\mathrm{II})=3$，等价`,
          R`++$a=1$++：代入得 $r(\mathrm I)=r(\mathrm{II})=r(\mathrm I,\mathrm{II})=2$（已用代码验算），等价`,
          R`++$a=-1$++：$r(\mathrm I)=r(\mathrm{II})=2$，但 $r(\mathrm I,\mathrm{II})=3$，不等价。所以 ==$a\neq-1$==`,
          R`++$a\neq\pm1$ 时写表示式++：解 $(\alpha_1,\alpha_2,\alpha_3)x=\beta_3$ 得唯一解 $x=(1,-1,1)^{\mathrm T}$，即 $\beta_3=\alpha_1-\alpha_2+\alpha_3$`,
          R`++$a=1$ 时写表示式++：方程组有无穷多解 $x=(3-2k,\ k-2,\ k)^{\mathrm T}$，即 $\beta_3=(3-2k)\alpha_1+(k-2)\alpha_2+k\alpha_3$，$k$ 任意（已用代码验算）`
        ],
        pitfall: R`!!只说「行列式不为 0」就结束!!，漏掉 $a=1$ 也等价；!!$a=1$ 时还写唯一的表示式!!`,
        practice: R`教材 复习题2 第3(1)题（p80）；李永乐 例3.13（p80）、例3.19（p86）`
      },
      {
        id: "t5", block: "b2", level: "期末",
        name: "「主对角一个数、其余另一个数」矩阵的秩",
        signal: R`$n$ 阶矩阵主对角元全是 $1$（或 $1+a$）、其余全是 $a$（或各列成比例加 $a$），给出秩或相关性，求参数`,
        example: { q: R`设 $n\ (n\geqslant3)$ 阶方阵 $A$ 的主对角线上元素均为 1，其他元素均为 $a$，若 $r(A)=n-1$，则 $a$ 必为 (　) (A) $1$　(B) $\frac1{1-n}$　(C) $-1$　(D) $\frac1{n-1}$`, src: "教材 复习题2 第2(1)题（p78）" },
        idea: {
          key: R`==各行加到第一行，提出公因子==：$|A|=[1+(n-1)a](1-a)^{n-1}$。$r(A)=n-1$ 要 ==$|A|=0$ 且 $A$ 不能「掉得太多」==：$a=1$ 时秩只有 1。`,
          how: [R`++用「行和相等」算行列式++：所有列加到第 1 列，提出 $1+(n-1)a$，再各行减第 1 行`, R`++令 $|A|=0$++，得候选值`, R`++每个候选值代回算秩++，留下秩恰为 $n-1$ 的`],
          refs: [
            { src: "李永乐 例4.2 p104", text: R`由于系数行列式 $|A|=a^{n-1}\left[a+\frac12(n+1)n\right]$，故 $Ax=0$ 有非零解 $\Leftrightarrow|A|=0\Leftrightarrow a=0$ 或 $a=-\frac12(n+1)n$，再分别讨论求解` }
          ]
        },
        think: R`秩比 $n$ 少 1，行列式必须为 0；但行列式为 0 的值有两个，$a=1$ 时 $A$ 是全 1 矩阵，秩是 1，不是 $n-1$`,
        first: R`算 $|A|$：每行元素之和都是 $1+(n-1)a$`,
        steps: [
          R`++算行列式++：把第 2–$n$ 列都加到第 1 列，第 1 列全是 $1+(n-1)a$，提出来后各行减第 1 行，得上三角，$|A|=[1+(n-1)a](1-a)^{n-1}$（$n=4$ 时已用代码验算）`,
          R`++秩为 $n-1$ 要求 $|A|=0$++：$a=1$ 或 $a=\frac1{1-n}$`,
          R`++代回检查++：$a=1$ 时 $A$ 的每个元素都是 1，$r(A)=1<n-1$（$n\geqslant3$），舍去；$a=\frac1{1-n}$ 时左上角 $n-1$ 阶子式 $=[1+(n-2)a](1-a)^{n-2}\neq0$，秩恰为 $n-1$`,
          R`++选 (B)++`
        ],
        pitfall: R`!!$|A|=0$ 的两个根都选!!；!!记成 $\frac1{n-1}$!!（符号错）`,
        practice: R`教材 复习题2 第2(1)题（p78）；李永乐 例4.2（p103–104）；期末同类：25秋B 第13题（$\alpha_k$ 各分量加 $a$，求 $a$ 使相关并求极大无关组）`
      },

      /* ---------- ③ 方程组解的结构 ---------- */
      {
        id: "t6", block: "b3", level: "期末",
        name: "解的判定与基础解系个数（概念选择、填空）",
        signal: R`问「有解 / 唯一解 / 无穷多解 / 只有零解」的充要条件，或问基础解系有几个向量`,
        example: { q: R`非齐次线性方程组 $Ax=b$ 中未知量个数为 $n$，方程个数为 $m$，$r(A)=r$，则 (　) (A) $r=m$ 时必有解　(B) $r=n$ 时有唯一解　(C) $m=n$ 时有唯一解　(D) $r<n$ 时有无穷多解`, src: "教材 复习题2 第2(10)题（p80）" },
        idea: {
          key: R`==$Ax=b$ 有没有解只看 $r(A)$ 与 $r(A,b)$==；$Ax=0$ 的信息（只有零解 / 有非零解）==只能说明「有解时唯一还是无穷多」==。基础解系个数 $=$ 未知数个数 $-$ 秩。`,
          how: [R`++有解++：$r(A)=r(A,b)$；$r(A)=m$（行满秩）时 $r(A,b)$ 也只能是 $m$，必有解`, R`++有解之后++：$r=n$ 唯一，$r<n$ 无穷多`, R`++齐次++：$Ax=0$ 只有零解 $\Leftrightarrow r(A)=n\Leftrightarrow A$ 的列向量线性无关`, R`++数基础解系++：$n-r(A)$，$n$ 是这个方程组的未知数个数`],
          refs: [
            { src: "李永乐 定理4.5 p102", text: R`非齐次线性方程组 $Ax=b$ 有解的充分必要条件是其系数矩阵和增广矩阵的秩相等，即 $r(A)=r(\overline A)$` },
            { src: "李永乐 定理4.4 p102", text: R`设齐次线性方程组(4.2)系数矩阵的秩 $r(A)=r<n$，则 $Ax=0$ 的基础解系由 $n-r(A)$ 个线性无关的解向量所构成` }
          ]
        },
        think: R`(B)(C)(D) 都只说了 $A$，没保证 $b$ 在 $A$ 的列空间里，可能无解；(A) 行满秩时增广矩阵仍只有 $m$ 行，秩不会再增加`,
        first: R`先看哪个选项保证了 $r(A)=r(A,b)$`,
        steps: [
          R`++看 (A)++：$r(A)=m$，而 $(A,b)$ 只有 $m$ 行，$m=r(A)\leqslant r(A,b)\leqslant m$，所以 $r(A,b)=r(A)$，必有解（有解判定定理）`,
          R`++排除 (B)(D)++：只知道 $r(A)$，$r(A,b)$ 可能比它大 1，可能无解；例如 $\begin{pmatrix}1\\0\end{pmatrix}x=\begin{pmatrix}0\\1\end{pmatrix}$，$r=n=1$ 但无解`,
          R`++排除 (C)++：方阵也可能 $|A|=0$，例如 $\begin{pmatrix}1&1\\1&1\end{pmatrix}x=\begin{pmatrix}0\\1\end{pmatrix}$ 无解`,
          R`++选 (A)++`
        ],
        pitfall: R`!!由「$Ax=0$ 只有零解」推出「$Ax=b$ 有唯一解」!!（可能无解）；!!数 $A^{\mathrm T}y=0$ 的基础解系时还用 $n$!!`,
        practice: R`教材 复习题2 第1(4)题（p78）、第2(8)(9)(10)题（p79–80）；李永乐 例4.11（p114）、例4.12、4.13（p115）`
      },
      {
        id: "t7", block: "b3", level: "期末", exam: "7/10", examNote: "填空、选择 5–6 分",
        name: "由秩和几个解写通解（抽象方程组）",
        signal: R`不给方程组，只给 ==$r(A)$ 和 $Ax=b$ 的几个解（或解的组合）==，求通解`,
        example: { q: R`设 $A$ 是一个 $3\times4$ 矩阵，其秩 $r(A)=2$，方程组 $Ax=b$ 有三个特解 $\alpha=(1,1,1,1)^{\mathrm T}$，$\beta=(1,2,3,4)^{\mathrm T}$，$\gamma=(1,-1,-2,-3)^{\mathrm T}$，则其通解为 ____。`, src: "教材 复习题2 第1(5)题（p78）" },
        idea: {
          key: R`三步：==$n-r(A)$ 定个数==；==解的差（系数和为 0 的组合）给齐次解==，==系数和为 1 的组合给特解==；最后验齐次解线性无关。`,
          how: [R`++算 $n-r(A)$++，确定通解里有几个任意常数`, R`++凑齐次解++：两个 $Ax=b$ 的解相减，或任何系数和为 0 的组合`, R`++凑特解++：直接用一个已知解，或系数和为 1 的组合；给的是 $A(\cdot)=kb$ 时除以 $k$`, R`++检查齐次解个数够、线性无关++，写通解`],
          refs: [
            { src: "李永乐 定理4.6 p102", text: R`如果 $\alpha,\beta$ 是线性方程组 $Ax=b$ 的两个解，则 $\alpha-\beta$ 是导出组 $Ax=0$ 的解` },
            { src: "李永乐 例4.8 p111", text: R`由于 $n-r(A)=4-3=1$，故方程组通解形式为 $\alpha+k\eta$` }
          ]
        },
        think: R`$n=4$，$r=2$，齐次部分要 2 个无关解；三个特解两两相减正好给出两个，再挑一个已知解当特解`,
        first: R`算 $n-r(A)=4-2=2$`,
        steps: [
          R`++定个数++：未知数 $n=4$（$A$ 有 4 列），$n-r(A)=2$，导出组的基础解系含 2 个解（定理 4.4）`,
          R`++凑齐次解++：$\beta-\alpha=(0,1,2,3)^{\mathrm T}$，$\gamma-\alpha=(0,-2,-3,-4)^{\mathrm T}$ 都是 $Ax=0$ 的解（定理 4.6：两个解之差是导出组的解）`,
          R`++验无关++：两个向量不成比例（第 2、3 分量之比 $1:2$ 与 $-2:-3$ 不同），线性无关，所以是基础解系`,
          R`++写通解++：$x=(1,1,1,1)^{\mathrm T}+k_1(0,1,2,3)^{\mathrm T}+k_2(0,-2,-3,-4)^{\mathrm T}$，$k_1,k_2$ 任意（定理 4.7）`
        ],
        pitfall: R`!!把特解本身当成齐次解!!；!!$A(\eta_1+\eta_2)=2b$ 时直接把 $\eta_1+\eta_2$ 当特解!!（要除以 2）；!!不验无关就写两个任意常数!!`,
        practice: R`教材 复习题2 第1(2)(3)(5)题（p78）；李永乐 例4.8（p111）；期末原题：20秋A 第4题（与本题同型，$3\times4$、$r=2$、三个特解）、21秋A 第5题、22.5补考 第5题、22秋A 选择(2)、23秋A 选择5、24春A 填空9、25秋A 填空5`
      },
      {
        id: "t8", block: "b3", level: "期末",
        name: "AB = O 的两个用法：列是解，秩和 ≤ n",
        signal: R`条件里有 ==$AB=O$（或 $PQ=O$）且某个矩阵非零==，问另一个矩阵的秩、参数或 $|B|$`,
        example: { q: R`已知 $Q=\begin{pmatrix}1&2&3\\2&4&t\\3&6&9\end{pmatrix}$，$P$ 为三阶非零矩阵，且满足 $PQ=O$，则 (　) (A) $t=6$ 时 $r(P)=1$　(B) $t=6$ 时 $r(P)=2$　(C) $t\neq6$ 时 $r(P)=1$　(D) $t\neq6$ 时 $r(P)=2$`, src: "教材 复习题2 第2(12)题（p80）" },
        idea: {
          key: R`$A_{m\times n}B=O$ $\Rightarrow$ ==$B$ 的每一列都是 $Ax=0$ 的解== $\Rightarrow$ ==$r(A)+r(B)\leqslant n$==；再加上「非零矩阵秩 $\geqslant1$」两头夹。$B\neq O$ 还说明 $Ax=0$ 有非零解，方阵时 $|A|=0$。`,
          how: [R`++先求已知矩阵的秩++（含参就分情况）`, R`++用 $r(P)+r(Q)\leqslant3$ 得上界++`, R`++用 $P\neq O$ 得 $r(P)\geqslant1$++`, R`++上下界相等才能确定++；不相等的选项就是「不一定」`],
          refs: [
            { src: "李永乐 「线性无关的判定与证明」p73", text: R`若 $A$ 是 $m\times n$ 矩阵，$B$ 是 $n\times s$ 矩阵且 $AB=O$，则 $r(A)+r(B)\leqslant n$` }
          ]
        },
        think: R`$Q$ 的第 1、3 行成比例，第 2 行只有 $t=6$ 时才和它们成比例，所以 $r(Q)$ 是 1 或 2；再用秩和不超过 3 去夹 $r(P)$`,
        first: R`按 $t=6$ 和 $t\neq6$ 求 $r(Q)$`,
        steps: [
          R`++求 $r(Q)$++：第 1、3 行成比例；$t=6$ 时三行都成比例，$r(Q)=1$；$t\neq6$ 时前两行不成比例，$r(Q)=2$`,
          R`++$t\neq6$++：$r(P)\leqslant3-r(Q)=1$，又 $P\neq O$，$r(P)\geqslant1$，所以 $r(P)=1$，(C) 对`,
          R`++$t=6$++：只能得 $1\leqslant r(P)\leqslant2$，两种都可能（例如 $P$ 的行取 $(2,-1,0)$ 或再加一行 $(3,0,-1)$），所以 (A)(B) 都不一定`,
          R`++选 (C)++`
        ],
        pitfall: R`!!由 $AB=O$ 推出 $A=O$ 或 $B=O$!!；!!忘了用「非零矩阵秩至少为 1」!!，只得到上界`,
        practice: R`教材 复习题2 第2(7)(11)(12)题（p79–80）；李永乐 「线性无关的判定与证明」（p73）`
      },
      {
        id: "t9", block: "b3", level: "期末",
        name: "两个齐次方程组的公共解",
        signal: R`给出方程组 (I)，和 (II) 的方程或通解，问「==有没有非零公共解，求所有公共解==」`,
        example: { q: R`设 (I) 和 (II) 都是关于 4 个变量 $x_1,x_2,x_3,x_4$ 的齐次线性方程组，(I) 为 $\begin{cases}x_1+x_2=0\\x_2-x_4=0\end{cases}$，又已知 (II) 的通解为 $k_1(0,1,1,0)^{\mathrm T}+k_2(-1,2,2,1)^{\mathrm T}$。① 求方程组 (I) 的基础解系；② 问方程组 (I) 和 (II) 是否有非零公共解？若有则求出所有的公共解；若没有则说明理由。`, src: "教材 复习题2 第3(2)题（p80）" },
        idea: {
          key: R`==一个给方程、一个给通解：把通解代入方程==，求出 $k_1,k_2$ 要满足的关系，再代回通解。`,
          how: [R`++(I) 的基础解系++：选自由未知量，依次取单位向量`, R`++设公共解是 (II) 的通解++ $k_1\xi_1+k_2\xi_2$`, R`++代入 (I) 的方程++，得到关于 $k_1,k_2$ 的齐次方程组`, R`++解出 $k$ 的关系++，代回写出全部公共解；只有 $k=0$ 时就没有非零公共解`],
          refs: [
            { src: "李永乐 「公共解」p116", text: R`已知 (I) $Ax=0$，(II) 的基础解系 $\beta_1,\beta_2$。把 (II) 的通解 $k_1\beta_1+k_2\beta_2$ 代入 (I) 中，找出 $k_1,k_2$ 的约束条件` },
            { src: "李永乐 「公共解」p116", text: R`(I) 与 (II) 有非零公共解 $\Leftrightarrow\begin{bmatrix}A\\B\end{bmatrix}x=0$ 有非零解 $\Leftrightarrow r\begin{bmatrix}A\\B\end{bmatrix}<n$` }
          ]
        },
        think: R`公共解首先是 (II) 的解，所以一定长成 $k_1\xi_1+k_2\xi_2$；它还要满足 (I) 的两个方程，代进去就是对 $k_1,k_2$ 的限制`,
        first: R`把 (II) 的通解写成分量 $(-k_2,\ k_1+2k_2,\ k_1+2k_2,\ k_2)^{\mathrm T}$`,
        steps: [
          R`++① 求 (I) 的基础解系++：系数矩阵 $\begin{pmatrix}1&1&0&0\\0&1&0&-1\end{pmatrix}$ 秩为 2，$n-r=2$；取自由未知量 $x_3,x_4$，由 $x_2=x_4$，$x_1=-x_2=-x_4$：令 $(x_3,x_4)=(1,0)$ 得 $\xi_1=(0,0,1,0)^{\mathrm T}$，令 $(x_3,x_4)=(0,1)$ 得 $\xi_2=(-1,1,0,1)^{\mathrm T}$`,
          R`++② 写 (II) 的通解++：$x=k_1(0,1,1,0)^{\mathrm T}+k_2(-1,2,2,1)^{\mathrm T}=(-k_2,\ k_1+2k_2,\ k_1+2k_2,\ k_2)^{\mathrm T}$`,
          R`++代入 (I)++：$x_1+x_2=k_1+k_2=0$，$x_2-x_4=k_1+k_2=0$，两式都是 $k_1=-k_2$`,
          R`++代回++：令 $k_2=k$，$k_1=-k$，公共解 $x=k[(-1,2,2,1)^{\mathrm T}-(0,1,1,0)^{\mathrm T}]=k(-1,1,1,1)^{\mathrm T}$`,
          R`++结论++：有非零公共解，全部公共解为 $k(-1,1,1,1)^{\mathrm T}$，$k$ 任意；$k\neq0$ 时是非零公共解。检查：$(-1,1,1,1)$ 满足 (I) 的两个方程 ✓（已用代码验算）`
        ],
        pitfall: R`!!把 (I) 的基础解系和 (II) 的通解直接「取交集」比较向量!!；!!求出 $k_1=-k_2$ 后忘了代回通解!!`,
        practice: R`教材 复习题2 第3(2)题（p80）；李永乐 例4.14（p117）、例4.15（p117）`
      },
      {
        id: "t14", block: "b3", level: "期末",
        name: "判断一组向量是不是基础解系",
        signal: R`已知 $\xi_1,\cdots,\xi_t$ 是基础解系，问它们的组合 $\eta_1,\cdots,\eta_t$ 是不是基础解系`,
        example: { q: R`设 $\xi_1,\xi_2$ 是齐次线性方程组 $Ax=0$ 的基础解系，$\eta_1=\xi_1+\xi_2$，$\eta_2=\xi_1-\xi_2$。证明：$\eta_1,\eta_2$ 也是方程组 $Ax=0$ 的基础解系。`, src: "教材 习题2.3 第7题（p77）" },
        idea: {
          key: R`验三件事：==是解、线性无关、个数 $=n-r(A)$==。个数对了，「任一解都能表示」就不用再验。`,
          how: [R`++是解++：齐次解的线性组合仍是解`, R`++个数++：和原基础解系个数相同，就是 $n-r(A)$`, R`++无关++：写成 $(\eta_1,\eta_2)=(\xi_1,\xi_2)K$，看 $|K|\neq0$；或用定义`],
          refs: [
            { src: "李永乐 定义4.2 p101", text: R`向量组 $\eta_1,\eta_2,\cdots,\eta_t$ 称为齐次线性方程组 $Ax=0$ 的基础解系，如果 (1) 是 $Ax=0$ 的解；(2) 线性无关；(3) $Ax=0$ 的任一解都可由 $\eta_1,\eta_2,\cdots,\eta_t$ 线性表出` },
            { src: "李永乐 例4.3 p105", text: R`已知 $\eta_1,\eta_2$ 是 $Ax=0$ 的基础解系，则 $Ax=0$ 的基础解系可以是（判断哪组向量）` }
          ]
        },
        think: R`$n-r(A)=2$ 已由 $\xi_1,\xi_2$ 给定；$\eta_1,\eta_2$ 是 2 个解，只要无关就是 2 个无关解，自动成为基础解系`,
        first: R`写 $(\eta_1,\eta_2)=(\xi_1,\xi_2)\begin{pmatrix}1&1\\1&-1\end{pmatrix}$`,
        steps: [
          R`++是解++：$A\eta_1=A\xi_1+A\xi_2=0$，$A\eta_2=A\xi_1-A\xi_2=0$（齐次方程组解的线性组合仍是解）`,
          R`++无关++：$(\eta_1,\eta_2)=(\xi_1,\xi_2)K$，$K=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$，$|K|=-2\neq0$，$K$ 可逆，$r(\eta_1,\eta_2)=r(\xi_1,\xi_2)=2$，所以 $\eta_1,\eta_2$ 无关`,
          R`++个数++：$\xi_1,\xi_2$ 是基础解系，$n-r(A)=2$；$\eta_1,\eta_2$ 是 2 个无关解`,
          R`++结论++：$Ax=0$ 的解空间维数是 2，其中任意 2 个无关解都能表示全部解，所以 $\eta_1,\eta_2$ 是基础解系`
        ],
        pitfall: R`!!只验「是解」和「无关」，不说个数!!；!!个数对了但没验无关!!（如 $\xi_1+\xi_2,\ 2\xi_1+2\xi_2$）`,
        practice: R`教材 习题2.3 第7题（p77）；李永乐 例4.3（p105）`
      },
      {
        id: "t13", block: "b3", level: "期末", exam: "2/10", examNote: "选择题或大题的一问",
        name: "补充：Ax = 0 与 AᵀAx = 0 同解",
        signal: R`出现 ==$A^{\mathrm T}A$==，问 $Ax=0$ 与 $A^{\mathrm T}Ax=0$ 的关系、$r(A^{\mathrm T}A)$，或要解 $A^{\mathrm T}Ax=A^{\mathrm T}\beta$`,
        example: { q: R`设 $A$ 是 $m\times n$ 实矩阵，证明齐次线性方程组 (I) $A^{\mathrm T}Ax=0$ 与 (II) $Ax=0$ 同解，从而 $r(A^{\mathrm T}A)=r(A)$。`, src: "李永乐 例4.20（p122）" },
        idea: {
          key: R`同解 = ==互相包含==。(II)⊂(I) 直接左乘 $A^{\mathrm T}$；(I)⊂(II) ==左乘 $x^{\mathrm T}$，得 $(Ax)^{\mathrm T}(Ax)=0$，实向量长度为 0 就是零向量==。`,
          how: [R`++(II) 的解是 (I) 的解++：$Ax=0\Rightarrow A^{\mathrm T}Ax=0$`, R`++(I) 的解是 (II) 的解++：左乘 $x^{\mathrm T}$，得 $\|Ax\|^2=0$`, R`++同解 ⇒ 基础解系个数相同++：$n-r(A^{\mathrm T}A)=n-r(A)$`],
          refs: [
            { src: "李永乐 例4.20 p122", text: R`设 $A$ 是 $m\times n$ 阶矩阵，证明齐次线性方程组 (I) $A^{\mathrm T}Ax=0$ 与 (II) $Ax=0$ 同解` }
          ]
        },
        think: R`难的方向是 $A^{\mathrm T}Ax=0\Rightarrow Ax=0$：把 $Ax$ 看成一个向量 $y$，$x^{\mathrm T}A^{\mathrm T}Ax=y^{\mathrm T}y$ 是 $y$ 各分量的平方和`,
        first: R`设 $\alpha$ 是 (I) 的任一解，左乘 $\alpha^{\mathrm T}$`,
        steps: [
          R`++(II)⊂(I)++：若 $A\alpha=0$，则 $A^{\mathrm T}A\alpha=A^{\mathrm T}0=0$`,
          R`++(I)⊂(II)++：若 $A^{\mathrm T}A\alpha=0$，左乘 $\alpha^{\mathrm T}$ 得 $(A\alpha)^{\mathrm T}(A\alpha)=0$；记 $A\alpha=(b_1,\cdots,b_m)^{\mathrm T}$，则 $b_1^2+\cdots+b_m^2=0$，实数所以 $b_i$ 全为 0，$A\alpha=0$`,
          R`++同解++：两个解集互相包含，所以相等`,
          R`++秩++：同解则基础解系个数相同，$n-r(A^{\mathrm T}A)=n-r(A)$，$r(A^{\mathrm T}A)=r(A)$`
        ],
        pitfall: R`!!由 $A^{\mathrm T}A\alpha=0$ 直接「约掉 $A^{\mathrm T}$」!!（$A^{\mathrm T}$ 不一定可逆）；!!忘了实矩阵这个条件!!`,
        practice: R`李永乐 例4.20（p122）；期末原题：25秋A 选择10、25秋B 第12题（求 $A^{\mathrm T}Ax=A^{\mathrm T}\beta$ 的通解）`
      },

      /* ---------- ④ 证明题 ---------- */
      {
        id: "t10", block: "b4", level: "期末", exam: "9/10", examNote: "7–8 分证明题（含特征向量型）",
        name: "证明线性无关：定义法（设组合为零，左乘 A / 重组）",
        signal: R`要证 ==$\beta,\beta+\alpha_1,\cdots$== 或 ==$\alpha,A\alpha,\cdots,A^{k-1}\alpha$== 或「由几个无关组拼成的新组」线性无关`,
        example: { q: R`设 $A$ 是 $n$ 阶矩阵，若存在正整数 $k$，使线性方程组 $A^kx=0$ 有解向量 $\alpha$，且 $A^{k-1}\alpha\neq0$。证明：向量组 $\alpha,A\alpha,\cdots,A^{k-1}\alpha$ 线性无关。`, src: "教材 复习题2 第4(7)题（p81）" },
        idea: {
          key: R`==设 $\sum k_i\beta_i=0$，再想办法让大部分项消失==：有 $A$ 的就==左乘 $A$ 的合适次幂==（用 $A\alpha_i=0$、$A^k\alpha=0$）；没有 $A$ 的就==重组成已知无关组的组合==，让系数为 0。`,
          how: [R`++设++ $k_0\beta_0+k_1\beta_1+\cdots=0$`, R`++左乘 $A$（或 $A^{k-1}$）++，用已知的 $A\alpha_i=0$ 或 $A^k\alpha=0$ 消掉多数项，先求出一个系数`, R`++代回++，剩下的式子用已知无关组得出其余系数为 0`, R`++或按已知无关组重新合并同类项++，令每个系数为 0，解出 $k_i$ 全为 0`],
          refs: [
            { src: "李永乐 p73", text: R`用定义法证 $\alpha_1,\alpha_2,\cdots,\alpha_s$ 线性无关的框图是：设 $k_1\alpha_1+k_2\alpha_2+\cdots+k_s\alpha_s=0$，恒等变形，$k_1=0,k_2=0,\cdots,k_s=0$` },
            { src: "李永乐 例3.5 p73", text: R`设 $A$ 是 $n$ 阶矩阵，$\alpha$ 是 $n$ 维列向量，若 $A^{m-1}\alpha\neq0$，$A^m\alpha=0$，证明向量组 $\alpha,A\alpha,A^2\alpha,\cdots,A^{m-1}\alpha$ 线性无关（方法一：用定义，同乘）` }
          ]
        },
        think: R`$A^k\alpha=0$ 说明 $A$ 的幂次一到 $k$ 就变 0。左乘 $A^{k-1}$ 后，除了第一项 $l_0A^{k-1}\alpha$ 外，其余项的幂次都 $\geqslant k$，全变成 0`,
        first: R`设 $l_0\alpha+l_1A\alpha+\cdots+l_{k-1}A^{k-1}\alpha=0$`,
        steps: [
          R`++设组合为零++：$l_0\alpha+l_1A\alpha+\cdots+l_{k-1}A^{k-1}\alpha=0$ ①`,
          R`++左乘 $A^{k-1}$++：$l_0A^{k-1}\alpha+l_1A^k\alpha+\cdots+l_{k-1}A^{2k-2}\alpha=0$；因 $A^k\alpha=0$，幂次 $\geqslant k$ 的项都是 0，得 $l_0A^{k-1}\alpha=0$`,
          R`++得第一个系数++：$A^{k-1}\alpha\neq0$，所以 $l_0=0$`,
          R`++逐次重复++：把 $l_0=0$ 代回 ①，再左乘 $A^{k-2}$，同理得 $l_1=0$；依次得 $l_2=\cdots=l_{k-1}=0$`,
          R`++结论++：系数只能全为 0，$\alpha,A\alpha,\cdots,A^{k-1}\alpha$ 线性无关（定义）`
        ],
        pitfall: R`!!左乘 $A$ 而不是 $A^{k-1}$!!，消不掉；!!只求出 $l_0=0$ 就说「同理」结束!!，要写出递推；!!「β+α_i 型」左乘 $A$ 后忘了 $A\beta\neq0$ 才能约!!`,
        practice: R`教材 复习题2 第4(3)(7)题（p81）、习题2.3 第6题（p77，期末原题：22秋A 第七题）；李永乐 例3.4、3.5（p73）、例3.6（p73）；期末原题：21秋A 第15题、22.5补考 第12题、23春A 第13题、25秋A 第15题、25秋B 第15题`
      },
      {
        id: "t11", block: "b4", level: "期末", exam: "2/10", examNote: "证明题",
        name: "证明线性无关：矩阵法 β = αK，看 |K|",
        signal: R`新向量组是==已知无关组的具体线性组合==，如 $\alpha_1+\alpha_2,\alpha_2+\alpha_3,\cdots$，问何时无关`,
        example: { q: R`已知向量组 $\alpha_1,\alpha_2,\cdots,\alpha_r\ (r>2)$ 线性无关，设 $\beta_1=\alpha_1+\alpha_2$，$\beta_2=\alpha_2+\alpha_3$，…，$\beta_{r-1}=\alpha_{r-1}+\alpha_r$，$\beta_r=\alpha_r+\alpha_1$，求证：当且仅当 $r$ 为奇数时，$\beta_1,\beta_2,\cdots,\beta_r$ 线性无关。`, src: "教材 复习题2 第4(6)题（p81）" },
        idea: {
          key: R`==写成 $(\beta_1,\cdots,\beta_r)=(\alpha_1,\cdots,\alpha_r)K$==；$\alpha$ 组无关时 ==$r(\beta)=r(K)$==，所以 $\beta$ 组无关 $\Leftrightarrow|K|\neq0$。`,
          how: [R`++把每个 $\beta_j$ 的系数写成 $K$ 的第 $j$ 列++`, R`++算 $|K|$++（按第一行或第一列展开）`, R`++由 $\alpha$ 无关，$(\alpha_1,\cdots,\alpha_r)$ 列满秩++，$r(\beta)=r(K)$`, R`++$|K|\neq0\Leftrightarrow$ 无关++`],
          refs: [
            { src: "李永乐 p73", text: R`若 $A$ 是 $m\times n$ 矩阵，且 $r(A)=n$，则 $r(AB)=r(B)$` },
            { src: "李永乐 例3.4 p73", text: R`已知 $n$ 维向量 $\alpha_1,\alpha_2,\alpha_3$ 线性无关，证明 $3\alpha_1+2\alpha_2,\alpha_2-\alpha_3,4\alpha_3-5\alpha_1$ 线性无关` }
          ]
        },
        think: R`$K$ 是「循环」矩阵：对角线全 1，对角线下方一条全 1，右上角一个 1。按第 1 行展开只剩两项，正好出现 $(-1)^{r+1}$，奇偶决定是否抵消`,
        first: R`写出 $K$：第 $j$ 列在第 $j$、$j+1$ 行是 1（第 $r$ 列在第 $r$、第 1 行是 1）`,
        steps: [
          R`++写矩阵++：$(\beta_1,\cdots,\beta_r)=(\alpha_1,\cdots,\alpha_r)K$，$K=\begin{pmatrix}1&0&\cdots&0&1\\1&1&\cdots&0&0\\0&1&\ddots&&\vdots\\\vdots&&\ddots&1&0\\0&\cdots&0&1&1\end{pmatrix}$`,
          R`++算 $|K|$++：按第 1 行展开，$(1,1)$ 元的余子式是下三角、对角全 1，等于 1；$(1,r)$ 元的余子式是上三角、对角全 1，等于 1，代数余子式带 $(-1)^{1+r}$。所以 $|K|=1+(-1)^{r+1}$（$r=3$ 到 $7$ 已用代码验算）`,
          R`++化成秩++：$\alpha_1,\cdots,\alpha_r$ 无关，矩阵 $(\alpha_1,\cdots,\alpha_r)$ 列满秩，所以 $r(\beta_1,\cdots,\beta_r)=r(K)$`,
          R`++分奇偶++：$r$ 奇数时 $|K|=2\neq0$，$r(K)=r$，$\beta$ 组无关；$r$ 偶数时 $|K|=0$，$r(K)<r$，$\beta$ 组相关。所以当且仅当 $r$ 为奇数时无关`
        ],
        pitfall: R`!!把系数写成 $K$ 的行!!（$\beta_j$ 的系数是第 $j$ 列）；!!没交代 $\alpha$ 组无关就说 $r(\beta)=r(K)$!!`,
        practice: R`教材 复习题2 第4(5)(6)题（p81）；李永乐 例3.4 方法二（p73）、例3.10（p77）、例3.11（p78）；期末原题：20秋A 第12题、22秋补考B 第15题`
      },
      {
        id: "t12", block: "b4", level: "期末",
        name: "秩的证明：r(AB) ≤ min、AB = E、秩 ≤ 1",
        signal: R`证明与秩有关的不等式或等式，或由 $AB=E$ 推出某个矩阵的列（行）向量无关`,
        example: { q: R`设 $A$ 是 $n\times m$ 矩阵，$B$ 是 $m\times n$ 矩阵，$n<m$，若 $AB=E$，证明：$B$ 的列向量组线性无关。`, src: "教材 复习题2 第4(4)题（p81）" },
        idea: {
          key: R`==两头夹==：上界用「秩不超过行数、列数」，下界用 ==$r(AB)\leqslant\min\{r(A),r(B)\}$==。列向量无关 $\Leftrightarrow$ ==秩 = 列数==。`,
          how: [R`++把结论翻译成秩++：$B$ 的列无关 $\Leftrightarrow r(B)=n$（$B$ 有 $n$ 列）`, R`++下界++：$n=r(E_n)=r(AB)\leqslant r(B)$`, R`++上界++：$r(B)\leqslant$ 列数 $=n$`, R`++夹出等号++`],
          refs: [
            { src: "李永乐 例3.20 p87", text: R`设 $A$ 是 $m\times n$ 矩阵，$B$ 是 $n\times s$ 矩阵，证明秩 $r(AB)\leqslant\min(r(A),r(B))$` },
            { src: "李永乐 例3.20 方法二 p87", text: R`说明 $AB$ 的列向量 $\gamma_i$ 可由 $A$ 的列向量线性表出` }
          ]
        },
        think: R`$AB=E_n$ 是满秩的，乘积的秩不会超过因子的秩，所以 $B$ 的秩至少是 $n$；$B$ 只有 $n$ 列，秩至多是 $n$`,
        first: R`把「列向量无关」翻译成 $r(B)=n$`,
        steps: [
          R`++翻译++：$B$ 是 $m\times n$ 矩阵，有 $n$ 个列向量，它们线性无关 $\Leftrightarrow r(B)=n$（向量组的秩 = 矩阵的秩）`,
          R`++下界++：$n=r(E_n)=r(AB)\leqslant r(B)$（$r(AB)\leqslant\min\{r(A),r(B)\}$）`,
          R`++上界++：$r(B)\leqslant$ 列数 $=n$`,
          R`++结论++：$r(B)=n$，$B$ 的 $n$ 个列向量线性无关。（同理 $r(A)=n$，$A$ 的行向量无关；条件 $n<m$ 说明 $B$ 不是方阵，不能写 $B=A^{-1}$）`
        ],
        pitfall: R`!!由 $AB=E$ 写 $B=A^{-1}$!!（$A,B$ 不是方阵）；!!把「列无关」写成 $r(B)=m$!!`,
        practice: R`教材 复习题2 第4(1)(2)(4)题（p80–81）；李永乐 例3.20（p87）、例3.21（p88）、例3.23（p89）；期末同类：24春A 第15题（$A^2=E\Rightarrow r(A-E)+r(A+E)=n$）`
      }
    ],

    pitfalls: [
      { id: "e1", wrong: R`$\alpha_1,\cdots,\alpha_s$ 相关，所以每个向量都能由其余向量表示`, why: R`定义只保证「至少有一个」系数不为 0；系数为 0 的那个向量不一定能表示`, right: R`相关 $\Leftrightarrow$ 至少有一个能由其余表示；要指定是哪一个，用定理 3.6（先找无关组）`, test: R`$(1,0),(2,0),(0,1)$ 相关吗？$(0,1)$ 能由另两个表示吗？`, ans: R`相关；不能`, link: "题型 2" },
      { id: "e2", wrong: R`若 $k_1\alpha_1+\cdots+k_m\alpha_m=0$，则 $\alpha_1,\cdots,\alpha_m$ 相关`, why: R`$k_i$ 全取 0 时任何向量组都满足`, right: R`相关要求存在不全为 0 的 $k_i$；无关是「只有全为 0 时才成立」`, test: R`复习题2 第2(4)题哪个选项对？`, ans: R`(B)`, link: "题型 2" },
      { id: "e3", wrong: R`求极大无关组时行、列变换一起用`, why: R`列变换会改变列向量之间的线性关系`, right: R`向量按列排，只做行变换`, test: R`把 $\alpha_1,\alpha_2$ 两列交换后读出的极大无关组还对应原来的编号吗？`, ans: R`不对应，编号会错`, link: "题型 3" },
      { id: "e4", wrong: R`秩相等的两个向量组等价`, why: R`等价还要求能互相表示`, right: R`$r(\mathrm I)=r(\mathrm{II})=r(\mathrm I,\mathrm{II})$`, test: R`$(1,0)^{\mathrm T}$ 与 $(0,1)^{\mathrm T}$ 等价吗？`, ans: R`不等价，$r(\mathrm I,\mathrm{II})=2$`, link: "题型 4" },
      { id: "e5", wrong: R`$|A|=0$ 解出的参数全是答案`, why: R`不同参数值下秩可能不同`, right: R`每个候选值代回求秩`, test: R`主对角 1、其余 $a$ 的 $n$ 阶阵秩为 $n-1$，$a=1$ 行吗？`, ans: R`不行，$a=1$ 时秩为 1`, link: "题型 5" },
      { id: "e6", wrong: R`$Ax=0$ 只有零解，所以 $Ax=b$ 有唯一解`, why: R`$Ax=0$ 只管「有解时唯一」，管不了有没有解`, right: R`先看 $r(A)=r(A,b)$；$Ax=b$ 有无穷多解 $\Rightarrow Ax=0$ 有非零解才对`, test: R`$\begin{pmatrix}1\\0\end{pmatrix}x=\begin{pmatrix}0\\1\end{pmatrix}$ 的 $Ax=0$ 只有零解，$Ax=b$ 呢？`, ans: R`无解`, link: "题型 6" },
      { id: "e7", wrong: R`$A$ 是 $s\times n$ 矩阵，$A^{\mathrm T}y=0$ 的基础解系有 $n-r(A)$ 个解`, why: R`$A^{\mathrm T}y=0$ 的未知数个数是 $A^{\mathrm T}$ 的列数 $s$`, right: R`$s-r(A^{\mathrm T})=s-r(A)$；$Ax=0$ 有 $t$ 个时 $r(A)=n-t$，答案 $s-n+t$`, test: R`$3\times5$ 矩阵秩为 2，$A^{\mathrm T}y=0$ 基础解系几个？`, ans: R`$3-2=1$ 个`, link: "题型 6" },
      { id: "e8", wrong: R`$A(\eta_1+\eta_2)=2b$，所以 $\eta_1+\eta_2$ 是 $Ax=b$ 的特解`, why: R`系数和为 2，是 $Ax=2b$ 的解`, right: R`系数和为 1 才是 $Ax=b$ 的解：用 $\frac12(\eta_1+\eta_2)$`, test: R`$\eta_1+\eta_2=(2,3,5,7)^{\mathrm T}$，哪个是 $Ax=b$ 的解？`, ans: R`$\frac12(2,3,5,7)^{\mathrm T}$`, link: "题型 7" },
      { id: "e9", wrong: R`$AB=O$，所以 $A=O$ 或 $B=O$`, why: R`矩阵有零因子`, right: R`$AB=O\Rightarrow r(A)+r(B)\leqslant n$；方阵时 $|A||B|=0$`, test: R`$\begin{pmatrix}1&0\\0&0\end{pmatrix}\begin{pmatrix}0&0\\0&1\end{pmatrix}=$？`, ans: R`$O$`, link: "题型 8" },
      { id: "e10", wrong: R`$AB=E$，所以 $B=A^{-1}$`, why: R`只有同阶方阵才谈得上逆矩阵`, right: R`非方阵时只能推出 $A$ 行满秩、$B$ 列满秩`, test: R`$A$ 为 $2\times3$，$B$ 为 $3\times2$，$AB=E_2$，$BA=E_3$ 吗？`, ans: R`不可能，$r(BA)\leqslant2$`, link: "题型 12" },
      { id: "e11", wrong: R`证无关时只求出一个系数为 0 就写「同理」`, why: R`每一步消元用到的幂次不同，阅卷要看到递推`, right: R`写出「代回后再左乘 $A^{k-2}$」，说明依次得到各系数为 0`, test: R`$\alpha,A\alpha,A^2\alpha$ 无关（$A^3\alpha=0$，$A^2\alpha\neq0$），求出 $l_0=0$ 之后下一步左乘什么？`, ans: R`$A$`, link: "题型 10" },
      { id: "e12", wrong: R`$\beta_j=\sum k_{ij}\alpha_i$ 的系数写成 $K$ 的第 $j$ 行`, why: R`$(\beta_1,\cdots)=(\alpha_1,\cdots)K$ 时，$\beta_j$ 是 $\alpha$ 组和 $K$ 第 $j$ 列相乘`, right: R`$\beta_j$ 的系数放在第 $j$ 列`, test: R`$\beta_1=\alpha_1+\alpha_2$，$\beta_2=\alpha_2+2\alpha_3$，$\beta_3=\alpha_3+3\alpha_1$，$|K|=$？`, ans: R`$K=\begin{pmatrix}1&0&3\\1&1&0\\0&2&1\end{pmatrix}$，$|K|=7$`, link: "题型 11" }
    ],

    mixed: [
      { id: "m1", block: "b1", level: "填空", q: R`已知向量 $\alpha=(1,1)^{\mathrm T}$，$\beta=(-1,1)^{\mathrm T}$，$\gamma=(5,1)^{\mathrm T}$，将 $\gamma$ 表示成 $\alpha,\beta$ 的线性组合，则表达式为 ____。`, src: "教材 复习题2 第1(1)题（p78）", hint: R`设 $\gamma=x\alpha+y\beta$，按分量列方程。`, ans: R`$\gamma=3\alpha-2\beta$。① 设 $\gamma=x\alpha+y\beta$，得 $x-y=5$，$x+y=1$；② 解得 $x=3$，$y=-2$；③ 代回 $3(1,1)-2(-1,1)=(5,1)$ ✓`, go: "t1" },
      { id: "m2", block: "b3", level: "填空", q: R`设三阶矩阵的各行元素的和均为零，且秩为 2，则齐次线性方程组 $Ax=0$ 的通解为 ____。`, src: "教材 复习题2 第1(2)题（p78）", hint: R`「各行元素之和为 0」就是 $A(1,1,1)^{\mathrm T}=0$；再数 $n-r(A)$。`, ans: R`$x=k(1,1,1)^{\mathrm T}$，$k$ 任意。① 第 $i$ 行与 $(1,1,1)^{\mathrm T}$ 的乘积是第 $i$ 行元素之和 $=0$，所以 $(1,1,1)^{\mathrm T}$ 是非零解；② $n-r(A)=3-2=1$，基础解系只含 1 个解；③ 一个非零解就是基础解系`, go: "t7" },
      { id: "m3", block: "b3", level: "填空", q: R`已知 4 阶矩阵 $A$ 的秩为 3，设 $\eta_1,\eta_2,\eta_3$ 是非齐次线性方程组 $Ax=b$ 的解，且 $\eta_1+\eta_2=(2,3,5,7)^{\mathrm T}$，$3\eta_2-2\eta_3=(1,1,1,1)^{\mathrm T}$，则齐次线性方程组 $Ax=0$ 的通解为 ____。`, src: "教材 复习题2 第1(3)题（p78）", hint: R`$A(\eta_1+\eta_2)=2b$，$A(3\eta_2-2\eta_3)=b$；凑一个系数和为 0 的组合。`, ans: R`$x=k(0,1,3,5)^{\mathrm T}$。① $n-r(A)=4-3=1$；② $3\eta_2-2\eta_3$ 系数和为 1，是 $Ax=b$ 的解；$\eta_1+\eta_2$ 系数和为 2，$A(\eta_1+\eta_2)=2b$；③ $(\eta_1+\eta_2)-2(3\eta_2-2\eta_3)$ 满足 $A(\cdot)=2b-2b=0$，等于 $(2,3,5,7)^{\mathrm T}-(2,2,2,2)^{\mathrm T}=(0,1,3,5)^{\mathrm T}\neq0$；④ 所以 $Ax=0$ 的通解为 $k(0,1,3,5)^{\mathrm T}$（顺带：$Ax=b$ 的通解为 $(1,1,1,1)^{\mathrm T}+k(0,1,3,5)^{\mathrm T}$）`, go: "t7" },
      { id: "m4", block: "b3", level: "填空", q: R`设 $A$ 是 $s\times n$ 矩阵，齐次线性方程组 $Ax=0$ 的基础解系中有 $t$ 个解向量，则齐次线性方程组 $A^{\mathrm T}y=0$ 的基础解系中解向量的个数为 ____。`, src: "教材 复习题2 第1(4)题（p78）", hint: R`先由 $t=n-r(A)$ 求 $r(A)$；$A^{\mathrm T}y=0$ 有几个未知数？`, ans: R`$s-n+t$。① $Ax=0$ 有 $n$ 个未知数，$t=n-r(A)$，$r(A)=n-t$；② $A^{\mathrm T}$ 是 $n\times s$ 矩阵，$A^{\mathrm T}y=0$ 有 $s$ 个未知数，$r(A^{\mathrm T})=r(A)$；③ 个数 $=s-(n-t)=s-n+t$`, go: "t6" },
      { id: "m5", block: "b3", level: "填空", q: R`设 $A$ 是一个 $3\times4$ 矩阵，其秩 $r(A)=2$，方程组 $Ax=b$ 有三个特解 $\alpha=(1,1,1,1)^{\mathrm T}$，$\beta=(1,2,3,4)^{\mathrm T}$，$\gamma=(1,-1,-2,-3)^{\mathrm T}$，则其通解为 ____。`, src: "教材 复习题2 第1(5)题（p78）", hint: R`$n-r(A)=2$；两两相减得两个齐次解，验它们无关。`, ans: R`$x=(1,1,1,1)^{\mathrm T}+k_1(0,1,2,3)^{\mathrm T}+k_2(0,-2,-3,-4)^{\mathrm T}$。① $n-r=4-2=2$；② $\beta-\alpha=(0,1,2,3)^{\mathrm T}$、$\gamma-\alpha=(0,-2,-3,-4)^{\mathrm T}$ 是 $Ax=0$ 的解；③ 二者不成比例，无关，是基础解系；④ 特解取 $\alpha$`, go: "t7" },
      { id: "m6", block: "b2", level: "选择", q: R`设 $n\ (n\geqslant3)$ 阶方阵 $A$ 的主对角线上元素均为 1，其他元素均为 $a$，若 $r(A)=n-1$，则 $a$ 必为 (A) $1$　(B) $\frac1{1-n}$　(C) $-1$　(D) $\frac1{n-1}$`, src: "教材 复习题2 第2(1)题（p78）", hint: R`各列加到第 1 列算 $|A|$；两个根都代回看秩。`, ans: R`(B)。① $|A|=[1+(n-1)a](1-a)^{n-1}$；② $r(A)=n-1<n$ 要求 $|A|=0$：$a=1$ 或 $a=\frac1{1-n}$；③ $a=1$ 时 $A$ 全是 1，秩为 1，舍去；$a=\frac1{1-n}$ 时有 $n-1$ 阶非零子式，秩恰为 $n-1$`, go: "t5" },
      { id: "m7", block: "b2", level: "选择", q: R`设向量组 $\alpha_1=(1,-1,2,4)$，$\alpha_2=(0,3,1,2)$，$\alpha_3=(3,0,7,14)$，$\alpha_4=(1,-2,2,0)$，$\alpha_5=(2,1,5,10)$，则其极大无关组是 (A) $\alpha_1,\alpha_2,\alpha_3$　(B) $\alpha_1,\alpha_2,\alpha_4$　(C) $\alpha_1,\alpha_2,\alpha_5$　(D) $\alpha_1,\alpha_2,\alpha_4,\alpha_5$`, src: "教材 复习题2 第2(2)题（p78）", hint: R`转置成列排成矩阵，只做行变换化成行最简形，看主元列。`, ans: R`(B)。行最简形为 $\begin{pmatrix}1&0&3&0&2\\0&1&1&0&1\\0&0&0&1&0\\0&0&0&0&0\end{pmatrix}$，主元在第 1、2、4 列，秩为 3；$\alpha_3=3\alpha_1+\alpha_2$，$\alpha_5=2\alpha_1+\alpha_2$，所以 (A)(C) 只有 2 个无关、(D) 含 $\alpha_5$ 相关`, go: "t3" },
      { id: "m8", block: "b1", level: "选择", q: R`设有两个 $n$ 维向量组 $\alpha_1,\cdots,\alpha_m$ 和 $\beta_1,\cdots,\beta_m$。若存在两组不全为 0 的数 $\lambda_1,\cdots,\lambda_m$ 和 $\mu_1,\cdots,\mu_m$，使得 $(\lambda_1+\mu_1)\alpha_1+\cdots+(\lambda_m+\mu_m)\alpha_m+(\lambda_1-\mu_1)\beta_1+\cdots+(\lambda_m-\mu_m)\beta_m=0$，则 (A) $\alpha_1,\cdots,\alpha_m$ 和 $\beta_1,\cdots,\beta_m$ 都线性相关　(B) 都线性无关　(C) $\alpha_1+\beta_1,\cdots,\alpha_m+\beta_m,\alpha_1-\beta_1,\cdots,\alpha_m-\beta_m$ 线性无关　(D) 上述 $2m$ 个向量线性相关`, src: "教材 复习题2 第2(3)题（p79）", hint: R`按 $\lambda_i$、$\mu_i$ 重新合并同类项。`, ans: R`(D)。① 重组：原式 $=\lambda_1(\alpha_1+\beta_1)+\cdots+\lambda_m(\alpha_m+\beta_m)+\mu_1(\alpha_1-\beta_1)+\cdots+\mu_m(\alpha_m-\beta_m)=0$；② 系数 $\lambda_i,\mu_i$ 不全为 0，按定义这 $2m$ 个向量线性相关；③ (A)(B) 都不一定：取 $m=1$，$\alpha_1=(1,0)^{\mathrm T}$，$\beta_1=(-1,0)^{\mathrm T}$，$\lambda_1=1$，$\mu_1=0$ 满足条件，两组各自无关，(A) 错；取 $\alpha_1=\beta_1=0$ 也满足条件，两组都相关，(B) 错`, go: "t2" },
      { id: "m9", block: "b1", level: "选择", q: R`设 $\alpha_1,\cdots,\alpha_m$ 均为 $n$ 维向量，那么 (A) 若 $k_1\alpha_1+\cdots+k_m\alpha_m=0$，其中 $k_1,\cdots,k_m$ 为某一组数，则 $\alpha_1,\cdots,\alpha_m$ 线性相关　(B) 若对任意一组不全为 0 的数 $k_1,\cdots,k_m$ 都有 $k_1\alpha_1+\cdots+k_m\alpha_m\neq0$，则 $\alpha_1,\cdots,\alpha_m$ 线性无关　(C) 若 $\alpha_1,\cdots,\alpha_m$ 线性相关，则对任意一组不全为 0 的数都有 $k_1\alpha_1+\cdots+k_m\alpha_m=0$　(D) 若 $\alpha_1,\cdots,\alpha_m$ 线性相关，则存在全不为 0 的一组数使得 $k_1\alpha_1+\cdots+k_m\alpha_m=0$`, src: "教材 复习题2 第2(4)题（p79）", hint: R`逐字对照定义：「存在」还是「任意」，「不全为 0」还是「全不为 0」。`, ans: R`(B)。(B) 正是「只有系数全为 0 时组合才为 0」的等价说法，即无关的定义。(A) $k_i$ 全取 0 时任何组都满足；(C) 「任意」错，相关只保证「存在」；(D) 「全不为 0」错：$(1,0),(0,0)$ 相关，但 $(0,0)$ 前的系数可以是 0、$(1,0)$ 前的必须是 0`, go: "t2" },
      { id: "m10", block: "b1", level: "选择", q: R`向量组 $\alpha,\beta,\gamma$ 线性无关，$\alpha,\beta,\delta$ 线性相关，则 (A) $\alpha$ 必可由 $\beta,\gamma,\delta$ 线性表示　(B) $\beta$ 必不可由 $\alpha,\gamma,\delta$ 线性表示　(C) $\delta$ 必可由 $\alpha,\beta,\gamma$ 线性表示　(D) $\delta$ 必不可由 $\alpha,\beta,\gamma$ 线性表示`, src: "教材 复习题2 第2(5)题（p79）", hint: R`$\alpha,\beta$ 无关，加上 $\delta$ 相关。`, ans: R`(C)。① 整体无关 $\Rightarrow\alpha,\beta$ 无关；② 无关组加 $\delta$ 变相关 $\Rightarrow\delta$ 能由 $\alpha,\beta$ 表示，也就能由 $\alpha,\beta,\gamma$ 表示；③ 取 $\delta=\beta$ 可排除 (A)(B)`, go: "t2" },
      { id: "m11", block: "b1", level: "选择", q: R`设向量 $\beta$ 可由向量组 $\alpha_1,\alpha_2,\cdots,\alpha_m$ 线性表示，但不能由向量组 (I)：$\alpha_1,\cdots,\alpha_{m-1}$ 线性表示。记向量组 (II)：$\alpha_1,\cdots,\alpha_{m-1},\beta$，则 (A) $\alpha_m$ 不能由 (I) 线性表示，也不能由 (II) 线性表示　(B) $\alpha_m$ 不能由 (I) 线性表示，但能由 (II) 线性表示　(C) $\alpha_m$ 可以由 (I) 线性表示，也可以由 (II) 线性表示　(D) $\alpha_m$ 可以由 (I) 线性表示，但不能由 (II) 线性表示`, src: "教材 复习题2 第2(6)题（p79）", hint: R`设 $\beta=l_1\alpha_1+\cdots+l_m\alpha_m$，$l_m$ 能不能是 0？`, ans: R`(B)。① 设 $\beta=l_1\alpha_1+\cdots+l_m\alpha_m$，若 $l_m=0$ 则 $\beta$ 能由 (I) 表示，矛盾，所以 $l_m\neq0$；② 解出 $\alpha_m=\frac1{l_m}(\beta-l_1\alpha_1-\cdots-l_{m-1}\alpha_{m-1})$，能由 (II) 表示；③ 若 $\alpha_m$ 能由 (I) 表示，代入 ① 得 $\beta$ 能由 (I) 表示，矛盾，所以不能由 (I) 表示（李永乐 例3.16 p83）`, go: "t2" },
      { id: "m12", block: "b3", level: "选择", q: R`设 $A,B$ 都是 $n$ 阶非零矩阵，且 $AB=O$，则 $A$ 和 $B$ 的秩 (A) 必有一个为 0　(B) 都小于 $n$　(C) 一个小于 $n$，一个等于 $n$　(D) 都等于 $n$`, src: "教材 复习题2 第2(7)题（p79）", hint: R`$AB=O\Rightarrow r(A)+r(B)\leqslant n$，再用非零。`, ans: R`(B)。① $B$ 的列都是 $Ax=0$ 的解，$r(A)+r(B)\leqslant n$；② $A,B$ 非零，秩都 $\geqslant1$；③ 所以 $r(A)\leqslant n-1$，$r(B)\leqslant n-1$`, go: "t8" },
      { id: "m13", block: "b3", level: "选择", q: R`设 $A$ 是 $m\times n$ 矩阵，$Ax=0$ 是非齐次线性方程组 $Ax=b$ 的导出组，则 (A) $Ax=0$ 仅有零解 $\Rightarrow Ax=b$ 有唯一解　(B) $Ax=0$ 有非零解 $\Rightarrow Ax=b$ 有无穷多组解　(C) $Ax=b$ 有无穷多组解 $\Rightarrow Ax=0$ 只有零解　(D) $Ax=b$ 有无穷多组解 $\Rightarrow Ax=0$ 有非零解`, src: "教材 复习题2 第2(8)题（p79）", hint: R`$Ax=0$ 管不了 $Ax=b$ 有没有解；反过来呢？`, ans: R`(D)。① $Ax=b$ 有无穷多解 $\Rightarrow r(A)=r(A,b)<n\Rightarrow Ax=0$ 有非零解（或：两个不同解之差就是非零解）；② (A)(B) 都没保证 $r(A)=r(A,b)$，可能无解；③ (C) 与 ① 矛盾`, go: "t6" },
      { id: "m14", block: "b3", level: "选择", q: R`设 $A$ 是 $m\times n$ 矩阵，齐次线性方程组 $Ax=0$ 只有零解的充要条件是 $A$ 的 (A) 列向量线性无关　(B) 列向量线性相关　(C) 行向量线性无关　(D) 行向量线性相关`, src: "教材 复习题2 第2(9)题（p80）", hint: R`把 $Ax$ 写成 $x_1\alpha_1+\cdots+x_n\alpha_n$。`, ans: R`(A)。$Ax=x_1\alpha_1+\cdots+x_n\alpha_n$（$\alpha_j$ 是列），只有零解 $\Leftrightarrow$ 列向量组只有系数全为 0 的组合等于 0 $\Leftrightarrow$ 列向量线性无关（李永乐 定理3.1 p70）。(C) 不对：$\begin{pmatrix}1&1\end{pmatrix}x=0$ 行无关但有非零解`, go: "t6" },
      { id: "m15", block: "b3", level: "选择", q: R`非齐次线性方程组 $Ax=b$ 中未知量个数为 $n$，方程个数为 $m$，$r(A)=r$，则 (A) $r=m$ 时必有解　(B) $r=n$ 时有唯一解　(C) $m=n$ 时有唯一解　(D) $r<n$ 时有无穷多解`, src: "教材 复习题2 第2(10)题（p80）", hint: R`哪个选项保证了 $r(A)=r(A,b)$？`, ans: R`(A)。$(A,b)$ 只有 $m$ 行，$m=r(A)\leqslant r(A,b)\leqslant m$，所以 $r(A,b)=r(A)$，必有解；(B)(C)(D) 都可能 $r(A,b)=r(A)+1$ 而无解`, go: "t6" },
      { id: "m16", block: "b3", level: "选择", q: R`齐次线性方程组 $\begin{cases}\lambda x_1+x_2+\lambda^2x_3=0\\x_1+\lambda x_2+x_3=0\\x_1+x_2+\lambda x_3=0\end{cases}$ 的系数矩阵记作 $A$，若存在三阶矩阵 $B\neq O$，使得 $AB=O$，则 (A) $\lambda=-2$ 且 $|B|=0$　(B) $\lambda=-2$ 且 $|B|\neq0$　(C) $\lambda=1$ 且 $|B|=0$　(D) $\lambda=1$ 且 $|B|\neq0$`, src: "教材 复习题2 第2(11)题（p80）", hint: R`$B\neq O$ 的列是 $Ax=0$ 的非零解 $\Rightarrow|A|=0$；$|B|\neq0$ 会怎样？`, ans: R`(C)。① $B\neq O$，它的非零列是 $Ax=0$ 的非零解，所以 $|A|=0$；② $|A|=(\lambda-1)^2$（已用代码验算），得 $\lambda=1$（$\lambda=-2$ 时 $|A|=9\neq0$）；③ 若 $|B|\neq0$，右乘 $B^{-1}$ 得 $A=O$，但 $A$ 有元素 1，矛盾，所以 $|B|=0$`, go: "t8" },
      { id: "m17", block: "b3", level: "选择", q: R`已知 $Q=\begin{pmatrix}1&2&3\\2&4&t\\3&6&9\end{pmatrix}$，$P$ 为三阶非零矩阵，且满足 $PQ=O$，则 (A) $t=6$ 时 $r(P)=1$　(B) $t=6$ 时 $r(P)=2$　(C) $t\neq6$ 时 $r(P)=1$　(D) $t\neq6$ 时 $r(P)=2$`, src: "教材 复习题2 第2(12)题（p80）", hint: R`分 $t=6$、$t\neq6$ 求 $r(Q)$，再用 $r(P)+r(Q)\leqslant3$ 和 $r(P)\geqslant1$。`, ans: R`(C)。$t\neq6$ 时 $r(Q)=2$，$1\leqslant r(P)\leqslant1$；$t=6$ 时 $r(Q)=1$，只知 $1\leqslant r(P)\leqslant2$，不确定`, go: "t8" },
      { id: "m18", block: "b2", level: "解答", q: R`已知向量组 (I) $\alpha_1=(1,1,4)^{\mathrm T}$，$\alpha_2=(1,0,4)^{\mathrm T}$，$\alpha_3=(1,2,a^2+3)^{\mathrm T}$；(II) $\beta_1=(1,1,a+3)^{\mathrm T}$，$\beta_2=(0,2,1-a)^{\mathrm T}$，$\beta_3=(1,3,a^2+3)^{\mathrm T}$。若向量组 (I) 和 (II) 等价，求 $a$ 值，并将 $\beta_3$ 用 $\alpha_1,\alpha_2,\alpha_3$ 表示出来。`, src: "教材 复习题2 第3(1)题（p80）", hint: R`两个行列式找掉秩的 $a$，逐个比 $r(\mathrm I)$、$r(\mathrm{II})$、$r(\mathrm I,\mathrm{II})$。`, ans: R`$a\neq-1$。① $|\alpha_1,\alpha_2,\alpha_3|=1-a^2$，$|\beta_1,\beta_2,\beta_3|=2(a^2-1)$；② $a\neq\pm1$：秩都是 3，等价，$\beta_3=\alpha_1-\alpha_2+\alpha_3$；③ $a=1$：$r(\mathrm I)=r(\mathrm{II})=r(\mathrm I,\mathrm{II})=2$，等价，$\beta_3=(3-2k)\alpha_1+(k-2)\alpha_2+k\alpha_3$（$k$ 任意）；④ $a=-1$：$r(\mathrm I,\mathrm{II})=3\neq2$，不等价（全部已用代码验算）`, go: "t4" },
      { id: "m19", block: "b3", level: "解答", q: R`设 (I) 和 (II) 都是关于 4 个变量 $x_1,x_2,x_3,x_4$ 的齐次线性方程组，(I) 为 $\begin{cases}x_1+x_2=0\\x_2-x_4=0\end{cases}$，又已知 (II) 的通解为 $k_1(0,1,1,0)^{\mathrm T}+k_2(-1,2,2,1)^{\mathrm T}$。① 求方程组 (I) 的基础解系；② 问方程组 (I) 和 (II) 是否有非零公共解？若有则求出所有的公共解；若没有则说明理由。`, src: "教材 复习题2 第3(2)题（p80）", hint: R`把 (II) 的通解代入 (I) 的两个方程。`, ans: R`① $\xi_1=(0,0,1,0)^{\mathrm T}$，$\xi_2=(-1,1,0,1)^{\mathrm T}$（自由未知量 $x_3,x_4$）；② (II) 的通解 $(-k_2,\ k_1+2k_2,\ k_1+2k_2,\ k_2)^{\mathrm T}$ 代入 (I) 得 $k_1+k_2=0$；令 $k_2=k$，公共解为 $k(-1,1,1,1)^{\mathrm T}$，$k\neq0$ 时是非零公共解`, go: "t9" },
      { id: "m20", block: "b4", level: "证明", q: R`$A$ 是 $m\times n$ 矩阵。证明：$A$ 的秩等于 0 或 1 的充要条件是存在 $m$ 维列向量 $\beta$ 与 $n$ 维行向量 $\alpha$，使得 $A=\beta\alpha$。`, src: "教材 复习题2 第4(1)题（p80）", hint: R`充分性用 $r(\beta\alpha)\leqslant r(\beta)$；必要性：秩为 1 时各行都是某一行的倍数。`, ans: R`充分性：$r(A)=r(\beta\alpha)\leqslant\min\{r(\beta),r(\alpha)\}\leqslant1$（一个列向量的秩至多为 1），所以 $r(A)=0$ 或 1。必要性：① $r(A)=0$ 时 $A=O$，取 $\beta=0$、$\alpha$ 任意；② $r(A)=1$ 时，$A$ 的行向量组秩为 1，取一个非零行 $\alpha$ 作极大无关组，其余每行都能由它表示：第 $i$ 行 $=b_i\alpha$；③ 令 $\beta=(b_1,\cdots,b_m)^{\mathrm T}$，按行写出就是 $A=\beta\alpha$`, go: "t12" },
      { id: "m21", block: "b4", level: "证明", q: R`设 $A$ 是 $m\times n$ 矩阵，$B$ 是 $n\times k$ 矩阵，证明：$r(AB)\leqslant\min\{r(A),r(B)\}$。`, src: "教材 复习题2 第4(2)题（p80）", hint: R`$AB$ 的列能由 $A$ 的列表示；$AB$ 的行能由 $B$ 的行表示。`, ans: R`① 记 $A=(\alpha_1,\cdots,\alpha_n)$，$AB$ 的第 $j$ 列 $=b_{1j}\alpha_1+\cdots+b_{nj}\alpha_n$，所以 $AB$ 的列向量组能由 $A$ 的列向量组表示，$r(AB)\leqslant r(A)$（能被表示的组秩不更大，李永乐 定理3.8 p84）；② 同理 $AB$ 的第 $i$ 行是 $B$ 的各行以 $a_{i1},\cdots,a_{in}$ 为系数的组合，$r(AB)\leqslant r(B)$；③ 合起来 $r(AB)\leqslant\min\{r(A),r(B)\}$（李永乐 例3.20 p87）`, go: "t12" },
      { id: "m22", block: "b4", level: "证明", q: R`已知向量组 (I) $\alpha_1,\alpha_2,\alpha_3$；(II) $\alpha_1,\alpha_2,\alpha_3,\alpha_4$；(III) $\alpha_1,\alpha_2,\alpha_3,\alpha_5$。如果各向量组的秩分别为 $r(\mathrm I)=r(\mathrm{II})=3$，$r(\mathrm{III})=4$，证明：向量组 $\alpha_1,\alpha_2,\alpha_3,\alpha_5-\alpha_4$ 的秩为 4。`, src: "教材 复习题2 第4(3)题（p81）", hint: R`$\alpha_4$ 能由 $\alpha_1,\alpha_2,\alpha_3$ 表示；设组合为零后重组成 $\alpha_1,\alpha_2,\alpha_3,\alpha_5$ 的组合。`, ans: R`① $r(\mathrm I)=3$：$\alpha_1,\alpha_2,\alpha_3$ 无关；$r(\mathrm{II})=3$：加上 $\alpha_4$ 后相关，所以 $\alpha_4=l_1\alpha_1+l_2\alpha_2+l_3\alpha_3$（定理 3.6）；$r(\mathrm{III})=4$：$\alpha_1,\alpha_2,\alpha_3,\alpha_5$ 无关；② 设 $k_1\alpha_1+k_2\alpha_2+k_3\alpha_3+k_4(\alpha_5-\alpha_4)=0$，代入 $\alpha_4$ 重组得 $(k_1-k_4l_1)\alpha_1+(k_2-k_4l_2)\alpha_2+(k_3-k_4l_3)\alpha_3+k_4\alpha_5=0$；③ 由 (III) 无关，$k_4=0$，进而 $k_1=k_2=k_3=0$；④ 四个向量无关，秩为 4`, go: "t10" },
      { id: "m23", block: "b4", level: "证明", q: R`设 $A$ 是 $n\times m$ 矩阵，$B$ 是 $m\times n$ 矩阵，$n<m$，若 $AB=E$，证明：$B$ 的列向量组线性无关。`, src: "教材 复习题2 第4(4)题（p81）", hint: R`列无关 $\Leftrightarrow r(B)=n$；两头夹。`, ans: R`① $n=r(E_n)=r(AB)\leqslant r(B)$；② $B$ 只有 $n$ 列，$r(B)\leqslant n$；③ $r(B)=n$ 等于列数，列向量组无关`, go: "t12" },
      { id: "m24", block: "b4", level: "证明", q: R`试证明 $n$ 维列向量组 $\alpha_1,\alpha_2,\cdots,\alpha_n$ 线性相关的充要条件是 $D=\begin{vmatrix}\alpha_1^{\mathrm T}\alpha_1&\alpha_1^{\mathrm T}\alpha_2&\cdots&\alpha_1^{\mathrm T}\alpha_n\\\alpha_2^{\mathrm T}\alpha_1&\alpha_2^{\mathrm T}\alpha_2&\cdots&\alpha_2^{\mathrm T}\alpha_n\\\vdots&\vdots&&\vdots\\\alpha_n^{\mathrm T}\alpha_1&\alpha_n^{\mathrm T}\alpha_2&\cdots&\alpha_n^{\mathrm T}\alpha_n\end{vmatrix}=0$，其中 $\alpha_i^{\mathrm T}$ 表示列向量 $\alpha_i$ 的转置。`, src: "教材 复习题2 第4(5)题（p81）", hint: R`令 $A=(\alpha_1,\cdots,\alpha_n)$，$D$ 是哪个矩阵的行列式？`, ans: R`① 令 $A=(\alpha_1,\cdots,\alpha_n)$（$n$ 阶方阵），则 $A^{\mathrm T}A$ 的 $(i,j)$ 元是 $\alpha_i^{\mathrm T}\alpha_j$，所以 $D=|A^{\mathrm T}A|$；② $|A^{\mathrm T}A|=|A^{\mathrm T}||A|=|A|^2$；③ $D=0\Leftrightarrow|A|=0\Leftrightarrow$ $n$ 个 $n$ 维向量 $\alpha_1,\cdots,\alpha_n$ 线性相关（李永乐 定理3.1 推论1 p70）`, go: "t11" },
      { id: "m25", block: "b4", level: "证明", q: R`已知向量组 $\alpha_1,\alpha_2,\cdots,\alpha_r\ (r>2)$ 线性无关，设 $\beta_1=\alpha_1+\alpha_2$，$\beta_2=\alpha_2+\alpha_3$，…，$\beta_{r-1}=\alpha_{r-1}+\alpha_r$，$\beta_r=\alpha_r+\alpha_1$，求证：当且仅当 $r$ 为奇数时，$\beta_1,\beta_2,\cdots,\beta_r$ 线性无关。`, src: "教材 复习题2 第4(6)题（p81）", hint: R`写成 $(\beta)=(\alpha)K$，按第 1 行展开 $|K|$。`, ans: R`① $(\beta_1,\cdots,\beta_r)=(\alpha_1,\cdots,\alpha_r)K$，$K$ 的第 $j$ 列在第 $j,j+1$ 行为 1（第 $r$ 列在第 $r$、1 行为 1）；② 按第 1 行展开 $|K|=1+(-1)^{r+1}$；③ $\alpha$ 组无关，$r(\beta)=r(K)$；④ $r$ 奇：$|K|=2$，无关；$r$ 偶：$|K|=0$，相关`, go: "t11" },
      { id: "m26", block: "b4", level: "证明", q: R`设 $A$ 是 $n$ 阶矩阵，若存在正整数 $k$，使线性方程组 $A^kx=0$ 有解向量 $\alpha$，且 $A^{k-1}\alpha\neq0$。证明：向量组 $\alpha,A\alpha,\cdots,A^{k-1}\alpha$ 线性无关。`, src: "教材 复习题2 第4(7)题（p81）", hint: R`设组合为零，左乘 $A^{k-1}$。`, ans: R`① 设 $l_0\alpha+l_1A\alpha+\cdots+l_{k-1}A^{k-1}\alpha=0$；② 左乘 $A^{k-1}$，由 $A^k\alpha=0$ 得 $l_0A^{k-1}\alpha=0$，又 $A^{k-1}\alpha\neq0$，$l_0=0$；③ 代回再左乘 $A^{k-2}$ 得 $l_1=0$，依次得全部 $l_i=0$；④ 所以线性无关（李永乐 例3.5 p73）`, go: "t10" }
    ]
  });
})();
