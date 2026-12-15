/*
类型: 题型
标题: 线性代数 第3章 章末 —— 复习题3 与考研难度提升
科目: 线性代数
写入者: 线性代数科目项目
创建日期: 2026-12-15
更新日期: 2026-12-15
状态: 完成（复习题3 全部归类；没做思维导图，需要时再补）。

这一页按复习题1 在第1章章末的做法：题型卡以教材「复习题3」（p111–114）为主，李永乐讲义（提高版）第5章、
李永乐基础篇严选题 第5章做分类和补充；混合自测 m1–m30 收齐复习题3 全部 30 小题，题源写「教材 复习题3 第几题」。
期末标记：exam 字段 = 江南 2020 后 10 份期末卷里出现的份数（20秋A、21秋A、22.5补考、22秋A、22秋补考B、
23春A、23秋A、24春A、25秋A、25秋B）；只出现 1 份的不打徽章，在题源后写「（往年期末原题：…）」。
页码一律印刷页。教材 = 学校教材《线性代数》第3章；讲义 = 李永乐《线性代数辅导讲义》（提高版）第5章；
严选题 = 李永乐《线性代数基础篇严选题》第5章。所有数字答案已用 sympy 验算。
教材笔误：复习题3 第1(1)题 D 项印成「A−A⁻¹ 与 A−B⁻¹ 相似」，原题（2016 考研，讲义 p142）是 A+A⁻¹ 与 B+B⁻¹，
不影响答案 C。
*/
(function () {
  const R = String.raw;
  KB.addChapterEnd({
    chapter: 3,
    pages: "教材 复习题3 p111–114；讲义 第5章 p130–157；严选题 第5章 p54–62",
    sources: ["教材 复习题3 第1–4题（p111–114）", "讲义 第5章 知识网络 p130、定理5.6–5.8 p132–133、例5.3 p137、例5.7 p140、例5.15–5.16 p145–146、例5.20 p150、相似的性质 p142", "严选题 第5章 第15–26题（p58–60）"],
    updated: "2026-12-15",

    /* 小节页顶部显示「章末考研同类」：小节号 → 本页题型号 */
    sectionLinks: {
      "3.3": ["t4", "t5", "t6"],
      "3.4": ["t1", "t2", "t3", "t8", "t13"],
      "3.5": ["t12"],
      "3.6": ["t5", "t6", "t7", "t8"]
    },

    blocks: [
      { id: "b1", name: "① 特征值与特征向量" },
      { id: "b2", name: "② 相似与对角化" },
      { id: "b3", name: "③ 秩一与抽象矩阵" },
      { id: "b4", name: "④ 证明题" }
    ],

    framework: {
      title: "复习题3 的四个板块",
      main: R`一条主线：==先求特征值（具体矩阵算 $|\lambda E-A|$，抽象矩阵用 $A\alpha=\lambda\alpha$ 搬到 $f(A)$、$A^{-1}$、$A^*$ 上）==，再看有没有 $n$ 个线性无关的特征向量决定能不能对角化，能对角化就能求 $A^n$、反求 $A$。抽象矩阵的题几乎都靠一句话：==$A(\alpha_1,\dots,\alpha_n)=(\alpha_1,\dots,\alpha_n)C$，$\alpha_i$ 无关 $\Rightarrow A\sim C$==，把未知的 $A$ 换成已知的 $C$。证明题主要证「线性无关」和「可逆」。`,
      nodes: [
        { id: "B1", go: "b1", col: 0, row: 0, kind: "build", label: "① 特征值与特征向量", sub: R`$f(A)$、$A^{-1}$、$A^*$ 的特征值` },
        { id: "B2", go: "b2", col: 1, row: 0, kind: "map", label: "② 相似与对角化", sub: R`相似不变量 · $n$ 个无关特征向量` },
        { id: "B3", go: "b3", col: 0, row: 1, kind: "prop", label: "③ 秩一与抽象矩阵", sub: R`$A=\alpha\beta^{\mathrm T}$ · $A(\alpha)=(\alpha)C$` },
        { id: "B4", go: "b4", col: 1, row: 1, kind: "func", label: "④ 证明题", sub: "特征向量无关 · 凑因式证可逆" }
      ],
      edges: [
        { from: "B1", to: "B2", label: "特征值、重数定能否对角化" },
        { from: "B3", to: "B2", label: "A ∼ C，转去研究 C" },
        { from: "B3", to: "B1", label: "αβᵀ 的特征值 βᵀα, 0" },
        { from: "B1", to: "B4", label: "不同特征值 → 无关" },
        { from: "B2", to: "B4", label: "对角化 ⇒ P⁻¹f(A)P 对角" }
      ],
      keys: [
        { q: R`$A\alpha=\lambda\alpha$，$f(A)$、$A^{-1}$、$A^*$、$P^{-1}AP$ 的特征值和特征向量是什么？`, a: R`特征值依次是 $f(\lambda)$、$\frac1\lambda$、$\frac{|A|}\lambda$、$\lambda$；特征向量前三个仍是 $\alpha$，$P^{-1}AP$ 的是 $P^{-1}\alpha$（讲义 第5章 p130 表、p139–140）。` },
        { q: R`$A\sim B$ 能推出什么？反过来呢？`, a: R`$|A|=|B|$、$r(A)=r(B)$、特征值相同、迹相同，$A+kE\sim B+kE$，可逆时 $A^{-1}\sim B^{-1}$，$A^{\mathrm T}\sim B^{\mathrm T}$，$A^*\sim B^*$（讲义 p142）。反过来，特征值相同推不出相似；==两个都能对角化且特征值相同才相似==。` },
        { q: R`怎么判断能否相似对角化？`, a: R`充要：有 $n$ 个线性无关的特征向量，等价于每个 $k_i$ 重特征值都有 $r(\lambda_iE-A)=n-k_i$（讲义 定理5.6–5.8 p132–133）。$n$ 个不同特征值、实对称是充分条件，不必要。` },
        { q: R`秩为 1 的矩阵的特征值？`, a: R`$A=\alpha\beta^{\mathrm T}$，特征值 $\mathrm{tr}A=\beta^{\mathrm T}\alpha$（一个）和 $0$（$n-1$ 重）；$\mathrm{tr}A\neq0$ 能对角化，$\mathrm{tr}A=0$ 不能（讲义 例5.3 评注 p137）。` },
        { q: R`题里给的是 $A\alpha_1=\cdots$、$A\alpha_2=\cdots$，没给 $A$，怎么办？`, a: R`写成 $A(\alpha_1,\alpha_2,\alpha_3)=(\alpha_1,\alpha_2,\alpha_3)C$，$P=(\alpha_1,\alpha_2,\alpha_3)$ 可逆，$P^{-1}AP=C$，研究 $C$ 即可；$A$ 的特征向量是 $P\eta$（讲义 例5.15 p145、例5.20 p150）。` }
      ]
    },

    points: [
      {
        group: "① 特征值与特征向量",
        items: [
          {
            id: "p1", kind: "公式", name: "相关矩阵的特征值表", page: "讲义 第5章 p130、p139–140",
            body: R`若 $A\alpha=\lambda\alpha\ (\alpha\neq0)$，则 ==$f(A)\alpha=f(\lambda)\alpha$==，可逆时 ==$A^{-1}\alpha=\frac1\lambda\alpha$==、==$A^*\alpha=\frac{|A|}\lambda\alpha$==；$(P^{-1}AP)(P^{-1}\alpha)=\lambda P^{-1}\alpha$。`,
            notes: [R`$A^*$ 的推导：$A^*=|A|A^{-1}$，两边作用在 $\alpha$ 上（讲义 p140）`, R`$\prod\lambda_i=|A|$，$\sum\lambda_i=\mathrm{tr}A$：求 $|f(A)|$ 就是把 $f(\lambda_i)$ 乘起来`, R`$A^{\mathrm T}$ 特征值和 $A$ 相同，!!特征向量一般不同!!`],
            quiz: R`3 阶 $A$ 特征值 $1,2,-1$，$|A^*+E|=$？`
          },
          {
            id: "p2", kind: "方法", name: "由矩阵等式定特征值", page: "讲义 例5.6 p140；例5.16 p146",
            body: R`$A$ 满足 $f(A)=O$，则每个特征值都满足 ==$f(\lambda)=0$==；但「可能值」不一定都取到，还要用 $\mathrm{tr}A$、$|A|$、秩等条件定下来。`,
            notes: [R`例：$A^2=E\Rightarrow\lambda=\pm1$，所以 $3E-A$ 的特征值 $3\mp1\neq0$，可逆（复习题3 第4(5)题）`, R`$(A-aE)(A-bE)=O$、$a\neq b$ 时 $A$ 一定能对角化：$r(A-aE)+r(A-bE)=n$（讲义 例5.16 p146）`],
            quiz: R`$A^2=A$，$A$ 的特征值可能是多少？`
          }
        ]
      },
      {
        group: "② 相似与对角化",
        items: [
          {
            id: "p3", kind: "定理", name: "相似的必要条件和对角化判定", page: "讲义 p142；定理5.6–5.8 p132–133",
            body: R`$A\sim B\Rightarrow$ ==$|A|=|B|$、$r(A)=r(B)$、特征值相同、$\mathrm{tr}A=\mathrm{tr}B$==；$A$ 能对角化 $\Leftrightarrow$ ==有 $n$ 个线性无关的特征向量== $\Leftrightarrow$ 每个 $k$ 重特征值 $\lambda$ 有 $r(\lambda E-A)=n-k$。`,
            notes: [R`这几条都是必要条件，特征值相同不能推出相似：$\begin{pmatrix}1&1\\0&1\end{pmatrix}$ 和 $E$`, R`$n$ 个不同特征值 $\Rightarrow$ 能对角化，反过来不对（$E$ 就是反例）`, R`判定时只需检查重根：单根一定只贡献 1 个无关特征向量`],
            quiz: R`$A=\begin{pmatrix}2&0&0\\1&3&1\\-1&1&3\end{pmatrix}$ 能对角化吗？`
          },
          {
            id: "p4", kind: "结论", name: "A(α₁,…,αₙ) = (α₁,…,αₙ)C ⇒ A ∼ C", page: "讲义 例5.15 p145、例5.20 p150",
            body: R`$\alpha_1,\dots,\alpha_n$ 线性无关，$P=(\alpha_1,\dots,\alpha_n)$，则 ==$AP=PC\Leftrightarrow P^{-1}AP=C$==：$A$ 与 $C$ 特征值相同；$C\eta=\lambda\eta\Rightarrow A(P\eta)=\lambda P\eta$。`,
            notes: [R`$C$ 的第 $j$ 列 = $A\alpha_j$ 用 $\alpha_1,\dots,\alpha_n$ 表示的系数`, R`特别地 $P=(\alpha,A\alpha,A^2\alpha)$ 时 $C$ 是「友矩阵」，最后一列由 $A^3\alpha$ 的表示式给出（复习题3 第3(5)题）`],
            quiz: R`$A\alpha_1=\alpha_2$，$A\alpha_2=-2\alpha_1+3\alpha_2$，$C=$？`
          }
        ]
      },
      {
        group: "③ 秩一与抽象矩阵",
        items: [
          {
            id: "p5", kind: "结论", name: "秩为 1 的矩阵 αβᵀ", page: "讲义 例5.3 评注 p137",
            body: R`$A=\alpha\beta^{\mathrm T}$（$\alpha,\beta$ 非零），记 $c=\beta^{\mathrm T}\alpha=\mathrm{tr}A$：==$A^2=cA$==，==$A^n=c^{n-1}A$==；特征值 ==$c$ 和 $0$（$n-1$ 重）==，$\alpha$ 是属于 $c$ 的特征向量；==$c\neq0$ 能对角化，$c=0$ 不能==。`,
            notes: [R`$\lambda=0$ 的特征向量就是 $\beta^{\mathrm T}x=0$ 的解，有 $n-1$ 个无关`, R`$c=0$ 时 $A^2=O$ 而 $A\neq O$，只有特征值 0，能对角化就得 $A=O$，矛盾`, R`$E-\alpha\alpha^{\mathrm T}$（$\alpha$ 单位向量）的特征值 $0,1,\dots,1$，秩 $n-1$`],
            quiz: R`$A=\begin{pmatrix}1&2\\2&4\end{pmatrix}$ 的特征值？`
          },
          {
            id: "p6", kind: "定理", name: "AB 与 BA 的特征值相同", page: "教材 复习题3 第4(1)题 p114",
            body: R`$A,B$ 都是 $n$ 阶，则 ==$AB$ 与 $BA$ 的特征值相同==。$\lambda\neq0$：$ABx=\lambda x\Rightarrow BA(Bx)=\lambda Bx$，且 $Bx\neq0$；$\lambda=0$：$|AB|=|BA|$。`,
            notes: [R`$A$ 可逆时更强：$BA=A^{-1}(AB)A$，$AB\sim BA$`, R`!!一般不相似!!：$A=\begin{pmatrix}1&0\\0&0\end{pmatrix}$、$B=\begin{pmatrix}0&1\\0&0\end{pmatrix}$，$AB=B\neq O$，$BA=O$`],
            quiz: R`为什么 $\lambda\neq0$ 时 $Bx\neq0$？`
          }
        ]
      }
    ],

    types: [
      /* ---------- ① 特征值与特征向量 ---------- */
      {
        id: "t1", block: "b1", name: "已知 A* 或 A⁻¹ 的特征向量，反求参数",
        signal: R`给出 ==$\alpha$ 是 $A^*$（或 $A^{-1}$）的特征向量==，$A$ 里有参数`,
        example: { q: R`设 $A=\begin{pmatrix}a&-1&c\\5&b&3\\1-c&0&-a\end{pmatrix}$，$|A|=-1$，$A^*$ 有一个特征值 $\lambda_0$，属于 $\lambda_0$ 的特征向量为 $\alpha=(-1,-1,1)^{\mathrm T}$，求 $a,b,c$ 和 $\lambda_0$。`, src: "教材 复习题3 第3(1)题（p112）；严选题 第5章 第16题（p58）" },
        idea: {
          key: R`==把 $A^*$ 换回 $A$==：$A^*\alpha=\lambda_0\alpha$ 两边左乘 $A$，得 $|A|\alpha=\lambda_0A\alpha$，即 ==$A\alpha=\frac{|A|}{\lambda_0}\alpha$==，$\alpha$ 也是 $A$ 的特征向量，再按分量列方程。`,
          how: [R`++左乘 $A$++，用 $AA^*=|A|E$ 消掉伴随`, R`++设 $A\alpha=\mu\alpha$++，按分量写出三个方程`, R`++解出参数和 $\mu$++，再用 $\lambda_0=\frac{|A|}{\mu}$`],
          refs: [
            { src: "讲义 第5章 p140", text: R`由 $A^{-1}\alpha=\frac{1}{\lambda}\alpha$，即 $\frac{1}{|A|}A^{*}\alpha=\frac{1}{\lambda}\alpha$，可得 $A^*\alpha=\frac{|A|}{\lambda}\alpha$` }
          ]
        },
        think: R`$A^*$ 不好算，但它和 $A$ 的特征向量相同；所以题目其实是在说「$\alpha$ 是 $A$ 的特征向量」，这就把 $A^*$ 绕过去了`,
        first: R`左乘 $A$：$A\alpha=\frac{|A|}{\lambda_0}\alpha=-\frac1{\lambda_0}\alpha$`,
        steps: [
          R`++换回 $A$++：$AA^*\alpha=\lambda_0A\alpha$，即 $-\alpha=\lambda_0A\alpha$；$\lambda_0\neq0$（否则 $\alpha=0$），记 $\mu=-\frac1{\lambda_0}$，$A\alpha=\mu\alpha$`,
          R`++列方程++：$A\alpha=(-a+1+c,\ -2-b,\ c-a-1)^{\mathrm T}=\mu(-1,-1,1)^{\mathrm T}$`,
          R`++解++：第 1、3 式相减得 $2=-2\mu$，$\mu=-1$；第 3 式 $c=a$；第 2 式 $b=-3$`,
          R`++用 $|A|=-1$++：$c=a$、$b=-3$ 代入，$|A|=a-3=-1$，$a=c=2$（已用代码验算）`,
          R`++求 $\lambda_0$++：$\lambda_0=-\frac1\mu=1$`
        ],
        pitfall: R`!!直接设 $A^*$ 的元素去算!!；!!把 $\lambda_0$ 当成 $A$ 的特征值!!（$A$ 的特征值是 $\frac{|A|}{\lambda_0}$）`,
        practice: R`教材 复习题3 第3(2)题（$A^{-1}$ 的特征向量，严选题 第5章 第23题 p59）；讲义 p148 练习（2003，$A^*$ 的特征向量求 $a,b,\lambda$）`
      },
      {
        id: "t2", block: "b1", name: "由特征值求行列式（|A⁻¹|、|A*|、|f(A)|）", exam: "7/10", examNote: "5 分填空：已知特征值或矩阵等式，求某个矩阵的行列式或特征值",
        signal: R`给出 ==特征值==（或 $|aE+A|=0$、$AA^{\mathrm T}=kE$ 等等式），求 ==$|B^{-1}|$、$|A^*+E|$、$A^*$ 的特征值==`,
        example: { q: R`设 4 阶方阵 $A$ 满足 $|3E+A|=0$，$AA^{\mathrm T}=2E$，$|A|<0$，求 $A^*$ 的一个特征值。`, src: "教材 复习题3 第3(3)题（p112）" },
        idea: {
          key: R`三步：==等式翻译成特征值==（$|3E+A|=0\Leftrightarrow\lambda=-3$）、==取行列式定 $|A|$==、==查表==（$A^*$ 的特征值 $\frac{|A|}\lambda$，$f(A)$ 的特征值 $f(\lambda)$，行列式 = 特征值之积）。`,
          how: [R`++翻译++：$|aE+A|=0\Rightarrow-a$ 是特征值；$|aE-A|=0\Rightarrow a$ 是特征值`, R`++定 $|A|$++：$AA^{\mathrm T}=kE$ 取行列式 $|A|^2=k^n$，再用符号条件`, R`++查表算++：$|f(A)|=\prod f(\lambda_i)$`],
          refs: [
            { src: "讲义 第5章 p130", text: R`$A$、$kA+E$、$A+kE$、$A^{-1}$、$A^*$、$A^n$、$P^{-1}AP$、$f(A)$ 的特征值依次为 $\lambda$、$k\lambda+1$、$\lambda+k$、$\frac1\lambda$、$\frac{|A|}\lambda$、$\lambda^n$、$\lambda$、$f(\lambda)$` }
          ]
        },
        think: R`题目没给矩阵，只给了「等式」。每个等式都对应特征值或行列式的一条信息，翻译过来就是查表`,
        first: R`$|3E+A|=0$ 说明 $-3$ 是 $A$ 的特征值`,
        steps: [
          R`++翻译++：$|-3E-A|=|3E+A|=0$，所以 $\lambda=-3$ 是 $A$ 的特征值`,
          R`++定 $|A|$++：$|A||A^{\mathrm T}|=|2E|=2^4$，$|A|^2=16$；$|A|<0$，$|A|=-4$`,
          R`++查表++：$A^*$ 有特征值 $\frac{|A|}{\lambda}=\frac{-4}{-3}=\frac43$`
        ],
        pitfall: R`!!$|2E|$ 写成 2!!（4 阶是 $2^4$）；!!$A^*$ 的特征值写成 $|A|\lambda$!!`,
        practice: R`教材 复习题3 第2(1)题；讲义 例5.7（p140）`
      },
      {
        id: "t3", block: "b3", name: "A(α₁,…,αₙ) = (α₁,…,αₙ)C：换成 C 求特征值、行列式",
        signal: R`给出 ==$A\alpha_1=\cdots$、$A\alpha_2=\cdots$== 或 ==$A^3\alpha$ 用 $\alpha,A\alpha,A^2\alpha$ 表示==，$A$ 本身不知道`,
        example: { q: R`设 $A$ 为三阶矩阵，$\alpha$ 为三维列向量，$\alpha,A\alpha,A^2\alpha$ 线性无关，且 $A^3\alpha=3A\alpha-2A^2\alpha$。① 记 $P=(\alpha,A\alpha,A^2\alpha)$，设 $A=PBP^{-1}$，求 $B$；② 计算 $|A+E|$。`, src: "教材 复习题3 第3(5)题（p112）；严选题 第5章 第26题（p60）" },
        idea: {
          key: R`==按列算 $AP$==，每列用 $P$ 的列表示，系数排成 $C$：$AP=PC$。$P$ 可逆 $\Rightarrow$ ==$A\sim C$==，$|A+E|=|C+E|$。`,
          how: [R`++写 $AP$++：$AP=(A\alpha_1,\dots,A\alpha_n)$`, R`++每列写系数++，排成 $C$`, R`++$P$ 可逆++，$P^{-1}AP=C$，在 $C$ 上算特征值、行列式`],
          refs: [
            { src: "讲义 例5.20 p150", text: R`$A[\alpha_1,\alpha_2]=[\alpha_2,-2\alpha_1+3\alpha_2]=[\alpha_1,\alpha_2]\begin{pmatrix}0&-2\\1&3\end{pmatrix}$。记 $P_1=[\alpha_1,\alpha_2]$，是可逆矩阵，……从而 $P_1^{-1}AP_1=B$，即 $A\sim B$` }
          ]
        },
        think: R`$A$ 未知但它对一组基的作用已知；在这组基下 $A$ 就是 $C$，相似矩阵的特征值、行列式都一样`,
        first: R`$AP=(A\alpha,A^2\alpha,A^3\alpha)$，第 3 列用 $A^3\alpha=3A\alpha-2A^2\alpha$ 换掉`,
        steps: [
          R`++按列写++：$AP=(A\alpha,\ A^2\alpha,\ 3A\alpha-2A^2\alpha)=(\alpha,A\alpha,A^2\alpha)\begin{pmatrix}0&0&0\\1&0&3\\0&1&-2\end{pmatrix}$`,
          R`++得 $B$++：$P$ 可逆，$B=P^{-1}AP=\begin{pmatrix}0&0&0\\1&0&3\\0&1&-2\end{pmatrix}$`,
          R`++算特征值++：$|\lambda E-B|=\lambda(\lambda^2+2\lambda-3)=\lambda(\lambda-1)(\lambda+3)$，特征值 $0,1,-3$`,
          R`++求行列式++：$A+E$ 的特征值 $1,2,-2$，$|A+E|=-4$（也可直接算 $|B+E|$，已用代码验算）`
        ],
        pitfall: R`!!系数按行排!!（应按列：第 $j$ 列是 $A\alpha_j$ 的系数）；!!$C$ 的特征向量直接当成 $A$ 的!!（要乘 $P$）`,
        practice: R`教材 复习题3 第2(4)题、第3(13)题、第4(6)题；讲义 例5.7(3)（p140）、例5.15（p145）、例5.20（p150）；严选题 第5章 第17题（p58）`
      },
      /* ---------- ② 相似与对角化 ---------- */
      {
        id: "t4", block: "b2", name: "相似、对角化的概念选择题", exam: "3/10", examNote: "选择题：判断哪组相似、哪个条件充分 / 必要",
        signal: R`选项是 ==「$A\sim B$ 则……」「……是对角化的什么条件」==`,
        example: { q: R`设 $A,B$ 可逆，且 $A$ 与 $B$ 相似，则下列结论错误的是 (A) $A^{\mathrm T}$ 与 $B^{\mathrm T}$ 相似　(B) $A^{-1}$ 与 $B^{-1}$ 相似　(C) $A+A^{\mathrm T}$ 与 $B+B^{\mathrm T}$ 相似　(D) $A+A^{-1}$ 与 $B+B^{-1}$ 相似`, src: "教材 复习题3 第1(1)题（p111，D 项教材印成「$A-A^{-1}$ 与 $A-B^{-1}$」，按原题改）；讲义 p142 练习（2016 考研）（往年期末原题：2025秋B 第9题）" },
        idea: {
          key: R`==用同一个 $P$ 能不能同时变过去==：$P^{-1}AP=B\Rightarrow P^{-1}f(A)P=f(B)$、$P^{-1}A^{-1}P=B^{-1}$；$A^{\mathrm T}$ 换的是 $P^{\mathrm T}$，和 $A$ 用的不是同一个矩阵，所以 $A+A^{\mathrm T}$ 不行。`,
          how: [R`++写 $P^{-1}AP=B$++`, R`++对每个选项找变换矩阵++：同一个 $P$ 都能用的就相似`, R`++混了 $A^{\mathrm T}$ 和 $A$++ 的一般不行`],
          refs: [
            { src: "讲义 第5章 p142", text: R`如 $A\sim B$，则 $A+kE\sim B+kE$，$f(A)\sim f(B)$；$A^{\mathrm T}\sim B^{\mathrm T}$，$A^*\sim B^*$，$A^{-1}\sim B^{-1}$（如 $A$ 可逆）` }
          ]
        },
        think: R`四个选项都「像是对的」，区别只在于能不能用同一个 $P$。$A^{\mathrm T}$ 要用 $(P^{\mathrm T})^{-1}$，和 $A$ 的 $P$ 不同`,
        first: R`写出 $P^{-1}AP=B$，逐项找变换矩阵`,
        steps: [
          R`++(A)++：转置 $P^{\mathrm T}A^{\mathrm T}(P^{\mathrm T})^{-1}=B^{\mathrm T}$，相似`,
          R`++(B)++：求逆 $P^{-1}A^{-1}P=B^{-1}$，相似`,
          R`++(D)++：$P^{-1}(A+A^{-1})P=B+B^{-1}$，相似（教材印的「$A-B^{-1}$」应是 $B-B^{-1}$，同理相似）`,
          R`++(C)++：$A$ 用 $P$、$A^{\mathrm T}$ 用 $(P^{\mathrm T})^{-1}$，一般不同，选 ==(C)==`
        ],
        pitfall: R`!!「特征值相同就相似」!!；!!「$n$ 个不同特征值是对角化的必要条件」!!（只是充分）`,
        practice: R`教材 复习题3 第1(2)、1(3)题；讲义 例5.12（p143）`
      },
      {
        id: "t5", block: "b2", name: "两矩阵相似，求参数，再求 P 使 P⁻¹AP 对角", exam: "7/10", examNote: "12 分大题，对角化 / 求 Aⁿ / 正交对角化三选一；本题是 2020秋A 第11题原题",
        signal: R`给出 ==$A$ 与 $B$ 相似==（$B$ 常是三角矩阵），$A$、$B$ 里都有参数`,
        example: { q: R`已知 $A=\begin{pmatrix}0&2&-3\\-1&3&-3\\1&-2&a\end{pmatrix}$ 与 $B=\begin{pmatrix}1&-2&0\\0&b&0\\0&3&1\end{pmatrix}$ 相似。① 求 $a,b$；② 求可逆矩阵 $P$，使 $P^{-1}AP$ 为对角矩阵。`, src: "教材 复习题3 第3(7)题（p113）（往年期末原题：2020秋A 第11题）" },
        idea: {
          key: R`==两个不变量列两个方程==：$\mathrm{tr}A=\mathrm{tr}B$、$|A|=|B|$；$B$ 是三角型时特征值直接读对角线。然后对每个特征值解 $(\lambda E-A)x=0$。`,
          how: [R`++迹相等++、++行列式相等++，解出参数`, R`++读出特征值++（$B$ 的对角线）`, R`++逐个解 $(\lambda E-A)x=0$++，重根要有 $k$ 个无关解`, R`++排 $P$、$\Lambda$++，顺序一一对应`],
          refs: [
            { src: "讲义 第5章 p142", text: R`如 $A\sim B$，则 $|A|=|B|$；$r(A)=r(B)$；$\lambda_A=\lambda_B$；$\sum a_{ii}=\sum b_{ii}$` },
            { src: "讲义 例5.17 p147", text: R`已知 $A$ 和 $B=\mathrm{diag}(5,y,-4)$ 相似，则 $y=$ ____（同一思路：迹和行列式）` }
          ]
        },
        think: R`两个参数，正好用迹和行列式两个方程。$B$ 的第 1、3 列只有对角元，特征值一眼能看出 $1,1,b$`,
        first: R`$\mathrm{tr}$：$3+a=2+b$；$|B|=b$`,
        steps: [
          R`++迹++：$0+3+a=1+b+1$，即 $b=a+1$`,
          R`++行列式++：$|B|=b$（按第 1 列、第 3 列展开），$|A|=2a-3$；$2a-3=a+1$，==$a=4$，$b=5$==`,
          R`++特征值++：$1,1,5$`,
          R`++$\lambda=1$++：$E-A=\begin{pmatrix}1&-2&3\\1&-2&3\\-1&2&-3\end{pmatrix}$，秩 1，两个无关解 $(2,1,0)^{\mathrm T}$、$(-3,0,1)^{\mathrm T}$`,
          R`++$\lambda=5$++：解 $(5E-A)x=0$ 得 $(-1,-1,1)^{\mathrm T}$`,
          R`++写答案++：$P=\begin{pmatrix}2&-3&-1\\1&0&-1\\0&1&1\end{pmatrix}$，$P^{-1}AP=\mathrm{diag}(1,1,5)$（已用代码验算）`
        ],
        pitfall: R`!!只用迹一个方程!!；!!$P$ 的列和 $\Lambda$ 的对角元顺序对不上!!`,
        practice: R`3.6 节题型 1；讲义 例5.17（p147）、例5.21（p150）`
      },
      {
        id: "t6", block: "b2", name: "不能对角化的矩阵求 Aⁿ 的某个元素：分块",
        signal: R`求 ==$A^{10}$ 的某个元素==，$A$ 有重特征值且 ==特征向量不够==`,
        example: { q: R`设 $A=\begin{pmatrix}2&0&0\\1&3&1\\-1&1&3\end{pmatrix}$，$A^{10}=(b_{ij})$，求 $b_{22}$。`, src: "教材 复习题3 第3(10)题（p113）" },
        idea: {
          key: R`先判断能不能对角化；==不能时找分块结构==：第 1 行只有 $a_{11}$ 非零，$A=\begin{pmatrix}2&0\\ *&C\end{pmatrix}$，==$A^n$ 右下块就是 $C^n$==，只对 2 阶的 $C$ 对角化。`,
          how: [R`++求特征值、看重根++，判断能否对角化`, R`++找分块++：分块下三角 $\begin{pmatrix}a&O\\ *&C\end{pmatrix}^n$ 的右下块是 $C^n$`, R`++对 $C$ 对角化求 $C^n$++`],
          refs: [
            { src: "讲义 例5.18 p148", text: R`已知矩阵 $A$ 的特征值有重根，判断矩阵 $A$ 能否相似对角化，并说明理由（看重根的 $r(\lambda E-A)$）` }
          ]
        },
        think: R`$A$ 的特征值 $2,2,4$；$\lambda=2$ 时 $r(2E-A)=2$，只有 1 个无关特征向量，不能对角化，3.6 的 $P\Lambda^nP^{-1}$ 用不上。但只要 $b_{22}$，盯住右下角的 2 阶块就够了`,
        first: R`算 $r(2E-A)$，判断能否对角化`,
        steps: [
          R`++特征值++：$|\lambda E-A|=(\lambda-2)^2(\lambda-4)$`,
          R`++判断++：$2E-A=\begin{pmatrix}0&0&0\\-1&-1&-1\\1&-1&-1\end{pmatrix}$，秩 2，二重根只有 1 个无关特征向量，==不能对角化==`,
          R`++分块++：$A=\begin{pmatrix}2&O\\ \gamma&C\end{pmatrix}$，$C=\begin{pmatrix}3&1\\1&3\end{pmatrix}$，$A^{10}$ 的右下块是 $C^{10}$`,
          R`++对 $C$ 对角化++：特征值 $2,4$，特征向量 $(1,-1)^{\mathrm T}$、$(1,1)^{\mathrm T}$，$C^{10}=\frac12\begin{pmatrix}4^{10}+2^{10}&4^{10}-2^{10}\\4^{10}-2^{10}&4^{10}+2^{10}\end{pmatrix}$`,
          R`++读元素++：$b_{22}=\frac{2^{10}+4^{10}}2=524800$（已用代码验算）`
        ],
        pitfall: R`!!不检查就套 $P\Lambda^nP^{-1}$!!；!!右下块误以为受 $\gamma$ 影响!!（分块下三角，右下块的幂只和 $C$ 有关）`,
        practice: R`讲义 例5.18（p148）、例5.23（p152）`
      },
      {
        id: "t7", block: "b2", name: "B² = BA 之类：用矩阵等式把 Bⁿ 化成 B·Aⁿ⁻¹",
        signal: R`给出 ==$B^2=BA$==（$B$ 未知、$A$ 已知），求 $B^{100}$ 或用 $B$ 的列表示`,
        example: { q: R`设 $A=\begin{pmatrix}0&-1&1\\2&-3&0\\0&0&0\end{pmatrix}$。① 求 $A^{99}$；② 设三阶矩阵 $B=(\alpha_1,\alpha_2,\alpha_3)$ 满足 $B^2=BA$，记 $B^{100}=(\beta_1,\beta_2,\beta_3)$，将 $\beta_1,\beta_2,\beta_3$ 分别表示为 $\alpha_1,\alpha_2,\alpha_3$ 的线性组合。`, src: "教材 复习题3 第3(8)题（p113）" },
        idea: {
          key: R`==反复用 $B^2=BA$==：$B^3=B\cdot B^2=B^2A=BA^2$，归纳 ==$B^{n}=BA^{n-1}$==；再按列读：$B^{100}$ 的第 $j$ 列 = $B\times(A^{99}$ 的第 $j$ 列)。`,
          how: [R`++归纳++ $B^n=BA^{n-1}$`, R`++对角化求 $A^{99}$++（3.6 节题型 1）`, R`++按列写++：$\beta_j=B\,a_j$，$a_j$ 是 $A^{99}$ 第 $j$ 列，即 $\beta_j=\sum_i a_{ij}\alpha_i$`],
          refs: [
            { src: "讲义 例5.23 p152", text: R`$B=P^{-1}AP$，$B^{100}=P^{-1}A^{100}P$（另一种「把未知的幂换成已知的幂」）` }
          ]
        },
        think: R`$B$ 不可逆也行，不能把 $B^2=BA$ 约成 $B=A$；只能往幂上推`,
        first: R`$B^{100}=BA^{99}$`,
        steps: [
          R`++求 $A^{99}$++：特征值 $0,-1,-2$，特征向量 $(3,2,2)^{\mathrm T}$、$(1,1,0)^{\mathrm T}$、$(1,2,0)^{\mathrm T}$，$A^{99}=\begin{pmatrix}2^{99}-2&1-2^{99}&2-2^{98}\\2^{100}-2&1-2^{100}&2-2^{99}\\0&0&0\end{pmatrix}$（已用代码验算）`,
          R`++化简 $B^{100}$++：$B^{100}=B^{98}\cdot B^2=B^{98}BA=\cdots=BA^{99}$`,
          R`++按列读++：$\beta_1=(2^{99}-2)\alpha_1+(2^{100}-2)\alpha_2$，$\beta_2=(1-2^{99})\alpha_1+(1-2^{100})\alpha_2$，$\beta_3=(2-2^{98})\alpha_1+(2-2^{99})\alpha_2$`
        ],
        pitfall: R`!!由 $B^2=BA$ 约出 $B=A$!!；!!系数按行读!!（$\beta_j$ 用的是 $A^{99}$ 的第 $j$ 列）`,
        practice: R`3.6 节题型 1、题型 4`
      },
      /* ---------- ③ 秩一与抽象矩阵 ---------- */
      {
        id: "t8", block: "b3", name: "秩为 1 的矩阵 A = αβᵀ：Aⁿ、特征值、能否对角化", exam: "4/10", examNote: "填空：秩 1 矩阵求 Aⁿ（21秋A、22.5补考、23秋A、24春A）",
        signal: R`==各行成比例==、或题目写 ==$A=\alpha\beta^{\mathrm T}$==、$E-\alpha\alpha^{\mathrm T}$`,
        example: { q: R`设 $A=\alpha\beta^{\mathrm T}$，其中 $\alpha,\beta$ 为 $n$ 维非零列向量。① 证明 $A^2=cA$，$c=\alpha^{\mathrm T}\beta$；② 求 $A$ 的特征值与特征向量，判断 $A$ 能否对角化。`, src: "教材 复习题3 第3(11)题（p113）" },
        idea: {
          key: R`==结合律把中间的数提出来==：$A^2=\alpha(\beta^{\mathrm T}\alpha)\beta^{\mathrm T}=cA$；特征值 ==$c$（1 个）和 $0$（$n-1$ 个）==，$c=\mathrm{tr}A$。`,
          how: [R`++提数++：$\beta^{\mathrm T}\alpha$ 是 $1\times1$，可以提到前面`, R`++$A^2=cA$ 定可能的特征值++ $\lambda^2=c\lambda$`, R`++$\lambda=0$++：$Ax=0\Leftrightarrow\beta^{\mathrm T}x=0$，$n-1$ 个无关解`, R`++$\lambda=c$++：$A\alpha=c\alpha$；$c\neq0$ 时共 $n$ 个无关，能对角化`],
          refs: [
            { src: "讲义 例5.3 评注 p137", text: R`若秩 $r(A)=1$，则 $|\lambda E-A|=\lambda^n-\sum a_{ii}\lambda^{n-1}$，$\lambda_1=a_{11}+\cdots+a_{nn}$，$\lambda_2=\cdots=\lambda_n=0$` }
          ]
        },
        think: R`秩 1 矩阵是期末填空的常客，结论要背：$A^n=c^{n-1}A$，特征值 $c,0,\dots,0$`,
        first: R`$A^2=\alpha\beta^{\mathrm T}\alpha\beta^{\mathrm T}=(\beta^{\mathrm T}\alpha)\alpha\beta^{\mathrm T}$`,
        steps: [
          R`++证 $A^2=cA$++：$\beta^{\mathrm T}\alpha=\alpha^{\mathrm T}\beta=c$ 是数，$A^2=\alpha(\beta^{\mathrm T}\alpha)\beta^{\mathrm T}=cA$`,
          R`++特征值++：$A\xi=\lambda\xi\Rightarrow\lambda^2\xi=c\lambda\xi$，$\lambda=0$ 或 $c$；$r(A)=1$，$\lambda=0$ 的特征向量是 $\beta^{\mathrm T}x=0$ 的 $n-1$ 个无关解；又 $A\alpha=c\alpha$`,
          R`++$c\neq0$++：特征值 $c$（特征向量 $k\alpha$）、$0$（$n-1$ 重），共 $n$ 个无关特征向量，==能对角化==`,
          R`++$c=0$++：只有特征值 0，若能对角化则 $A=O$，与 $r(A)=1$ 矛盾，==不能对角化==`
        ],
        pitfall: R`!!$A^n=c^nA$!!（应是 $c^{n-1}$）；!!忘了讨论 $c=0$!!`,
        practice: R`教材 复习题3 第2(5)题；严选题 第5章 第15题（p58）（往年期末原题）、第21题（p59）；1.1 节题型 3（秩 1 求 $A^n$）`
      },
      {
        id: "t9", block: "b3", name: "列向量的关系 ⇒ 秩和 Ax = β 的通解",
        signal: R`给出 ==$A=(\alpha_1,\alpha_2,\alpha_3)$ 的列之间的关系==（如 $\alpha_3=\alpha_1+2\alpha_2$）和 ==特征值互不相同==`,
        example: { q: R`设三阶矩阵 $A=(\alpha_1,\alpha_2,\alpha_3)$ 有 3 个不同的特征值，且 $\alpha_3=\alpha_1+2\alpha_2$。① 证明 $r(A)=2$；② 若 $\beta=\alpha_1+\alpha_2+\alpha_3$，求方程组 $Ax=\beta$ 的通解。`, src: "教材 复习题3 第3(12)题（p113）（往年期末原题：2025秋A 第5题）" },
        idea: {
          key: R`==列关系 = 齐次解==：$\alpha_1+2\alpha_2-\alpha_3=0\Leftrightarrow A(1,2,-1)^{\mathrm T}=0$；==$\beta$ 的表示式 = 特解==。秩用「不同特征值 ⇒ 能对角化 ⇒ 秩 = 非零特征值个数」夹。`,
          how: [R`++上界++：列相关，$r(A)\leqslant2$`, R`++下界++：3 个不同特征值至多一个为 0，$A\sim\Lambda$，$r(A)\geqslant2$`, R`++基础解系++：$n-r=1$，取 $(1,2,-1)^{\mathrm T}$`, R`++特解++：$\beta=A(1,1,1)^{\mathrm T}$`],
          refs: [
            { src: "讲义 定理5.6 p133", text: R`$n$ 阶方阵 $A$ 可相似对角化的充分必要条件是 $A$ 有 $n$ 个线性无关的特征向量` }
          ]
        },
        think: R`「列的线性组合」和「$Ax$」是一回事：$x_1\alpha_1+x_2\alpha_2+x_3\alpha_3=Ax$。所以列关系直接给出解`,
        first: R`把 $\alpha_3=\alpha_1+2\alpha_2$ 写成 $A(1,2,-1)^{\mathrm T}=0$`,
        steps: [
          R`++$r(A)\leqslant2$++：$\alpha_1,\alpha_2,\alpha_3$ 线性相关`,
          R`++$r(A)\geqslant2$++：3 个不同特征值，$A$ 能对角化，$r(A)=r(\Lambda)$ = 非零特征值个数 $\geqslant2$（至多一个是 0）。所以 $r(A)=2$`,
          R`++齐次++：$Ax=0$ 的基础解系只有 1 个向量，$\eta=(1,2,-1)^{\mathrm T}$`,
          R`++特解++：$\beta=\alpha_1+\alpha_2+\alpha_3=A(1,1,1)^{\mathrm T}$`,
          R`++通解++：$x=(1,1,1)^{\mathrm T}+k(1,2,-1)^{\mathrm T}$，$k$ 任意`
        ],
        pitfall: R`!!直接说「有 0 特征值所以秩 2」!!（要说明能对角化，秩才等于非零特征值个数）`,
        practice: R`第 2 章 抽象方程组由特解写通解`
      },
      {
        id: "t10", block: "b3", name: "抽象矩阵等式求行列式：因式分解后用特征值",
        signal: R`给出 ==$A,B$ 满足的多项式等式== 和 $A$ 的特征值，求 $|A^2+BA|$ 之类`,
        example: { q: R`设 $A,B$ 为三阶矩阵，$a,b,c$ 是 $A$ 的三个特征值，且都不等于 $\frac12$，$A^2+2AB+A-B=E$，求 $|A^2+BA|$。`, src: "教材 复习题3 第3(4)题（p112）" },
        idea: {
          key: R`==目标式提公因式==：$A^2+BA=(A+B)A$；==条件式凑出 $A+B$==：把含 $B$ 的项凑成 $(2A-E)B$，得 ==$(2A-E)(A+B)=(A-E)^2$==，再取行列式。`,
          how: [R`++提因式++，看目标里缺谁的行列式`, R`++在条件里凑 $(\cdots)(A+B)$++`, R`++取行列式++，每个 $|f(A)|=\prod f(\lambda_i)$`],
          refs: [
            { src: "讲义 第5章 p130", text: R`$f(A)$ 的特征值是 $f(\lambda)$` }
          ]
        },
        think: R`$B$ 求不出来，只能求 $|A+B|$。条件里 $B$ 的项是 $2AB-B=(2A-E)B$，$\frac12$ 不是特征值正好保证 $2A-E$ 可逆`,
        first: R`$(2A-E)B=E-A-A^2$`,
        steps: [
          R`++凑++：$(2A-E)(A+B)=2A^2-A+(E-A-A^2)=A^2-2A+E=(A-E)^2$`,
          R`++取行列式++：$|2A-E||A+B|=|A-E|^2$；$|2A-E|=(2a-1)(2b-1)(2c-1)\neq0$`,
          R`++目标++：$|A^2+BA|=|A+B||A|=\frac{abc(a-1)^2(b-1)^2(c-1)^2}{(2a-1)(2b-1)(2c-1)}$（已用代码验算）`
        ],
        pitfall: R`!!$A^2+BA$ 提成 $A(A+B)$!!（$BA$ 的 $A$ 在右边，只能右提）`,
        practice: R`教材 复习题3 第4(7)题；1 章章末题型 4（矩阵方程先化简）`
      },
      /* ---------- ④ 证明题 ---------- */
      {
        id: "t11", block: "b4", name: "证 β, Aβ, A²β 线性无关（β 是特征向量之和）", exam: "2/10", examNote: "证明题：20秋A 第13题、23秋A 第15题原题",
        signal: R`==$\beta=\alpha_1+\alpha_2+\alpha_3$==，$\alpha_i$ 是不同特征值的特征向量，证 ==$\beta,A\beta,A^2\beta$ 无关==`,
        example: { q: R`设三阶矩阵 $A$ 有三个不同的特征值 $\lambda_1,\lambda_2,\lambda_3$，对应的特征向量依次为 $\alpha_1,\alpha_2,\alpha_3$，令 $\beta=\alpha_1+\alpha_2+\alpha_3$。证明 $\beta,A\beta,A^2\beta$ 线性无关。`, src: "教材 复习题3 第4(3)题（p114）（往年期末原题：2020秋A 第13题、2023秋A 第15题）" },
        idea: {
          key: R`==写成矩阵乘积==：$(\beta,A\beta,A^2\beta)=(\alpha_1,\alpha_2,\alpha_3)\begin{pmatrix}1&\lambda_1&\lambda_1^2\\1&\lambda_2&\lambda_2^2\\1&\lambda_3&\lambda_3^2\end{pmatrix}$，==右边是范德蒙德==，$\lambda_i$ 互不相同时可逆。`,
          how: [R`++算 $A\beta$、$A^2\beta$++：$A^k\beta=\sum\lambda_i^k\alpha_i$`, R`++写成 $(\alpha)V$++`, R`++$\alpha_i$ 无关（不同特征值）、$|V|\neq0$++ ⇒ 秩 3`],
          refs: [
            { src: "讲义 定理5.3 p133", text: R`如果 $\lambda_1,\lambda_2,\cdots,\lambda_m$ 是矩阵 $A$ 的互不相同的特征值，$\alpha_1,\alpha_2,\cdots,\alpha_m$ 分别是与之对应的特征向量，则 $\alpha_1,\alpha_2,\cdots,\alpha_m$ 线性无关` }
          ]
        },
        think: R`也可以设 $k_1\beta+k_2A\beta+k_3A^2\beta=0$，按 $\alpha_i$ 整理得三个方程，系数行列式还是范德蒙德。矩阵写法更短`,
        first: R`$A\beta=\lambda_1\alpha_1+\lambda_2\alpha_2+\lambda_3\alpha_3$，$A^2\beta=\lambda_1^2\alpha_1+\lambda_2^2\alpha_2+\lambda_3^2\alpha_3$`,
        steps: [
          R`++展开++：$A^k\beta=\lambda_1^k\alpha_1+\lambda_2^k\alpha_2+\lambda_3^k\alpha_3$（$k=0,1,2$）`,
          R`++写成乘积++：$(\beta,A\beta,A^2\beta)=(\alpha_1,\alpha_2,\alpha_3)V$，$V$ 第 $i$ 行是 $(1,\lambda_i,\lambda_i^2)$`,
          R`++两个可逆++：$\alpha_1,\alpha_2,\alpha_3$ 属于不同特征值，线性无关，$(\alpha_1,\alpha_2,\alpha_3)$ 可逆；$|V|=\prod_{i<j}(\lambda_j-\lambda_i)\neq0$`,
          R`++结论++：乘积可逆，$\beta,A\beta,A^2\beta$ 线性无关`
        ],
        pitfall: R`!!$V$ 写成按列排却按行算范德蒙德!!（转置行列式相同，不影响，但要写清）；!!忘了说 $\alpha_i$ 为什么无关!!`,
        practice: R`教材 复习题3 第4(4)题；第 2 章 线性无关证明`
      },
      {
        id: "t12", block: "b4", name: "证向量组线性无关：特征向量组、正交向量组",
        signal: R`==不同特征值的特征向量组合在一起==，或 ==两组向量互相正交==，证全体线性无关`,
        example: { q: R`设 $\lambda_1\neq\lambda_2$，$\alpha_1,\dots,\alpha_s$ 与 $\beta_1,\dots,\beta_r$ 分别是 $A$ 属于 $\lambda_1$ 与 $\lambda_2$ 的线性无关特征向量，证明 $\alpha_1,\dots,\alpha_s,\beta_1,\dots,\beta_r$ 线性无关。`, src: "教材 复习题3 第4(4)题（p114）" },
        idea: {
          key: R`设组合为 0，==把两组分别合成 $\gamma=\sum k_i\alpha_i$、$\delta=\sum l_j\beta_j$==，$\gamma+\delta=0$；==作用 $A$==（或 ==作内积==）得第二个方程，推出 $\gamma=\delta=0$，再用各组自己无关。`,
          how: [R`++设++ $\gamma+\delta=0$`, R`++左乘 $A$++：$\lambda_1\gamma+\lambda_2\delta=0$`, R`++消元++：$(\lambda_1-\lambda_2)\gamma=0\Rightarrow\gamma=0$，$\delta=0$`, R`++各组无关++ ⇒ 系数全 0`],
          refs: [
            { src: "讲义 定理5.9 p134", text: R`实对称矩阵 $A$ 的不同特征值 $\lambda_1,\lambda_2$ 所对应的特征向量 $\alpha_1,\alpha_2$ 必正交` }
          ]
        },
        think: R`正交版（复习题3 第4(2)题）：$\gamma=k_1\alpha_1+k_2\alpha_2=-(k_3\alpha_3+k_4\alpha_4)$，$\gamma$ 与自己正交，$[\gamma,\gamma]=0\Rightarrow\gamma=0$`,
        first: R`设 $\sum k_i\alpha_i+\sum l_j\beta_j=0$，记 $\gamma=\sum k_i\alpha_i$，$\delta=\sum l_j\beta_j$`,
        steps: [
          R`++设++：$\gamma+\delta=0$ ①`,
          R`++作用 $A$++：$A\gamma=\lambda_1\gamma$，$A\delta=\lambda_2\delta$，得 $\lambda_1\gamma+\lambda_2\delta=0$ ②`,
          R`++消元++：② $-\lambda_2\times$① 得 $(\lambda_1-\lambda_2)\gamma=0$，$\gamma=0$，从而 $\delta=0$`,
          R`++回到系数++：$\alpha_1,\dots,\alpha_s$ 无关，$k_i=0$；同理 $l_j=0$`
        ],
        pitfall: R`!!说「$\gamma$ 是属于 $\lambda_1$ 的特征向量」!!（$\gamma$ 可能是 0，特征向量必须非零，所以只写 $A\gamma=\lambda_1\gamma$）`,
        practice: R`教材 复习题3 第4(2)题；3.5 节 知识点「正交向量组线性无关」；严选题 第3章 自测第10题（p30）`
      },
      {
        id: "t13", block: "b4", name: "证 AB 与 BA 有相同的特征值",
        signal: R`证明 ==$AB$ 与 $BA$== 的特征值（或迹、特征多项式）相同`,
        example: { q: R`设 $A,B$ 都是 $n$ 阶方阵，证明 $AB$ 与 $BA$ 有相同的特征值。`, src: "教材 复习题3 第4(1)题（p114）" },
        idea: {
          key: R`==分 $\lambda\neq0$ 和 $\lambda=0$==：非零时把特征向量 $x$ 换成 $Bx$；零时用 $|AB|=|BA|$。`,
          how: [R`++$\lambda\neq0$++：$ABx=\lambda x$ 左乘 $B$，$BA(Bx)=\lambda(Bx)$，再证 $Bx\neq0$`, R`++$\lambda=0$++：$|AB|=|A||B|=|BA|$，一个为 0 另一个也为 0`, R`++对称++：反过来同理`],
          refs: [
            { src: "讲义 第5章 p130（2026 考研题）", text: R`设三阶矩阵 $A,B$ 满足 $AB+BA=A^2+B^2$，且 $A\neq B$（考 $AB$、$BA$ 关系的新题）` }
          ]
        },
        think: R`$Bx\neq0$ 是关键：若 $Bx=0$，则 $\lambda x=ABx=0$，$\lambda\neq0$ 推出 $x=0$，矛盾`,
        first: R`设 $ABx=\lambda x$，$x\neq0$`,
        steps: [
          R`++$\lambda\neq0$++：左乘 $B$ 得 $BA(Bx)=\lambda(Bx)$；若 $Bx=0$ 则 $\lambda x=0$，矛盾，所以 $Bx\neq0$，$\lambda$ 是 $BA$ 的特征值`,
          R`++$\lambda=0$++：$|AB|=0\Rightarrow|BA|=|B||A|=0$，0 也是 $BA$ 的特征值`,
          R`++反过来++：交换 $A,B$ 的地位同理`,
          R`++更强的结论++（不要求）：$|\lambda E-AB|=|\lambda E-BA|$，重数也相同`
        ],
        pitfall: R`!!漏掉 $\lambda=0$!!；!!说 $AB\sim BA$!!（$A$ 可逆时才成立）`,
        practice: R`本页知识点 p6`
      },
      {
        id: "t14", block: "b4", name: "由矩阵等式凑因式：证可逆、证 P⁻¹BP 对角",
        signal: R`给出 ==$A^2=E$、$AB=A+B$== 这类等式，证某矩阵可逆或也能对角化`,
        example: { q: R`设 $A,B$ 为 $n$ 阶实矩阵，$AB=A+B$，且存在可逆实矩阵 $P$ 使 $P^{-1}AP$ 为对角矩阵，证明 $P^{-1}BP$ 也是对角矩阵。`, src: "教材 复习题3 第4(7)题（p114）" },
        idea: {
          key: R`==补常数项凑成乘积 $=E$==：$AB-A-B+E=E$，即 ==$(A-E)(B-E)=E$==，所以 $B=E+(A-E)^{-1}$，是 $A$ 的函数，用同一个 $P$ 对角化。`,
          how: [R`++补项凑因式++，得 $(\cdots)(\cdots)=E$ 或 $=kE$`, R`++读出可逆和逆矩阵++`, R`++把要证的矩阵写成 $A$ 的函数++，$P^{-1}f(A)P=f(\Lambda)$`],
          refs: [
            { src: "讲义 例5.16 p146", text: R`因 $A^2-A-6E=O$，即 $(A-3E)(A+2E)=O$，于是 $r(A-3E)+r(A+2E)\leqslant n$` }
          ]
        },
        think: R`$AB=A+B$ 两边都有 $A$、$B$，移项后差一个 $E$ 就能因式分解；第 4(5) 题同理：$A^2=E\Rightarrow(3E-A)(3E+A)=9E-A^2=8E$`,
        first: R`$AB-A-B+E=E$，即 $(A-E)(B-E)=E$`,
        steps: [
          R`++凑++：$(A-E)(B-E)=AB-A-B+E=E$，所以 $A-E$ 可逆，$B=E+(A-E)^{-1}$`,
          R`++对角化++：$P^{-1}AP=\Lambda$，则 $P^{-1}(A-E)P=\Lambda-E$，且 $\Lambda-E$ 可逆（$|A-E|\neq0$）`,
          R`++代入++：$P^{-1}BP=E+P^{-1}(A-E)^{-1}P=E+(\Lambda-E)^{-1}$，是对角矩阵`
        ],
        pitfall: R`!!$(A-E)^{-1}$ 的对角化写成 $(\Lambda-E)^{-1}$ 之前不说明 $\Lambda-E$ 可逆!!`,
        practice: R`教材 复习题3 第4(5)题（$A^2=E$ 证 $3E-A$ 可逆）；24春A 第4题（$AB=A+B$ 求 $(A-E)^{-1}$）`
      }
    ],

    pitfalls: [
      { id: "e1", wrong: R`$A\sim B$，所以 $A$、$B$ 的特征向量相同`, why: R`$A\alpha=\lambda\alpha\Rightarrow B(P^{-1}\alpha)=\lambda P^{-1}\alpha$`, right: R`特征值相同，特征向量差一个 $P^{-1}$`, test: R`$P^{-1}AP=B$，$A\alpha=2\alpha$，$B$ 属于 2 的特征向量？`, ans: R`$P^{-1}\alpha$`, link: "知识点 相关矩阵的特征值表" },
      { id: "e2", wrong: R`$A^*$ 的特征值是 $|A|\lambda$`, why: R`$A^*=|A|A^{-1}$，$A^{-1}$ 的特征值是 $\frac1\lambda$`, right: R`$A^*$ 的特征值 $\frac{|A|}\lambda$`, test: R`$|A|=-4$，$\lambda=-3$，$A^*$ 的特征值？`, ans: R`$\frac43$`, link: "题型 2" },
      { id: "e3", wrong: R`特征值相同就相似`, why: R`相似要求同一个「标准形」；不能对角化的矩阵和对角矩阵特征值可以相同`, right: R`两个都能对角化且特征值相同，才相似`, test: R`$\begin{pmatrix}1&1\\0&1\end{pmatrix}$ 与 $E$ 相似吗？`, ans: R`不相似：与 $E$ 相似的只有 $E$`, link: "题型 4" },
      { id: "e4", wrong: R`能对角化就一定有 $n$ 个不同特征值`, why: R`$n$ 个不同特征值只是充分条件`, right: R`充要条件是 $n$ 个线性无关的特征向量`, test: R`$E$ 能对角化吗？特征值几个不同？`, ans: R`能；只有 1 个`, link: "知识点 相似的必要条件和对角化判定" },
      { id: "e5", wrong: R`$A=\alpha\beta^{\mathrm T}$，$A^n=(\beta^{\mathrm T}\alpha)^nA$`, why: R`$A^n$ 里有 $n-1$ 个 $\beta^{\mathrm T}\alpha$`, right: R`$A^n=(\beta^{\mathrm T}\alpha)^{n-1}A$`, test: R`$A=\begin{pmatrix}1&2\\2&4\end{pmatrix}$，$A^3=$？`, ans: R`$25A$`, link: "题型 8" },
      { id: "e6", wrong: R`$AP=PC$ 中 $C$ 的特征向量就是 $A$ 的特征向量`, why: R`$C\eta=\lambda\eta\Rightarrow A(P\eta)=\lambda(P\eta)$`, right: R`$A$ 的特征向量是 $P\eta$`, test: R`$P=(\alpha_1,\alpha_2)$，$C$ 属于 1 的特征向量 $(-2,1)^{\mathrm T}$，$A$ 的？`, ans: R`$-2\alpha_1+\alpha_2$`, link: "题型 3" },
      { id: "e7", wrong: R`$B^2=BA$，所以 $B=A$`, why: R`$B$ 不一定可逆，不能左消`, right: R`只能推 $B^n=BA^{n-1}$`, test: R`$B=O$ 满足 $B^2=BA$ 吗？`, ans: R`满足，任何 $A$ 都行`, link: "题型 7" }
    ],

    mixed: [
      { id: "m1", block: "b2", level: "选择", q: R`设 $A,B$ 可逆，且 $A$ 与 $B$ 相似，则下列结论错误的是 (A) $A^{\mathrm T}$ 与 $B^{\mathrm T}$ 相似　(B) $A^{-1}$ 与 $B^{-1}$ 相似　(C) $A+A^{\mathrm T}$ 与 $B+B^{\mathrm T}$ 相似　(D) $A-A^{-1}$ 与 $B-B^{-1}$ 相似`, src: "教材 复习题3 第1(1)题（p111，D 项按原题改）（往年期末原题：2025秋B 第9题）", hint: R`看能不能用同一个 $P$ 同时变过去。`, ans: R`(C)`, go: "t4" },
      { id: "m2", block: "b2", level: "选择", q: R`$n$ 阶矩阵 $A$ 有 $n$ 个不同特征值是 $A$ 与对角矩阵相似的 (A) 充分必要条件　(B) 充分而非必要条件　(C) 必要而非充分条件　(D) 既非充分也非必要条件`, src: "教材 复习题3 第1(2)题（p111）", hint: R`$E$ 能对角化，但特征值全相同。`, ans: R`(B)`, go: "p3" },
      { id: "m3", block: "b2", level: "选择", q: R`$n$ 阶矩阵 $A$ 相似于对角矩阵，则 (A) $A$ 可逆　(B) $A$ 是实对称矩阵　(C) $A$ 有 $n$ 个不同特征值　(D) $A$ 有 $n$ 个线性无关的特征向量`, src: "教材 复习题3 第1(3)题（p111）", hint: R`对角化的充要条件。$O$ 也能对角化。`, ans: R`(D)`, go: "p3" },
      { id: "m4", block: "b2", level: "选择", q: R`设 $A$ 为正交矩阵，则下列说法不正确的是 (A) $|A|=1$　(B) $A$ 可逆　(C) $A$ 的列向量相互正交　(D) $A$ 的行向量相互正交`, src: "教材 复习题3 第1(4)题（p111）", hint: R`$A^{\mathrm T}A=E$ 取行列式得 $|A|^2=1$。`, ans: R`(A)：$|A|=\pm1$`, go: "3.5:p9" },
      { id: "m5", block: "b2", level: "选择", q: R`下列矩阵中不是正交矩阵的是 (A) $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$　(B) $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$　(C) $\begin{pmatrix}0&1\\1&0\end{pmatrix}$　(D) $\begin{pmatrix}1&-1\\1&1\end{pmatrix}$`, src: "教材 复习题3 第1(5)题（p112）", hint: R`看每列是不是单位向量。`, ans: R`(D)：列长度 $\sqrt2$`, go: "3.5:t2" },
      { id: "m6", block: "b1", level: "填空", q: R`三阶矩阵 $A$ 与 $B$ 相似，$A$ 的特征值为 $1,2,5$，则 $|B^{-1}|=$ ____。`, src: "教材 复习题3 第2(1)题（p112）", hint: R`相似矩阵行列式相同，$|B|=1\cdot2\cdot5$。`, ans: R`$\frac1{10}$`, go: "t2" },
      { id: "m7", block: "b2", level: "填空", q: R`设 $Q=\begin{pmatrix}-\frac1{\sqrt2}&-\frac1{\sqrt6}&\frac1{\sqrt3}\\\frac1{\sqrt2}&-\frac1{\sqrt6}&\frac1{\sqrt3}\\0&\frac2{\sqrt6}&\frac1{\sqrt3}\end{pmatrix}$，$x=(1,2,2)^{\mathrm T}$，则 $\|Qx\|=$ ____。`, src: "教材 复习题3 第2(2)题（p112）", hint: R`先验证 $Q$ 正交；正交变换保长度。`, ans: R`$3$`, go: "3.5:t3" },
      { id: "m8", block: "b2", level: "填空", q: R`设 $A=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$，则 $A^{-1}=$ ____。`, src: "教材 复习题3 第2(3)题（p112）", hint: R`$A$ 是正交矩阵，$A^{-1}=A^{\mathrm T}$。`, ans: R`$\begin{pmatrix}\cos\theta&\sin\theta\\-\sin\theta&\cos\theta\end{pmatrix}$`, go: "3.5:p7" },
      { id: "m9", block: "b3", level: "填空", q: R`设 $A$ 为二阶矩阵，$\alpha_1,\alpha_2$ 线性无关，$A\alpha_1=0$，$A\alpha_2=2\alpha_1+\alpha_2$，则 $A$ 的特征值为 ____。`, src: "教材 复习题3 第2(4)题（p112）；严选题 第5章 第17题（p58）", hint: R`$A(\alpha_1,\alpha_2)=(\alpha_1,\alpha_2)\begin{pmatrix}0&2\\0&1\end{pmatrix}$。`, ans: R`$0,1$`, go: "t3" },
      { id: "m10", block: "b3", level: "填空", q: R`设 $\alpha$ 为三维单位列向量，则 $r(E-\alpha\alpha^{\mathrm T})=$ ____。`, src: "教材 复习题3 第2(5)题（p112）", hint: R`$\alpha\alpha^{\mathrm T}$ 秩 1，特征值 $\alpha^{\mathrm T}\alpha=1,0,0$；$E-\alpha\alpha^{\mathrm T}$ 是实对称，能对角化。`, ans: R`$2$：特征值 $0,1,1$`, go: "t8" },
      { id: "m11", block: "b1", level: "解答", q: R`设 $A=\begin{pmatrix}a&-1&c\\5&b&3\\1-c&0&-a\end{pmatrix}$，$|A|=-1$，$A^*$ 有特征值 $\lambda_0$，属于 $\lambda_0$ 的特征向量为 $\alpha=(-1,-1,1)^{\mathrm T}$，求 $a,b,c,\lambda_0$。`, src: "教材 复习题3 第3(1)题（p112）", hint: R`左乘 $A$：$A\alpha=\frac{|A|}{\lambda_0}\alpha$。`, ans: R`$a=c=2$，$b=-3$，$\lambda_0=1$`, go: "t1" },
      { id: "m12", block: "b1", level: "解答", q: R`设 $\alpha=(1,k,1)^{\mathrm T}$ 是 $A=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}$ 的逆矩阵 $A^{-1}$ 的特征向量，求 $k$。`, src: "教材 复习题3 第3(2)题（p112）；严选题 第5章 第23题（p59）", hint: R`$\alpha$ 也是 $A$ 的特征向量：$A\alpha=\mu\alpha$，列两个方程消 $\mu$。`, ans: R`$k=-2$ 或 $k=1$`, go: "t1" },
      { id: "m13", block: "b1", level: "填空", q: R`设四阶方阵 $A$ 满足 $|3E+A|=0$，$AA^{\mathrm T}=2E$，$|A|<0$，求 $A^*$ 的一个特征值。`, src: "教材 复习题3 第3(3)题（p112）", hint: R`$\lambda=-3$，$|A|^2=16$。`, ans: R`$\frac43$`, go: "t2" },
      { id: "m14", block: "b3", level: "解答", q: R`设 $A,B$ 为三阶矩阵，$a,b,c$ 是 $A$ 的三个特征值且都不等于 $\frac12$，$A^2+2AB+A-B=E$，求 $|A^2+BA|$。`, src: "教材 复习题3 第3(4)题（p112）", hint: R`$(2A-E)(A+B)=(A-E)^2$。`, ans: R`$\frac{abc(a-1)^2(b-1)^2(c-1)^2}{(2a-1)(2b-1)(2c-1)}$`, go: "t10" },
      { id: "m15", block: "b3", level: "解答", q: R`设三阶矩阵 $A$ 与三维列向量 $\alpha$ 使 $\alpha,A\alpha,A^2\alpha$ 线性无关，且 $A^3\alpha=3A\alpha-2A^2\alpha$。① 记 $P=(\alpha,A\alpha,A^2\alpha)$，设 $A=PBP^{-1}$，求 $B$；② 计算 $|A+E|$。`, src: "教材 复习题3 第3(5)题（p112）；严选题 第5章 第26题（p60）", hint: R`按列写 $AP$，第 3 列用已知式替换。`, ans: R`$B=\begin{pmatrix}0&0&0\\1&0&3\\0&1&-2\end{pmatrix}$，$|A+E|=-4$`, go: "t3" },
      { id: "m16", block: "b2", level: "解答", q: R`设 $A=\begin{pmatrix}0&-1&4\\-1&3&a\\4&a&0\end{pmatrix}$，正交矩阵 $Q$ 使 $Q^{\mathrm T}AQ$ 为对角矩阵，且 $Q$ 的第一列为 $\frac1{\sqrt6}(1,2,1)^{\mathrm T}$，求 $a$ 和 $Q$。`, src: "教材 复习题3 第3(6)题（p113）", hint: R`$Q$ 的第一列是特征向量：$A(1,2,1)^{\mathrm T}=\lambda(1,2,1)^{\mathrm T}$。`, ans: R`$a=-1$；特征值 $2,5,-4$，$Q=\begin{pmatrix}\frac1{\sqrt6}&\frac1{\sqrt3}&-\frac1{\sqrt2}\\\frac2{\sqrt6}&-\frac1{\sqrt3}&0\\\frac1{\sqrt6}&\frac1{\sqrt3}&\frac1{\sqrt2}\end{pmatrix}$`, go: "3.5:t6" },
      { id: "m17", block: "b2", level: "解答", q: R`已知 $A=\begin{pmatrix}0&2&-3\\-1&3&-3\\1&-2&a\end{pmatrix}$ 与 $B=\begin{pmatrix}1&-2&0\\0&b&0\\0&3&1\end{pmatrix}$ 相似。① 求 $a,b$；② 求可逆矩阵 $P$ 使 $P^{-1}AP$ 为对角矩阵。`, src: "教材 复习题3 第3(7)题（p113）（往年期末原题：2020秋A 第11题）", hint: R`迹和行列式各列一个方程。`, ans: R`$a=4$，$b=5$；$P=\begin{pmatrix}2&-3&-1\\1&0&-1\\0&1&1\end{pmatrix}$，$P^{-1}AP=\mathrm{diag}(1,1,5)$`, go: "t5" },
      { id: "m18", block: "b2", level: "解答", q: R`设 $A=\begin{pmatrix}0&-1&1\\2&-3&0\\0&0&0\end{pmatrix}$。① 求 $A^{99}$；② 设三阶矩阵 $B=(\alpha_1,\alpha_2,\alpha_3)$ 满足 $B^2=BA$，记 $B^{100}=(\beta_1,\beta_2,\beta_3)$，将 $\beta_1,\beta_2,\beta_3$ 表示为 $\alpha_1,\alpha_2,\alpha_3$ 的线性组合。`, src: "教材 复习题3 第3(8)题（p113）", hint: R`① 特征值 $0,-1,-2$，对角化；② $B^{100}=BA^{99}$。`, ans: R`$A^{99}=\begin{pmatrix}2^{99}-2&1-2^{99}&2-2^{98}\\2^{100}-2&1-2^{100}&2-2^{99}\\0&0&0\end{pmatrix}$；$\beta_1=(2^{99}-2)\alpha_1+(2^{100}-2)\alpha_2$，$\beta_2=(1-2^{99})\alpha_1+(1-2^{100})\alpha_2$，$\beta_3=(2-2^{98})\alpha_1+(2-2^{99})\alpha_2$`, go: "t7" },
      { id: "m19", block: "b2", level: "解答", q: R`设 $A\begin{pmatrix}x_1\\x_2\\x_3\end{pmatrix}=\begin{pmatrix}x_1+x_2+x_3\\2x_1-x_2+x_3\\x_2-x_3\end{pmatrix}$。① 求 $A$；② 求可逆矩阵 $P$ 及对角矩阵 $\Lambda$，使 $P^{-1}AP=\Lambda$。`, src: "教材 复习题3 第3(9)题（p113）", hint: R`系数按行写成 $A$；$|\lambda E-A|=(\lambda+2)(\lambda+1)(\lambda-2)$。`, ans: R`$A=\begin{pmatrix}1&1&1\\2&-1&1\\0&1&-1\end{pmatrix}$；$P=\begin{pmatrix}0&-1&4\\-1&0&3\\1&2&1\end{pmatrix}$，$\Lambda=\mathrm{diag}(-2,-1,2)$`, go: "3.6:t1" },
      { id: "m20", block: "b2", level: "解答", q: R`设 $A=\begin{pmatrix}2&0&0\\1&3&1\\-1&1&3\end{pmatrix}$，$A^{10}=(b_{ij})$，求 $b_{22}$。`, src: "教材 复习题3 第3(10)题（p113）", hint: R`$\lambda=2$ 二重但只有 1 个无关特征向量；看右下 2 阶块。`, ans: R`$524800=\frac{2^{10}+4^{10}}2$`, go: "t6" },
      { id: "m21", block: "b3", level: "解答", q: R`设 $A=\alpha\beta^{\mathrm T}$，$\alpha,\beta$ 为 $n$ 维非零列向量。① 证明 $A^2=cA$，$c=\alpha^{\mathrm T}\beta$；② 求 $A$ 的特征值与特征向量，判断能否对角化。`, src: "教材 复习题3 第3(11)题（p113）", hint: R`中间的 $\beta^{\mathrm T}\alpha$ 是数；$\lambda=0$ 的特征向量是 $\beta^{\mathrm T}x=0$ 的解。`, ans: R`特征值 $c$（特征向量 $k\alpha$）和 $0$（$n-1$ 重，$\beta^{\mathrm T}x=0$ 的非零解）；$c\neq0$ 能对角化，$c=0$ 不能`, go: "t8" },
      { id: "m22", block: "b3", level: "解答", q: R`设三阶矩阵 $A=(\alpha_1,\alpha_2,\alpha_3)$ 有 3 个不同的特征值，且 $\alpha_3=\alpha_1+2\alpha_2$。① 证明 $r(A)=2$；② 若 $\beta=\alpha_1+\alpha_2+\alpha_3$，求 $Ax=\beta$ 的通解。`, src: "教材 复习题3 第3(12)题（p113）（往年期末原题：2025秋A 第5题）", hint: R`列关系就是齐次解；能对角化时秩 = 非零特征值个数。`, ans: R`$x=(1,1,1)^{\mathrm T}+k(1,2,-1)^{\mathrm T}$`, go: "t9" },
      { id: "m23", block: "b3", level: "解答", q: R`设 $A$ 为二阶矩阵，$P=(\alpha,A\alpha)$，$\alpha$ 是非零向量且不是 $A$ 的特征向量。① 证明 $P$ 可逆；② 若 $A^2\alpha+A\alpha-6\alpha=0$，求 $P^{-1}AP$，并判断 $A$ 是否相似于对角矩阵。`, src: "教材 复习题3 第3(13)题（p113）", hint: R`① 若 $A\alpha=k\alpha$ 则 $\alpha$ 是特征向量；② $AP=(A\alpha,A^2\alpha)=P\begin{pmatrix}0&6\\1&-1\end{pmatrix}$。`, ans: R`$P^{-1}AP=\begin{pmatrix}0&6\\1&-1\end{pmatrix}$，特征值 $2,-3$ 不同，$A$ 能对角化`, go: "t3" },
      { id: "m24", block: "b4", level: "证明", q: R`设 $A,B$ 是 $n$ 阶矩阵，证明 $AB$ 与 $BA$ 有相同的特征值。`, src: "教材 复习题3 第4(1)题（p114）", hint: R`$\lambda\neq0$ 时看 $Bx$；$\lambda=0$ 时看行列式。`, ans: R`见题型 13`, go: "t13" },
      { id: "m25", block: "b4", level: "证明", q: R`$n$ 维向量 $\alpha_1,\alpha_2$ 线性无关，$\alpha_3,\alpha_4$ 线性无关，且 $\alpha_1,\alpha_2$ 分别与 $\alpha_3,\alpha_4$ 正交，证明 $\alpha_1,\alpha_2,\alpha_3,\alpha_4$ 线性无关。`, src: "教材 复习题3 第4(2)题（p114）", hint: R`设 $\gamma=k_1\alpha_1+k_2\alpha_2=-(k_3\alpha_3+k_4\alpha_4)$，算 $[\gamma,\gamma]$。`, ans: R`$[\gamma,\gamma]=0\Rightarrow\gamma=0$，再用两组各自无关`, go: "t12" },
      { id: "m26", block: "b4", level: "证明", q: R`三阶矩阵 $A$ 有三个不同的特征值，对应特征向量 $\alpha_1,\alpha_2,\alpha_3$，$\beta=\alpha_1+\alpha_2+\alpha_3$，证明 $\beta,A\beta,A^2\beta$ 线性无关。`, src: "教材 复习题3 第4(3)题（p114）（往年期末原题：2020秋A 第13题、2023秋A 第15题）", hint: R`$(\beta,A\beta,A^2\beta)=(\alpha_1,\alpha_2,\alpha_3)V$，$V$ 是范德蒙德。`, ans: R`见题型 11`, go: "t11" },
      { id: "m27", block: "b4", level: "证明", q: R`$\lambda_1\neq\lambda_2$，$\alpha_1,\dots,\alpha_s$ 与 $\beta_1,\dots,\beta_r$ 分别为 $A$ 属于 $\lambda_1$ 与 $\lambda_2$ 的线性无关特征向量，证明 $\alpha_1,\dots,\alpha_s,\beta_1,\dots,\beta_r$ 线性无关。`, src: "教材 复习题3 第4(4)题（p114）", hint: R`把两组分别合成 $\gamma$、$\delta$，作用 $A$。`, ans: R`见题型 12`, go: "t12" },
      { id: "m28", block: "b4", level: "证明", q: R`设 $A^2=E$，证明 $3E-A$ 可逆。`, src: "教材 复习题3 第4(5)题（p114）", hint: R`$(3E-A)(3E+A)=9E-A^2$。`, ans: R`$(3E-A)(3E+A)=8E$，$(3E-A)^{-1}=\frac18(3E+A)$`, go: "t14" },
      { id: "m29", block: "b4", level: "证明", q: R`设三阶矩阵 $A$ 满足 $A\alpha_1=0$，$A\alpha_2=2\alpha_1+\alpha_3$，$A\alpha_3=-\alpha_1+3\alpha_2-\alpha_3$，$\alpha_1,\alpha_2,\alpha_3$ 线性无关。证明 $A$ 能相似对角化，并写出对角矩阵。`, src: "教材 复习题3 第4(6)题（p114）", hint: R`$A\sim C=\begin{pmatrix}0&2&-1\\0&0&3\\0&1&-1\end{pmatrix}$。`, ans: R`$|\lambda E-C|=\lambda(\lambda^2+\lambda-3)$，三个不同特征值 $0,\frac{-1\pm\sqrt{13}}2$，能对角化，$\Lambda=\mathrm{diag}\left(0,\frac{-1+\sqrt{13}}2,\frac{-1-\sqrt{13}}2\right)$`, go: "t3" },
      { id: "m30", block: "b4", level: "证明", q: R`设 $A,B$ 为 $n$ 阶实矩阵，$AB=A+B$，存在可逆实矩阵 $P$ 使 $P^{-1}AP$ 为对角矩阵，证明 $P^{-1}BP$ 也是对角矩阵。`, src: "教材 复习题3 第4(7)题（p114）", hint: R`$(A-E)(B-E)=E$。`, ans: R`$P^{-1}BP=E+(\Lambda-E)^{-1}$`, go: "t14" }
    ]
  });
})();
