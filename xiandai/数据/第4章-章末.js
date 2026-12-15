/*
类型: 题型
标题: 线性代数 第4章 章末 —— 第四章复习与考研难度提升
科目: 线性代数
写入者: 线性代数科目项目
创建日期: 2026-12-15
更新日期: 2026-12-15
状态: 完成

和第1章章末同一格式：全章思维导图、题型板块关系图、教材没讲透的结论、综合题型卡（标「研」）、全章易错点、
混合自测（教材「复习题 4」p130–132 全部 23 小题，题源写「教材 复习题4 第几题」，「对应题型」可跳回各小节）。
4.3 节（p126–129）恆没拍照，本页不涉及。页码一律是印刷页。教材 = 学校教材《线性代数》（第2版）第4章；
李永乐讲义 = 李永乐《线性代数辅导讲义》第6章（页码 = 转换稿页尾标记减 1）。张宇的书不再用。
所有数字答案已用代码（sympy）验算。
*/
(function () {
  const R = String.raw;
  KB.addChapterEnd({
    chapter: 4,
    pages: "教材 p115–125、复习题4 p130–132；李永乐讲义 第6章 p164–190",
    sources: ["教材 第4章 4.1–4.2、复习题4（p130–132）", "李永乐讲义 第6章 例6.7（p171–173）、例6.20–6.23（p183–185）、矩阵的等价相似合同（p186–187）、练习题（p189–190）", "江南期末真题 2020 后 10 份（二次型部分）"],
    updated: "2026-12-15",

    mindmap: {
      title: "第四章复习导图",
      main: R`一条主线：二次型 $\leftrightarrow$ 对称矩阵；可逆变换 $\leftrightarrow$ 合同；化标准形就是把对称矩阵合同成对角阵。正交变换给出特征值（期末考这个），配方法只保证正负个数；惯性定理说正负个数不变，于是有唯一的规范形。正定是「正惯性指数 $=n$」，判别用顺序主子式（具体）或特征值（抽象），证明用定义。`,
      root: "第四章 二次型",
      go: "4.1",
      branches: [
        { label: "二次型与合同", go: "4.1", kids: [
          { label: "4.1 二次型及其矩阵", go: "4.1", kids: [
            { label: "写二次型的矩阵", go: "4.1:p2" },
            { label: "二次型的秩", go: "4.1:p3" },
            { label: "可逆变换 · 矩阵合同", go: "4.1:p5" }
          ] }
        ] },
        { label: "标准形与规范形", go: "4.1", kids: [
          { label: "4.1 化标准形", go: "4.1:p6", kids: [
            { label: "主轴定理", go: "4.1:p6" },
            { label: "正交变换法（期末）", go: "4.1:t2" },
            { label: "配方法", go: "4.1:p8" },
            { label: "惯性定理", go: "4.1:p9" },
            { label: "规范形唯一", go: "4.1:p10" }
          ] }
        ] },
        { label: "正定", go: "4.2", kids: [
          { label: "4.2 正定二次型", go: "4.2", kids: [
            { label: "定义 · 可逆变换不变", go: "4.2:p1" },
            { label: "等价条件", go: "4.2:p5" },
            { label: "顺序主子式（期末）", go: "4.2:t1" },
            { label: "必要条件", go: "4.2:p8" },
            { label: "正定矩阵的运算", go: "4.2:p9" },
            { label: "证明正定（期末）", go: "4.2:t5" }
          ] }
        ] },
        { label: "章末题型板块", go: "b1", kids: [
          { label: "① 二次型与合同", go: "b1" },
          { label: "② 标准形与规范形", go: "b2" },
          { label: "③ 正定", go: "b3" }
        ] }
      ]
    },

    /* 小节页顶部显示「章末考研同类」：小节号 → 本页题型号 */
    sectionLinks: {
      "4.1": ["t1", "t2"],
      "4.2": ["t3", "t4", "t5", "t6"]
    },

    blocks: [
      { id: "b1", name: "① 二次型与合同" },
      { id: "b2", name: "② 标准形与规范形" },
      { id: "b3", name: "③ 正定" }
    ],

    framework: {
      title: "考研题型板块",
      main: R`三个板块顺着走：① 把二次型翻译成对称矩阵，可逆变换翻译成合同；② 用正交变换（$Q^{\mathrm T}AQ=Q^{-1}AQ$，合同又相似）把矩阵对角化，系数就是特征值，这一步把第3章的正交对角化全部搬过来；③ 正定是「特征值全正」，所以 ② 的工具能直接判正定、求最值、开平方根。综合题常把「相似、合同、正定」放在一起考区别。`,
      nodes: [
        { id: "B1", go: "b1", col: 0, row: 0, kind: "build", label: "① 二次型与合同", sub: R`$f=x^{\mathrm T}Ax$ · $C^{\mathrm T}AC$` },
        { id: "B2", go: "b2", col: 1, row: 0, kind: "map", label: "② 标准形与规范形", sub: "正交变换 · 惯性定理" },
        { id: "B3", go: "b3", col: 2, row: 0, kind: "prop", label: "③ 正定", sub: "主子式 · 特征值 · 定义" },
        { id: "S3", go: "b2", col: 1, row: 1, kind: "func", label: "第3章 正交对角化", sub: R`$Q^{-1}AQ=\Lambda$` }
      ],
      edges: [
        { from: "B1", to: "B2", label: "合同成对角阵" },
        { from: "S3", to: "B2", label: "正交变换 = 正交对角化" },
        { from: "B2", to: "B3", label: "特征值全正" },
        { from: "B1", to: "B3", label: "与 E 合同" }
      ],
      keys: [
        { q: R`等价、相似、合同三者有什么关系？`, a: R`同型矩阵等价 $\Leftrightarrow$ 秩相同；实对称矩阵合同 $\Leftrightarrow$ 正、负惯性指数相同；实对称矩阵相似 $\Leftrightarrow$ 特征值相同。实对称矩阵：相似 $\Rightarrow$ 合同 $\Rightarrow$ 等价，反过来都不成立（李永乐讲义 p186–187）` },
        { q: R`为什么正交变换化出来的系数一定是特征值？`, a: R`$Q$ 正交时 $Q^{\mathrm T}=Q^{-1}$，所以 $Q^{\mathrm T}AQ=\Lambda$ 既是合同又是相似，相似矩阵特征值相同（教材 定理4.2 p117；李永乐讲义 定理6.1 后 p166）` },
        { q: R`$\frac{x^{\mathrm T}Ax}{x^{\mathrm T}x}$ 的最大、最小值是什么？`, a: R`分别是 $A$ 的最大、最小特征值，在对应特征向量处取到（教材 复习题4 第3(6)题 p132；⚠️未核验：一般 $n$ 阶的结论是克的推论，证明见题型 1）` },
        { q: R`正定矩阵能写成哪些乘积形式？`, a: R`$A=C^{\mathrm T}C$（$C$ 可逆）；$A=B^2$（$B$ 正定，唯一）⚠️「唯一」未核验（教材 复习题4 第4(3)题 p132；李永乐讲义 例6.20、6.21 p183–184）` }
      ]
    },

    points: [
      {
        group: "① 二次型与合同",
        items: [
          {
            id: "p1", kind: "结论", name: "等价、相似、合同的关系", page: "李永乐讲义 第6章 p186–187",
            body: R`$A$、$B$ 为 $n$ 阶实对称矩阵：==相似 $\Leftrightarrow$ 特征值相同==；==合同 $\Leftrightarrow$ $p$、$q$ 分别相同==；==等价 $\Leftrightarrow$ 秩相同==。相似 $\Rightarrow$ 合同 $\Rightarrow$ 等价。`,
            notes: [
              R`例：$\mathrm{diag}(1,2)$ 与 $\mathrm{diag}(1,4)$ 等价、合同，但不相似（李永乐讲义 p187）`,
              R`$B=C^{\mathrm T}AC$ 且 $C$ 正交时，$A$、$B$ 相似且合同：秩、迹、特征值相同，但==特征向量一般不同==（教材 复习题4 第2(5)题 p131）`
            ],
            quiz: R`$\mathrm{diag}(1,-1)$ 与 $\mathrm{diag}(2,-3)$ 合同吗？相似吗？`
          }
        ]
      },
      {
        group: "② 标准形与规范形",
        items: [
          {
            id: "p2", kind: "结论", name: "瑞利商的最值", page: "教材 复习题4 第3(6)题 p132；李永乐讲义 例6.7 p171–173",
            body: R`$A$ 实对称，特征值 $\lambda_1\leqslant\cdots\leqslant\lambda_n$，则 $x\neq0$ 时 ==$\lambda_1\leqslant\frac{x^{\mathrm T}Ax}{x^{\mathrm T}x}\leqslant\lambda_n$==；等价地，$x^{\mathrm T}x=1$ 时 $f$ 的最小、最大值是 $\lambda_1$、$\lambda_n$。⚠️未核验（一般形式是克的归纳）`,
            notes: [
              R`证明关键：正交变换 $x=Qy$ ==不改变长度==，$x^{\mathrm T}x=y^{\mathrm T}y$，而 $f=\sum\lambda_iy_i^2$`,
              R`$x^{\mathrm T}x=c$ 时，最大值是 $c\lambda_n$`
            ],
            quiz: R`$f=2x_1^2+3x_2^2$ 在 $x_1^2+x_2^2=1$ 上的最大值？`
          }
        ]
      },
      {
        group: "③ 正定",
        items: [
          {
            id: "p3", kind: "结论", name: "正定矩阵的平方根", page: "李永乐讲义 例6.21 p183–184；教材 复习题4 第3(8)题 p132",
            body: R`$A$ 正定，$Q^{\mathrm T}AQ=\mathrm{diag}(\lambda_1,\cdots,\lambda_n)$，则 ==$B=Q\,\mathrm{diag}(\sqrt{\lambda_1},\cdots,\sqrt{\lambda_n})\,Q^{\mathrm T}$== 是正定矩阵且 $B^2=A$。`,
            notes: [
              R`只要求 $X$ 实对称（不要求正定）时，$\sqrt{\lambda_i}$ 前的正负号可以任取，三阶特征值互不相同时有 8 个解 ⚠️未核验`,
              R`验证：$B^2=Q\,\mathrm{diag}(\sqrt{\lambda_i})\,Q^{\mathrm T}Q\,\mathrm{diag}(\sqrt{\lambda_i})\,Q^{\mathrm T}=Q\,\mathrm{diag}(\lambda_i)\,Q^{\mathrm T}=A$`
            ],
            quiz: R`$A=\mathrm{diag}(4,9)$ 的正定平方根是什么？`
          },
          {
            id: "p4", kind: "结论", name: "BᵀAB 正定 ⇔ r(B) = n", page: "教材 复习题4 第4(1)题 p132；李永乐讲义 练习1 p185",
            body: R`$A$ 为 $m$ 阶正定矩阵，$B$ 为 $m\times n$ 实矩阵，则 ==$B^{\mathrm T}AB$ 正定 $\Leftrightarrow r(B)=n$==（$B$ 列满秩）。特别地 $A=E$：$B^{\mathrm T}B$ 正定 $\Leftrightarrow r(B)=n$。`,
            notes: [
              R`桥梁：==$r(B)=n\Leftrightarrow Bx=0$ 只有零解 $\Leftrightarrow x\neq0$ 时 $Bx\neq0$==`,
              R`$B$ 是方阵时就是「$B$ 可逆」：江南期末 24春A 第14题（$A$ 可逆 $\Rightarrow A^{\mathrm T}A$ 正定）`
            ],
            quiz: R`$B$ 为 $2\times3$ 矩阵，$B^{\mathrm T}B$ 可能正定吗？`
          }
        ]
      }
    ],

    types: [
      /* ---------- ② 标准形与规范形 ---------- */
      {
        id: "t1", block: "b2", name: "研 · 用正交变换求二次型的条件最值",
        signal: R`「证明 $\min\limits_{x\neq0}\frac{f(x)}{x^{\mathrm T}x}=\cdots$」「求 $f$ 在 $x^{\mathrm T}x=1$ 上的最大值」`,
        example: { q: R`已知二次型 $f(x_1,x_2,x_3)=3x_1^2+4x_2^2+3x_3^2+2x_1x_3$。① 求正交变换 $x=Qy$ 将 $f$ 化为标准形；② 证明 $\min\limits_{x\neq0}\frac{f(x)}{x^{\mathrm T}x}=2$。`, src: "教材 复习题4 第3(6)题（p132）" },
        idea: {
          key: R`==正交变换不改变长度==：$x=Qy$ 时 $x^{\mathrm T}x=y^{\mathrm T}y$，于是 $\frac{f}{x^{\mathrm T}x}=\frac{\sum\lambda_iy_i^2}{\sum y_i^2}$，夹在最小、最大特征值之间。`,
          how: [
            R`++用正交变换化成 $\sum\lambda_iy_i^2$++`,
            R`++写 $x^{\mathrm T}x=y^{\mathrm T}Q^{\mathrm T}Qy=y^{\mathrm T}y$++`,
            R`++放缩：$\lambda_{\min}\sum y_i^2\leqslant\sum\lambda_iy_i^2\leqslant\lambda_{\max}\sum y_i^2$++`,
            R`++取对应特征向量说明能取到等号++`
          ],
          refs: [
            { src: "李永乐讲义 第6章 例6.7 p171–173", text: R`例6.7 (3) 求 $f$ 在 $x^{\mathrm T}x$ 为定值时的最大值：先用正交变换化成标准形，再用 $x^{\mathrm T}x=y^{\mathrm T}y$` }
          ]
        },
        think: R`$x\neq0$ 的分式没法直接求导，换到 $y$ 坐标后分子分母都是平方和，一眼能放缩`,
        first: R`$A=\begin{pmatrix}3&0&1\\0&4&0\\1&0&3\end{pmatrix}$，特征值 $2,4,4$`,
        steps: [
          R`++求特征向量++：$\lambda=2$：$(-1,0,1)^{\mathrm T}$；$\lambda=4$：$(0,1,0)^{\mathrm T}$、$(1,0,1)^{\mathrm T}$（已正交）`,
          R`++拼 $Q$++：$Q=\begin{pmatrix}-\frac1{\sqrt2}&0&\frac1{\sqrt2}\\0&1&0\\\frac1{\sqrt2}&0&\frac1{\sqrt2}\end{pmatrix}$，$f=2y_1^2+4y_2^2+4y_3^2$（已用代码验算）`,
          R`++换长度++：$x\neq0\Leftrightarrow y\neq0$，$x^{\mathrm T}x=y^{\mathrm T}y$`,
          R`++放缩++：$\frac{f}{x^{\mathrm T}x}=\frac{2y_1^2+4y_2^2+4y_3^2}{y_1^2+y_2^2+y_3^2}\geqslant2$`,
          R`++取等++：$y=(1,0,0)^{\mathrm T}$，即 $x=\frac1{\sqrt2}(-1,0,1)^{\mathrm T}$ 时等于 2，所以最小值是 2`
        ],
        pitfall: R`!!只证了 $\geqslant2$，没说明能取到!!；!!用一般可逆变换（配方法）代替正交变换!!，长度会变`,
        practice: R`教材 复习题4 第3(6)题（p132）；李永乐讲义 例6.7（p171–173）`
      },
      /* ---------- ① 二次型与合同 ---------- */
      {
        id: "t2", block: "b1", name: "判断等价、相似、合同",
        signal: R`「下列矩阵中与 $A$ 合同（相似）的是」「$B=C^{\mathrm T}AC$，下列结论不成立的是」`,
        example: { q: R`设 $A$ 是 $n$ 阶矩阵，$C$ 是 $n$ 阶正交矩阵，若 $B=C^{\mathrm T}AC$，则下列结论中不成立的是（ ）。A. $A$ 与 $B$ 有相同的秩　B. $A$ 与 $B$ 有相同的迹　C. $A$ 与 $B$ 有相同的特征值　D. $A$ 与 $B$ 有相同的特征向量`, src: "教材 复习题4 第2(5)题（p131）" },
        idea: {
          key: R`==先认清是哪一种关系，再拿它保持的量去比==：等价比秩；合同比 $p$、$q$；相似比特征值（迹、行列式、秩）。`,
          how: [
            R`++看变换形式：$PAQ$ 等价，$C^{\mathrm T}AC$ 合同，$P^{-1}AP$ 相似；$C$ 正交时合同 = 相似++`,
            R`++列出该关系保持的量++`,
            R`++逐项核对，特征向量一般会变++`
          ],
          refs: [
            { src: "李永乐讲义 第6章 p186–187", text: R`A 与 B 合同 $\Leftrightarrow C^{\mathrm T}AC=B$，其中 C 可逆 $\Leftrightarrow x^{\mathrm T}Ax$ 与 $x^{\mathrm T}Bx$ 有相同的正、负惯性指数` }
          ]
        },
        think: R`$C$ 正交，$C^{\mathrm T}=C^{-1}$，所以 $B=C^{-1}AC$ 与 $A$ 相似：秩、迹、特征值都相同。特征向量：$A\alpha=\lambda\alpha\Rightarrow B(C^{-1}\alpha)=\lambda C^{-1}\alpha$，变成了 $C^{-1}\alpha$`,
        first: R`$B=C^{\mathrm T}AC=C^{-1}AC$，$A\sim B$`,
        steps: [
          R`++排除 A、B、C++：相似矩阵秩、迹、特征值都相同`,
          R`++看 D++：$B$ 属于 $\lambda$ 的特征向量是 $C^{-1}\alpha$，一般不等于 $\alpha$`,
          R`++选 D++`
        ],
        pitfall: R`!!以为合同就有相同特征值!!：$\mathrm{diag}(1,2)$ 与 $\mathrm{diag}(1,4)$ 合同但特征值不同`,
        practice: R`教材 复习题4 第2(3)、2(5)题（p131）；李永乐讲义 p186–187、例6.24–6.25（p187）`
      },
      /* ---------- ③ 正定 ---------- */
      {
        id: "t3", block: "b3", name: "研 · 求正定（实对称）矩阵的平方根",
        signal: R`「求实对称矩阵 $X$ 使 $X^2=A$」「求正定矩阵 $B$ 使 $A=B^2$」`,
        example: { q: R`已知对称矩阵 $A=\begin{pmatrix}13&14&4\\14&24&18\\4&18&29\end{pmatrix}$，求满足关系式 $X^2=A$ 的实对称矩阵。`, src: "教材 复习题4 第3(8)题（p132）" },
        idea: {
          key: R`==先正交对角化 $A=Q\Lambda Q^{\mathrm T}$，再把对角元开方 $X=Q\sqrt{\Lambda}Q^{\mathrm T}$==。`,
          how: [
            R`++求 $A$ 的特征值（应全非负）和单位正交特征向量，得 $Q$++`,
            R`++写 $A=Q\,\mathrm{diag}(\lambda_i)\,Q^{\mathrm T}$++`,
            R`++令 $X=Q\,\mathrm{diag}(\pm\sqrt{\lambda_i})\,Q^{\mathrm T}$，验证 $X^2=A$++`
          ],
          refs: [
            { src: "李永乐讲义 第6章 例6.21 p183–184", text: R`令 $B=Q\,\mathrm{diag}(1,1,2)\,Q^{\mathrm T}$，则 B 对称且 $B\sim\mathrm{diag}(1,1,2)$，故 B 正定且满足 $B^2=A$` }
          ]
        },
        think: R`$X^2=A$ 像开平方，对角阵开方最简单。所以先把 $A$ 正交相似到对角阵，开方后再变回去`,
        first: R`$|A-\lambda E|=0$ 得特征值 $1,16,49$`,
        steps: [
          R`++求单位特征向量++：$\lambda=1$：$\frac13(2,-2,1)^{\mathrm T}$；$\lambda=16$：$\frac13(-2,-1,2)^{\mathrm T}$；$\lambda=49$：$\frac13(1,2,2)^{\mathrm T}$`,
          R`++拼 $Q$++：$Q=\frac13\begin{pmatrix}2&-2&1\\-2&-1&2\\1&2&2\end{pmatrix}$，$Q^{\mathrm T}AQ=\mathrm{diag}(1,16,49)$`,
          R`++开方++：$X=Q\,\mathrm{diag}(1,4,7)\,Q^{\mathrm T}=\begin{pmatrix}3&2&0\\2&4&2\\0&2&5\end{pmatrix}$（已用代码验算 $X^2=A$）`,
          R`++补充++：$\mathrm{diag}(\pm1,\pm4,\pm7)$ 任取符号也满足 $X^2=A$，共 8 个实对称解；上面这个是唯一正定的 ⚠️未核验`
        ],
        pitfall: R`!!直接对 $A$ 的每个元素开方!!；!!$Q$ 没单位化!!，$Q^{\mathrm T}\neq Q^{-1}$`,
        practice: R`教材 复习题4 第3(8)题（p132）；李永乐讲义 例6.21（p183–184）`
      },
      {
        id: "t4", block: "b3", name: "研 · 分块矩阵的正定（合同变换）",
        signal: R`$D=\begin{pmatrix}A&C\\C^{\mathrm T}&B\end{pmatrix}$ 正定，问 $B-C^{\mathrm T}A^{-1}C$ 是否正定`,
        example: { q: R`设 $D=\begin{pmatrix}A&C\\C^{\mathrm T}&B\end{pmatrix}$ 为正定矩阵，其中 $A,B$ 分别为 $m,n$ 阶对称矩阵，$C$ 是 $m\times n$ 矩阵。① 计算 $P^{\mathrm T}DP$，其中 $P=\begin{pmatrix}E_m&-A^{-1}C\\O&E_n\end{pmatrix}$；② 利用①的结果判断矩阵 $B-C^{\mathrm T}A^{-1}C$ 是否正定，并证明你的结论。`, src: "教材 复习题4 第3(9)题（p132）" },
        idea: {
          key: R`==分块初等变换把 $D$ 合同成分块对角阵 $\mathrm{diag}(A,\;B-C^{\mathrm T}A^{-1}C)$；合同不改变正定性，分块对角阵正定 $\Leftrightarrow$ 每块正定==。`,
          how: [
            R`++先说明 $A$ 可逆：$A$ 是正定矩阵 $D$ 的左上角子矩阵，也正定++`,
            R`++按分块乘法算 $P^{\mathrm T}DP$++`,
            R`++$P$ 可逆，$P^{\mathrm T}DP$ 与 $D$ 合同，正定++`,
            R`++取 $x=(0,y)^{\mathrm T}$ 推出右下块正定++`
          ],
          refs: [
            { src: "教材 命题4.2 p123", text: R`可逆线性变换不改变二次型的正定性` }
          ]
        },
        think: R`$P$ 是分块的「倍加」矩阵，右乘 $P$ 把第二块列减去第一块列的 $A^{-1}C$ 倍，左乘 $P^{\mathrm T}$ 对行做同样的事，就把 $C$、$C^{\mathrm T}$ 都消掉了`,
        first: R`$A$ 是 $D$ 的左上角子矩阵，取 $x=(z,0)^{\mathrm T}$ 知 $A$ 正定，$A^{-1}$ 存在`,
        steps: [
          R`++算 $DP$++：$DP=\begin{pmatrix}A&O\\C^{\mathrm T}&B-C^{\mathrm T}A^{-1}C\end{pmatrix}$`,
          R`++算 $P^{\mathrm T}(DP)$++：$P^{\mathrm T}=\begin{pmatrix}E_m&O\\-C^{\mathrm T}A^{-1}&E_n\end{pmatrix}$，$P^{\mathrm T}DP=\begin{pmatrix}A&O\\O&B-C^{\mathrm T}A^{-1}C\end{pmatrix}$（用到 $A^{-1}$ 对称）`,
          R`++合同保正定++：$|P|=1$，$P$ 可逆，所以 $P^{\mathrm T}DP$ 正定`,
          R`++取向量++：任取 $y\neq0$（$n$ 维），令 $x=(0,y)^{\mathrm T}\neq0$，$x^{\mathrm T}P^{\mathrm T}DPx=y^{\mathrm T}(B-C^{\mathrm T}A^{-1}C)y>0$`,
          R`++下结论++：$B-C^{\mathrm T}A^{-1}C$ 对称且正定`
        ],
        pitfall: R`!!没说明 $A$ 可逆就用 $A^{-1}$!!；!!$(A^{-1}C)^{\mathrm T}$ 写成 $A^{-1}C^{\mathrm T}$!!，应为 $C^{\mathrm T}A^{-1}$`,
        practice: R`教材 复习题4 第3(9)题（p132）`
      },
      {
        id: "t5", block: "b3", name: "证明 BᵀAB 正定 ⇔ r(B) = n",
        signal: R`$A$ 正定，$B$ 为 $m\times n$ 矩阵，问 $B^{\mathrm T}AB$（或 $B^{\mathrm T}B$）何时正定`,
        example: { q: R`设 $A$ 为 $m$ 阶实对称矩阵且正定，$B$ 为 $m\times n$ 实矩阵，试证：$B^{\mathrm T}AB$ 为正定矩阵的充要条件是 $B$ 的秩 $r(B)=n$。`, src: "教材 复习题4 第4(1)题（p132）" },
        idea: {
          key: R`==把 $x^{\mathrm T}B^{\mathrm T}ABx$ 看成 $(Bx)^{\mathrm T}A(Bx)$==：它 $>0$ 当且仅当 $Bx\neq0$；而「$x\neq0\Rightarrow Bx\neq0$」就是 $r(B)=n$。`,
          how: [
            R`++证对称：$(B^{\mathrm T}AB)^{\mathrm T}=B^{\mathrm T}AB$++`,
            R`++充分性：$r(B)=n\Rightarrow x\neq0$ 时 $Bx\neq0\Rightarrow(Bx)^{\mathrm T}A(Bx)>0$++`,
            R`++必要性：若 $r(B)<n$，取 $Bx_0=0$ 的非零解，$x_0^{\mathrm T}B^{\mathrm T}ABx_0=0$，矛盾++`
          ],
          refs: [
            { src: "李永乐讲义 第6章 练习1 p185", text: R`设 A 是 $m\times n$ 矩阵，$r(A)=n$，证明 $x^{\mathrm T}A^{\mathrm T}Ax$ 是正定二次型` }
          ]
        },
        think: R`中间夹着正定的 $A$，外面的 $B$ 只负责「把非零向量送到非零向量」。这正是齐次方程组 $Bx=0$ 只有零解`,
        first: R`$(B^{\mathrm T}AB)^{\mathrm T}=B^{\mathrm T}A^{\mathrm T}B=B^{\mathrm T}AB$，是 $n$ 阶实对称矩阵`,
        steps: [
          R`++充分性++：$r(B)=n$，$Bx=0$ 只有零解；任取 $x\neq0$，$Bx\neq0$，由 $A$ 正定 $x^{\mathrm T}(B^{\mathrm T}AB)x=(Bx)^{\mathrm T}A(Bx)>0$`,
          R`++必要性++：设 $B^{\mathrm T}AB$ 正定。任取 $x\neq0$，$(Bx)^{\mathrm T}A(Bx)>0$，所以 $Bx\neq0$`,
          R`++翻译成秩++：$Bx=0$ 只有零解，$r(B)=n$`
        ],
        pitfall: R`!!忘了证对称!!；!!必要性只写「显然」!!`,
        practice: R`教材 复习题4 第4(1)、4(2)题（p132）；江南期末 24春A 第14题；李永乐讲义 练习1（p185）`
      },
      {
        id: "t6", block: "b3", name: "证明正定矩阵可写成 UᵀU",
        signal: R`「$A$ 正定，证明存在可逆矩阵 $U$ 使 $A=U^{\mathrm T}U$」或反过来「$A=C^{\mathrm T}C$，证明 $A$ 正定」`,
        example: { q: R`设 $A$ 是正定矩阵，证明：存在可逆矩阵 $U$，使得 $A=U^{\mathrm T}U$。`, src: "教材 复习题4 第4(3)题（p132）" },
        idea: {
          key: R`==正交对角化后把特征值拆成两个 $\sqrt{\lambda_i}$==：$A=Q\Lambda Q^{\mathrm T}=(\sqrt\Lambda Q^{\mathrm T})^{\mathrm T}(\sqrt\Lambda Q^{\mathrm T})$。`,
          how: [
            R`++$A$ 实对称，存在正交 $Q$ 使 $Q^{\mathrm T}AQ=\Lambda$，$\lambda_i>0$++`,
            R`++令 $\sqrt\Lambda=\mathrm{diag}(\sqrt{\lambda_i})$，$U=\sqrt\Lambda Q^{\mathrm T}$++`,
            R`++验证 $U^{\mathrm T}U=Q\sqrt\Lambda\sqrt\Lambda Q^{\mathrm T}=A$，$U$ 可逆++`
          ],
          refs: [
            { src: "李永乐讲义 第6章 例6.20 p183", text: R`证明矩阵 A 正定的充分必要条件是存在可逆矩阵 C 使 $A=C^{\mathrm T}C$（即 A 与 E 合同）` }
          ]
        },
        think: R`正定 = 特征值全正，正数才能开平方，所以 $\sqrt{\lambda_i}$ 有意义，这是这道题用到正定的地方`,
        first: R`$A$ 正定 $\Rightarrow$ 实对称且特征值 $\lambda_i>0$，存在正交矩阵 $Q$ 使 $A=Q\,\mathrm{diag}(\lambda_1,\cdots,\lambda_n)\,Q^{\mathrm T}$`,
        steps: [
          R`++拆对角阵++：$\mathrm{diag}(\lambda_i)=\mathrm{diag}(\sqrt{\lambda_i})\,\mathrm{diag}(\sqrt{\lambda_i})$`,
          R`++令 $U$++：$U=\mathrm{diag}(\sqrt{\lambda_i})\,Q^{\mathrm T}$，则 $U^{\mathrm T}=Q\,\mathrm{diag}(\sqrt{\lambda_i})$`,
          R`++验证++：$U^{\mathrm T}U=Q\,\mathrm{diag}(\lambda_i)\,Q^{\mathrm T}=A$`,
          R`++可逆++：$|U|=\sqrt{\lambda_1\cdots\lambda_n}\cdot|Q^{\mathrm T}|\neq0$`
        ],
        pitfall: R`!!$U$ 写成 $Q\sqrt\Lambda$!!：这样 $U^{\mathrm T}U=\sqrt\Lambda Q^{\mathrm T}Q\sqrt\Lambda=\Lambda\neq A$`,
        practice: R`教材 复习题4 第4(3)题（p132）；李永乐讲义 例6.20（p183）`
      }
    ],

    pitfalls: [
      { id: "e1", wrong: R`$A$ 与 $B$ 合同，所以 $|A|=|B|$`, why: R`$|C^{\mathrm T}AC|=|C|^2|A|$`, right: R`合同只保证 $|A|$、$|B|$ 同号（或同为 0）`, test: R`$\mathrm{diag}(1,1)$ 与 $\mathrm{diag}(2,3)$ 合同吗？行列式？`, ans: R`合同；行列式 1 和 6`, link: "知识点 等价、相似、合同的关系" },
      { id: "e2", wrong: R`用配方法把 $f$ 化成 $\sum d_iy_i^2$，所以 $\frac{f}{x^{\mathrm T}x}$ 的最小值是 $\min d_i$`, why: R`配方法的变换不是正交的，$x^{\mathrm T}x\neq y^{\mathrm T}y$`, right: R`求最值只能用正交变换，最值是特征值`, test: R`$f=x_1^2+4x_1x_2+x_2^2$，$x^{\mathrm T}x=1$ 时最大值？`, ans: R`$3$（特征值 $3,-1$）`, link: "题型 1" },
      { id: "e3", wrong: R`$X^2=A$，$X=Q\,\mathrm{diag}(\sqrt{\lambda_i})\,Q^{\mathrm T}$，这是唯一解`, why: R`只要求 $X$ 实对称时，每个 $\sqrt{\lambda_i}$ 都能取正或负`, right: R`三阶、特征值互不相同时有 8 个；要求 $X$ 正定时才取全正 ⚠️未核验`, test: R`$A=\mathrm{diag}(1,4)$，满足 $X^2=A$ 的实对称对角阵有几个？`, ans: R`4 个：$\mathrm{diag}(\pm1,\pm2)$`, link: "题型 3" },
      { id: "e4", wrong: R`$f=\sum_{i=1}^n(x_i-\bar x)^2$ 是 $n$ 个平方和，规范形是 $y_1^2+\cdots+y_n^2$`, why: R`$n$ 个括号之和恒为 0，线性相关，变换不可逆`, right: R`矩阵 $E-\frac1nJ$ 的特征值 $1$（$n-1$ 重）、$0$，规范形 $y_1^2+\cdots+y_{n-1}^2$`, test: R`$n=2$ 时 $f$ 化简成什么？`, ans: R`$\frac12(x_1-x_2)^2$，秩 1`, link: "4.1 题型 6" }
    ],

    mixed: [
      { id: "m1", block: "b1", level: "填空", q: R`矩阵 $A=\begin{pmatrix}2&4\\4&3\end{pmatrix}$ 所对应的二次型为 ____。`, src: "教材 复习题4 第1(1)题（p130）", hint: R`非对角元 4 对应交叉项系数 $2\times4$。`, ans: R`$f(x,y)=2x^2+8xy+3y^2$`, go: "4.1:t1" },
      { id: "m2", block: "b1", level: "填空", q: R`二次型 $f(x,y)=(x,y)\begin{pmatrix}1&4\\2&3\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}$ 对应的矩阵为 ____。`, src: "教材 复习题4 第1(2)题（p130）", hint: R`给的矩阵不对称，取 $\frac12(B+B^{\mathrm T})$。`, ans: R`$\begin{pmatrix}1&3\\3&3\end{pmatrix}$`, go: "4.1:t1" },
      { id: "m3", block: "b1", level: "填空", q: R`二次型 $f(x,y,z)=(x+y)^2$ 的矩阵为 ____。`, src: "教材 复习题4 第1(3)题（p130）", hint: R`三元，$z$ 的行列全为 0。`, ans: R`$\begin{pmatrix}1&1&0\\1&1&0\\0&0&0\end{pmatrix}$`, go: "4.1:t1" },
      { id: "m4", block: "b1", level: "填空", q: R`二次型 $f(x,y,z)=(ax+by+cz)^2$ 对应的矩阵是 ____。`, src: "教材 复习题4 第1(4)题（p130）", hint: R`$f=(\alpha^{\mathrm T}x)^2=x^{\mathrm T}\alpha\alpha^{\mathrm T}x$，$\alpha=(a,b,c)^{\mathrm T}$。`, ans: R`$\begin{pmatrix}a^2&ab&ac\\ab&b^2&bc\\ac&bc&c^2\end{pmatrix}$`, go: "4.1:t1" },
      { id: "m5", block: "b2", level: "填空", q: R`设二次型 $f(x_1,x_2,x_3,x_4)$ 的秩为 3，负惯性指数为 1，则 $f$ 的规范形为 ____。`, src: "教材 复习题4 第1(5)题（p130）", hint: R`正惯性指数 $=r-q=2$。`, ans: R`$y_1^2+y_2^2-y_3^2$`, go: "4.1:p10" },
      { id: "m6", block: "b2", level: "填空", q: R`二次型 $f(x,y,z)=(x+2y+3z)^2$ 的正惯性指数为 ____。`, src: "教材 复习题4 第1(6)题（p130）", hint: R`令 $y_1=x+2y+3z$，$y_2=y$，$y_3=z$ 是可逆变换。`, ans: R`$1$`, go: "4.1:p9" },
      { id: "m7", block: "b3", level: "选择", q: R`已知 $A,B$ 是正定矩阵，下面哪个矩阵可能不是正定矩阵（ ）。A. $A+B$　B. $AB$　C. $A^{-1}+B^{-1}$　D. $A^*+B^*$`, src: "教材 复习题4 第2(1)题（p130）", hint: R`$A^{-1}$、$A^*$ 都正定，两个正定矩阵之和正定；$AB$ 可能不对称。`, ans: R`B`, go: "4.2:p9" },
      { id: "m8", block: "b3", level: "选择", q: R`二次型 $f(x_1,\cdots,x_n)=x^{\mathrm T}Ax$ 的矩阵 $A$ 的所有对角元为正是 $f$ 正定的（ ）。A. 充分但非必要条件　B. 必要但非充分条件　C. 充要条件　D. 既不充分也不必要条件`, src: "教材 复习题4 第2(2)题（p130）", hint: R`取 $x=e_i$ 得必要性；反例 $\begin{pmatrix}1&2\\2&1\end{pmatrix}$。`, ans: R`B`, go: "4.2:t8" },
      { id: "m9", block: "b1", level: "选择", q: R`下列矩阵中与矩阵 $\begin{pmatrix}1&2&0\\2&1&0\\0&0&1\end{pmatrix}$ 合同的是（ ）。A. $\mathrm{diag}(1,1,1)$　B. $\mathrm{diag}(1,-1,-1)$　C. $\mathrm{diag}(1,1,-1)$　D. $\mathrm{diag}(-1,-1,-1)$`, src: "教材 复习题4 第2(3)题（p131）", hint: R`求特征值的正负个数：左上块特征值 $3,-1$，再加 $1$。`, ans: R`C（特征值 $3,-1,1$，$p=2$，$q=1$）`, go: "4.1:t7" },
      { id: "m10", block: "b2", level: "选择", q: R`设三阶实对称矩阵 $A$ 的特征值分别是 $5,-1,-2$，则二次型 $f(x)=x^{\mathrm T}Ax$ 的规范形为（ ）。A. $5y_1^2-y_2^2-2y_3^2$　B. $y_1^2-y_2^2-y_3^2$　C. $y_1^2+y_2^2-y_3^2$　D. $y_1^2-y_2^2+y_3^2$`, src: "教材 复习题4 第2(4)题（p131）", hint: R`一正两负；规范形系数只有 $\pm1$，A 是标准形。`, ans: R`B`, go: "4.1:p10" },
      { id: "m11", block: "b1", level: "选择", q: R`设 $A$ 是 $n$ 阶矩阵，$C$ 是 $n$ 阶正交矩阵，若 $B=C^{\mathrm T}AC$，则下列结论中不成立的是（ ）。A. 有相同的秩　B. 有相同的迹　C. 有相同的特征值　D. 有相同的特征向量`, src: "教材 复习题4 第2(5)题（p131）", hint: R`$C^{\mathrm T}=C^{-1}$，$A\sim B$；特征向量从 $\alpha$ 变成 $C^{-1}\alpha$。`, ans: R`D`, go: "t2" },
      { id: "m12", block: "b3", level: "解答", q: R`设实二次型 $f(x_1,x_2,x_3)=(x_1-x_2+x_3)^2+(x_2+x_3)^2+(x_1+ax_3)^2$，其中 $a$ 是参数。① 求 $f(x_1,x_2,x_3)=0$ 的解；② 求 $f$ 的规范形。`, src: "教材 复习题4 第3(1)题（p131）", hint: R`$f=0\Leftrightarrow$ 三个括号同时为 0，系数行列式 $=a-2$，分 $a\neq2$、$a=2$ 讨论。`, ans: R`① $a\neq2$：只有零解；$a=2$：$x=k(-2,-1,1)^{\mathrm T}$。② $a\neq2$：变换可逆，规范形 $y_1^2+y_2^2+y_3^2$；$a=2$：第三个括号 = 前两个之和，$f=2y_1^2+2y_1y_2+2y_2^2$，规范形 $z_1^2+z_2^2$（矩阵特征值 $5\pm\sqrt7,0$，已用代码验算）`, go: "4.2:t3" },
      { id: "m13", block: "b2", level: "解答", q: R`设二次型 $f(x_1,x_2,x_3)=2x_1^2-x_2^2+ax_3^2+2x_1x_2-8x_1x_3+2x_2x_3$ 在正交变换 $x=Qy$ 下的标准形为 $\lambda_1y_1^2+\lambda_2y_2^2$，求 $a$ 的值及正交矩阵 $Q$。`, src: "教材 复习题4 第3(2)题（p131）", hint: R`标准形只有两项，$0$ 是特征值，$|A|=0$；$|A|=-3(a-2)$。`, ans: R`$a=2$；特征值 $6,-3,0$，$Q=\begin{pmatrix}-\frac1{\sqrt2}&\frac1{\sqrt3}&\frac1{\sqrt6}\\0&-\frac1{\sqrt3}&\frac2{\sqrt6}\\\frac1{\sqrt2}&\frac1{\sqrt3}&\frac1{\sqrt6}\end{pmatrix}$，$f=6y_1^2-3y_2^2$（已用代码验算）`, go: "4.1:t3" },
      { id: "m14", block: "b2", level: "解答", q: R`已知二次型 $f(x_1,x_2,\cdots,x_n)=\sum_{i=1}^n\left(x_i-\frac{x_1+x_2+\cdots+x_n}n\right)^2$，求 $f$ 的规范形。`, src: "教材 复习题4 第3(3)题（p131）", hint: R`矩阵是 $A=E-\frac1nJ$（$J$ 元素全为 1），$J$ 的特征值 $n,0,\cdots,0$。`, ans: R`$A$ 的特征值 $0$（1 重）、$1$（$n-1$ 重），规范形 $y_1^2+\cdots+y_{n-1}^2$`, go: "4.1:t6" },
      { id: "m15", block: "b2", level: "解答", q: R`用正交变换 $x=Qy$ 将二次型 $f(x_1,x_2,x_3)=x_1^2+3x_2^2+x_3^2+2x_1x_2+2x_1x_3+2x_2x_3$ 化成标准形，并判断其正定性。`, src: "教材 复习题4 第3(4)题（p131）", hint: R`矩阵 $\begin{pmatrix}1&1&1\\1&3&1\\1&1&1\end{pmatrix}$ 第 1、3 行相同，$0$ 是特征值。`, ans: R`特征值 $4,1,0$；$Q=\begin{pmatrix}\frac1{\sqrt6}&\frac1{\sqrt3}&-\frac1{\sqrt2}\\\frac2{\sqrt6}&-\frac1{\sqrt3}&0\\\frac1{\sqrt6}&\frac1{\sqrt3}&\frac1{\sqrt2}\end{pmatrix}$，$f=4y_1^2+y_2^2$；有零特征值，不正定（已用代码验算）`, go: "4.1:t2" },
      { id: "m16", block: "b2", level: "解答", q: R`已知二次型 $f(x_1,x_2,x_3)=\sum_{i=1}^3\sum_{j=1}^3ijx_ix_j$。① 写出 $f$ 对应的矩阵；② 求正交变换 $x=Qy$ 将 $f$ 化为标准形。`, src: "教材 复习题4 第3(5)题（p131）", hint: R`$a_{ij}=ij$，$A=\alpha\alpha^{\mathrm T}$，$\alpha=(1,2,3)^{\mathrm T}$，秩 1，非零特征值 $=\mathrm{tr}A=14$。`, ans: R`① $\begin{pmatrix}1&2&3\\2&4&6\\3&6&9\end{pmatrix}$；② $Q=\left(\frac{(1,2,3)^{\mathrm T}}{\sqrt{14}},\frac{(-2,1,0)^{\mathrm T}}{\sqrt5},\frac{(-3,-6,5)^{\mathrm T}}{\sqrt{70}}\right)$，$f=14y_1^2$（已用代码验算）`, go: "4.1:t2" },
      { id: "m17", block: "b2", level: "证明", q: R`已知二次型 $f(x_1,x_2,x_3)=3x_1^2+4x_2^2+3x_3^2+2x_1x_3$。① 求正交变换 $x=Qy$ 将 $f$ 化为标准形；② 证明 $\min\limits_{x\neq0}\frac{f(x)}{x^{\mathrm T}x}=2$。`, src: "教材 复习题4 第3(6)题（p132）", hint: R`特征值 $2,4,4$；正交变换下 $x^{\mathrm T}x=y^{\mathrm T}y$。`, ans: R`见本页题型 1`, go: "t1" },
      { id: "m18", block: "b3", level: "解答", q: R`设 $A$ 是三阶实对称矩阵，$A^2+2A=O$，$r(A)=2$。若 $A+kE$ 正定，求 $k$ 的范围。`, src: "教材 复习题4 第3(7)题（p132）", hint: R`特征值只能是 $0$ 或 $-2$，秩 2 说明 $-2$ 是二重。`, ans: R`$A$ 的特征值 $-2,-2,0$，$A+kE$ 的特征值 $k-2,k-2,k$，正定 $\Leftrightarrow k>2$`, go: "4.2:t4" },
      { id: "m19", block: "b3", level: "解答", q: R`已知对称矩阵 $A=\begin{pmatrix}13&14&4\\14&24&18\\4&18&29\end{pmatrix}$，求满足关系式 $X^2=A$ 的实对称矩阵。`, src: "教材 复习题4 第3(8)题（p132）", hint: R`正交对角化 $A$，特征值 $1,16,49$，再开方。`, ans: R`$X=\begin{pmatrix}3&2&0\\2&4&2\\0&2&5\end{pmatrix}$（正定的那个）；一般地 $X=Q\,\mathrm{diag}(\pm1,\pm4,\pm7)\,Q^{\mathrm T}$`, go: "t3" },
      { id: "m20", block: "b3", level: "证明", q: R`设 $D=\begin{pmatrix}A&C\\C^{\mathrm T}&B\end{pmatrix}$ 为正定矩阵，其中 $A,B$ 分别为 $m,n$ 阶对称矩阵，$C$ 是 $m\times n$ 矩阵。① 计算 $P^{\mathrm T}DP$，其中 $P=\begin{pmatrix}E_m&-A^{-1}C\\O&E_n\end{pmatrix}$；② 判断 $B-C^{\mathrm T}A^{-1}C$ 是否正定，并证明。`, src: "教材 复习题4 第3(9)题（p132）", hint: R`$P^{\mathrm T}DP=\mathrm{diag}(A,\;B-C^{\mathrm T}A^{-1}C)$，合同保正定。`, ans: R`正定，见本页题型 4`, go: "t4" },
      { id: "m21", block: "b3", level: "证明", q: R`设 $A$ 为 $m$ 阶实对称矩阵且正定，$B$ 为 $m\times n$ 实矩阵，试证：$B^{\mathrm T}AB$ 为正定矩阵的充要条件是 $r(B)=n$。`, src: "教材 复习题4 第4(1)题（p132）", hint: R`$x^{\mathrm T}B^{\mathrm T}ABx=(Bx)^{\mathrm T}A(Bx)$。`, ans: R`见本页题型 5`, go: "t5" },
      { id: "m22", block: "b3", level: "证明", q: R`设 $A$ 为 $m\times n$ 实矩阵，若 $B=\lambda E+A^{\mathrm T}A$，试证：当 $\lambda>0$ 时，矩阵 $B$ 正定。`, src: "教材 复习题4 第4(2)题（p132）", hint: R`先证对称；$x^{\mathrm T}Bx=\lambda\|x\|^2+\|Ax\|^2$。`, ans: R`见 4.2 题型 5`, go: "4.2:t5" },
      { id: "m23", block: "b3", level: "证明", q: R`设 $A$ 是正定矩阵，证明：存在可逆矩阵 $U$，使得 $A=U^{\mathrm T}U$。`, src: "教材 复习题4 第4(3)题（p132）", hint: R`$A=Q\Lambda Q^{\mathrm T}$，把 $\Lambda$ 拆成 $\sqrt\Lambda\sqrt\Lambda$。`, ans: R`$U=\mathrm{diag}(\sqrt{\lambda_i})\,Q^{\mathrm T}$，见本页题型 6`, go: "t6" }
    ]
  });
})();
