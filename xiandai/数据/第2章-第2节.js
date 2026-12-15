/*
类型: 题型
标题: 线性代数 第2章 第2节 向量空间 —— 知识点和题型梳理
科目: 线性代数
写入者: 线性代数科目项目
创建日期: 2026-12-15
更新日期: 2026-12-15
状态: 完成

页码一律是印刷页。教材 = 学校教材《线性代数》（第2版）第2章 2.2 节 p65–68，按恆 2026-12-15 拍的照片转写（仓库外没有转换稿）。
李永乐讲义 = 李永乐《线性代数辅导讲义》（提高版）；严选题 = 李永乐《复习全书·基础篇·线性代数基础严选题》。
李永乐讲义页码 = 转换稿页尾标记减 1（纸质书页码，同 1.6）。张宇的书不再用（项目指令 2026-11-25）。
题型主体用教材例题和练习题；李永乐用来分类、补教材没有的题型（标「研」）。
期末高频：江南期末真题 2020 后 10 份转写稿（20秋A、21秋A、22.5补考、22秋A、22秋补考B、23春A、23秋A、24春A、25秋A、25秋B）里出现的卷数。
过渡矩阵教材 2.2 没讲，但 10 份卷里 8 份考了 5 分小题，所以放在本节（题型 4、5）。
所有数字答案已用代码（sympy）验算。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "2.2",
    chapter: 2,
    title: "向量空间",
    pages: "教材 p65–68",
    sources: ["教材 2.2 p65–68（定义2.5–2.6、例2.6–2.11、练习题2.2）", "李永乐讲义 第3章「向量空间」定义3.6–3.10、定理3.11–3.12（p89–90）、例3.24–3.27（p90–92）", "江南期末真题 2020 后 10 份（过渡矩阵 8 份、坐标 2 份）"],
    updated: "2026-12-15",

    framework: {
      main: R`向量空间就是==对加法和数乘封闭==的一堆向量。空间里一组==线性无关、又能表示空间里所有向量==的向量叫基，基里有几个向量就是几维；一个向量用基表示的系数就是它的坐标。所以==求坐标就是解方程组==，判断是不是基就是判断线性无关、个数够不够。换一组基，坐标跟着变，联系两组基的矩阵叫过渡矩阵。`,
      nodes: [
        { id: "RN", go: "p1", col: 0, row: 0, kind: "build", label: R`$\mathbf R^n$ 的子集 $V$`, sub: "一堆 n 维向量" },
        { id: "CLO", go: "p1", col: 1, row: 0, kind: "prop", label: "对线性运算封闭", sub: R`$x+y\in V$，$kx\in V$` },
        { id: "VS", go: "p1", col: 2, row: 0, kind: "map", label: "向量空间（子空间）", sub: "必含零向量" },
        { id: "SPAN", go: "p3", col: 0, row: 1, kind: "build", label: "生成的空间", sub: R`$\mathrm{span}(\alpha_1,\cdots,\alpha_m)$` },
        { id: "BASE", go: "p4", col: 1, row: 1, kind: "map", label: "基", sub: "线性无关 + 能表示全部" },
        { id: "DIM", go: "p4", col: 2, row: 1, kind: "prop", label: R`维数 $\dim V$`, sub: "基里向量的个数" },
        { id: "CRD", go: "p6", col: 0, row: 2, kind: "func", label: "坐标", sub: "表示系数 = 解方程组" },
        { id: "TR", go: "p7", col: 1, row: 2, kind: "func", label: "过渡矩阵", sub: R`$(\beta)=(\alpha)C$` }
      ],
      edges: [
        { from: "RN", to: "CLO", label: "验证" },
        { from: "CLO", to: "VS", label: "两条都成立" },
        { from: "SPAN", to: "VS", label: "一定是" },
        { from: "VS", to: "BASE", label: "取极大无关组" },
        { from: "BASE", to: "DIM", label: "数个数" },
        { from: "BASE", to: "CRD", label: "表示系数" },
        { from: "BASE", to: "TR", label: "换一组基" },
        { from: "TR", to: "CRD", label: R`$x=Cy$` }
      ],
      keys: [
        { q: R`怎样判断一个向量集合是不是向量空间？`, a: R`验证两条：任取 $x,y\in V$，$x+y\in V$；任取实数 $k$，$kx\in V$（定义2.5 p65）。要否定，先看==零向量在不在 $V$ 里==，不在就一定不是。` },
        { q: R`基、维数、坐标分别是什么？`, a: R`$\alpha_1,\cdots,\alpha_r\in V$ 线性无关、且 $V$ 中任一向量都能由它们线性表示，就是 $V$ 的一组基；$r$ 是维数 $\dim V$；$\beta=k_1\alpha_1+\cdots+k_r\alpha_r$ 的系数 $(k_1,\cdots,k_r)$ 是 $\beta$ 在这组基下的坐标（定义2.6 p66）。` },
        { q: R`怎么验证 $\mathbf R^3$ 中三个向量是基，并求一个向量的坐标？`, a: R`把三个基向量和目标向量拼成 $(\alpha_1,\alpha_2,\alpha_3\mid\beta)$，==只做初等行变换==化成行最简形：左边秩为 3 说明是基，右边一列就是坐标（例2.10 p66–67）。` },
        { q: R`过渡矩阵怎么定义、怎么求？`, a: R`$(\beta_1,\cdots,\beta_n)=(\alpha_1,\cdots,\alpha_n)C$ 中的 $C$ 叫从基 $\alpha$ 到基 $\beta$ 的过渡矩阵；记 $A=(\alpha_1,\cdots,\alpha_n)$，$B=(\beta_1,\cdots,\beta_n)$，则 ==$C=A^{-1}B$==，用 $(A\mid B)\to(E\mid C)$ 求（李永乐讲义 第3章 定义3.10 p89）。` }
      ]
    },

    points: [
      {
        group: "一、向量空间",
        items: [
          {
            id: "p1", kind: "定义", name: "向量空间（子空间）", page: "教材 p65",
            body: R`$\mathbf R^n$ 表示全体 $n$ 维实列向量构成的集合。设 $V\subset\mathbf R^n$（非空），若对任意 $x,y\in V$ 和任意实数 $k$，都有 ==$x+y\in V$，$kx\in V$==，就称 $V$ 是 $\mathbf R^n$ 的子空间，也称为向量空间（定义2.5）。`,
            notes: [
              R`两条合起来叫==对线性运算封闭==；向量空间里任意几个向量的线性组合还在里面`,
              R`取 $k=0$ 得 $0\in V$：==向量空间一定含零向量==。要否定一个集合是向量空间，先看零向量`,
              R`例：$V_1=\{(x_1,x_2,0)^{\mathrm T}\}$ 是 $\mathbf R^3$ 的子空间（$xOy$ 平面）；$V_2=\{(x_1,x_2)^{\mathrm T}\mid x_2=kx_1\}$（过原点的直线）、$V_3=\{x\in\mathbf R^3\mid Ax_1+Bx_2+Cx_3=0\}$（过原点的平面）也是（例2.6 p65–66）`,
              R`$\mathbf R^n$ 本身和只含零向量的 $\{0\}$ 都是向量空间`
            ],
            quiz: R`$V=\{(x_1,x_2,x_3)^{\mathrm T}\mid x_1+x_2+x_3=1\}$ 是向量空间吗？`
          },
          {
            id: "p2", kind: "结论", name: "齐次方程组的解集是向量空间", page: "教材 p66",
            body: R`设 $A$ 是 $m\times n$ 矩阵，则 ==$V=\{\eta\in\mathbf R^n\mid A\eta=0\}$ 是向量空间==（例2.7）。特例：$V=\{x\in\mathbf R^n\mid x_1+x_2+\cdots+x_n=0\}$ 是向量空间。`,
            notes: [
              R`理由：$A\eta_1=0$，$A\eta_2=0\Rightarrow A(\eta_1+\eta_2)=0$，$A(k\eta_1)=0$。这个空间叫==解空间==，2.3 节专门讲它的基（基础解系）`,
              R`==非齐次方程组 $Ax=b$（$b\neq0$）的解集不是向量空间==：不含零向量，两个解相加得 $A(x+y)=2b\neq b$`
            ],
            quiz: R`$\{x\in\mathbf R^3\mid x_1-x_2=0,\ x_3=0\}$ 和 $\{x\in\mathbf R^3\mid x_1-x_2=2\}$ 哪个是向量空间？`
          },
          {
            id: "p3", kind: "定义", name: "由向量组生成的向量空间", page: "教材 p66",
            body: R`设 $\alpha_1,\cdots,\alpha_m$ 都是 $n$ 维向量，则 $V=\left\{\sum_{i=1}^m k_i\alpha_i\ \middle|\ k_i\in\mathbf R\right\}$ ==关于线性运算封闭==，是向量空间，称为由 $\alpha_1,\cdots,\alpha_m$ 生成的向量空间，记作 $V=\mathrm{span}(\alpha_1,\cdots,\alpha_m)$；$\alpha_1,\cdots,\alpha_m$ 叫 $V$ 的生成元（例2.8）。`,
            notes: [
              R`==$\dim\mathrm{span}(\alpha_1,\cdots,\alpha_m)=r(\alpha_1,\cdots,\alpha_m)$==，它的一组基就是 $\alpha_1,\cdots,\alpha_m$ 的一个极大无关组（李永乐讲义 例3.27 p91–92 用的就是这一条）`
            ],
            quiz: R`$\mathrm{span}\big((1,0,1)^{\mathrm T},(2,0,2)^{\mathrm T}\big)$ 是几维？几何上是什么？`
          }
        ]
      },
      {
        group: "二、基、维数与坐标",
        items: [
          {
            id: "p4", kind: "定义", name: "基与维数", page: "教材 p66",
            body: R`设 $V$ 是向量空间，若 $\alpha_1,\cdots,\alpha_r\in V$ 满足：(1) ==$\alpha_1,\cdots,\alpha_r$ 线性无关==；(2) ==$V$ 中任一向量 $\beta$ 都可由 $\alpha_1,\cdots,\alpha_r$ 线性表示==，则称 $\alpha_1,\cdots,\alpha_r$ 是 $V$ 的一组基，$r$ 称为 $V$ 的维数，记作 $\dim V=r$（定义2.6）。`,
            notes: [
              R`基就是 $V$ 的一个==极大线性无关组==（2.1 节）：基不唯一，但维数唯一`,
              R`$\mathbf R^n$ 的维数是 $n$；$e_1,\cdots,e_n$（单位坐标向量）叫==标准基==（例2.9 p66）`,
              R`==维数不等于向量的分量个数==：$\{x\in\mathbf R^3\mid x_1+x_2+x_3=0\}$ 里的向量是 3 维向量，空间却是 2 维（一个方程约束掉一个自由度）`,
              R`齐次方程组解空间的维数是 $n-r(A)$（2.3 节 定理2.5）`
            ],
            quiz: R`说出「基」的两个条件。$\mathbf R^3$ 中两个线性无关的向量能作 $\mathbf R^3$ 的基吗？`
          },
          {
            id: "p5", kind: "结论", name: R`$\mathbf R^n$ 中 $n$ 个向量构成基的判定`, page: "教材 p67",
            body: R`==$n$ 个 $n$ 维向量 $\alpha_1,\cdots,\alpha_n$ 是 $\mathbf R^n$ 的基 $\Leftrightarrow$ 它们线性无关 $\Leftrightarrow r(\alpha_1,\cdots,\alpha_n)=n\Leftrightarrow|\alpha_1,\cdots,\alpha_n|\neq0$==。例2.10 就是先算出 $r(\alpha_1,\alpha_2,\alpha_3)=3$，再说「$\mathbf R^3$ 中的元素都是三维向量」，得出是一组基。`,
            notes: [
              R`理由：$n$ 个线性无关的 $n$ 维向量，再添任何一个 $n$ 维向量就线性相关（$n+1$ 个 $n$ 维向量必相关），所以任一向量都能由它们表示`,
              R`向量个数少于 $n$ 不可能是 $\mathbf R^n$ 的基；多于 $n$ 一定线性相关，也不是`
            ],
            quiz: R`$(1,1,1)^{\mathrm T},(1,0,-1)^{\mathrm T},(1,0,1)^{\mathrm T}$ 是 $\mathbf R^3$ 的基吗？用什么最快判断？`
          },
          {
            id: "p6", kind: "定义", name: "坐标", page: "教材 p66–67",
            body: R`$\alpha_1,\cdots,\alpha_r$ 是 $V$ 的一组基，$\beta\in V$ 写成 $\beta=k_1\alpha_1+k_2\alpha_2+\cdots+k_r\alpha_r$，则 ==$(k_1,k_2,\cdots,k_r)$ 称为 $\beta$ 在这组基下的坐标==（定义2.6）。`,
            notes: [
              R`坐标==唯一==：两种表示相减得 $\sum(k_i-l_i)\alpha_i=0$，基线性无关所以 $k_i=l_i$`,
              R`在标准基 $e_1,e_2,e_3$ 下，$x=x_1e_1+x_2e_2+x_3e_3$，==坐标就是分量==（例2.9 p66）；换了别的基就不是了`,
              R`==求坐标就是解方程组== $(\alpha_1,\cdots,\alpha_r)x=\beta$：对 $(\alpha_1,\cdots,\alpha_r\mid\beta)$ 做初等行变换（例2.10 后的注 p67）`
            ],
            quiz: R`$\alpha=(1,2,3)^{\mathrm T}$ 在基 $(1,0,0)^{\mathrm T},(1,1,0)^{\mathrm T},(1,1,1)^{\mathrm T}$ 下的坐标还是 $(1,2,3)$ 吗？`
          },
          {
            id: "p7", kind: "定义", name: "过渡矩阵与坐标变换（教材本节没讲，期末常考）", page: "李永乐讲义 p89–90",
            body: R`$\alpha_1,\cdots,\alpha_n$ 和 $\beta_1,\cdots,\beta_n$ 是 $\mathbf R^n$ 的两组基，若 ==$(\beta_1,\cdots,\beta_n)=(\alpha_1,\cdots,\alpha_n)C$==，称 $C$ 为==从基 $\alpha_1,\cdots,\alpha_n$ 到基 $\beta_1,\cdots,\beta_n$ 的过渡矩阵==（李永乐讲义 第3章 定义3.10）。$C$ 的第 $j$ 列就是 $\beta_j$ 在基 $\alpha$ 下的坐标。`,
            notes: [
              R`过渡矩阵一定==可逆==（定理3.11）；记 $A=(\alpha_1,\cdots,\alpha_n)$，$B=(\beta_1,\cdots,\beta_n)$，则 $B=AC$，==$C=A^{-1}B$==`,
              R`坐标变换公式：同一个向量 $\gamma$ 在基 $\alpha$ 下坐标为 $x$，在基 $\beta$ 下坐标为 $y$，则 ==$x=Cy$==（定理3.12）。推导：$\gamma=Ax=By=ACy$，$A$ 可逆得 $x=Cy$`,
              R`期末 10 份卷里 8 份有一道 5 分的过渡矩阵小题（多是 $\mathbf R^2$），见题型 4`
            ],
            quiz: R`从基 $\alpha$ 到基 $\beta$ 的过渡矩阵，是 $A^{-1}B$ 还是 $B^{-1}A$？坐标变换是 $x=Cy$ 还是 $y=Cx$（$x$ 是哪组基下的坐标）？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", name: "判断一个集合是不是向量空间",
        signal: R`给出 $\mathbf R^n$ 的一个子集（用条件描述），问==是不是向量空间（子空间）==`,
        example: { q: R`验证：$V_3=\left\{(x_1,x_2,x_3)^{\mathrm T}\mid Ax_1+Bx_2+Cx_3=0,\ x_1,x_2,x_3\in\mathbf R\right\}$ 是 $\mathbf R^3$ 的子空间。`, src: "教材 例2.6（p65–66）" },
        idea: {
          key: R`==任取两个元素，验证和、数乘还满足条件==；要否定，==先看零向量==在不在，或举一个不封闭的反例。`,
          how: [R`++任取 $x,y\in V$，写出它们满足的条件++`, R`++算 $x+y$、$kx$，代进条件看是否仍成立++`, R`++两条都成立：是向量空间++`, R`++判断「不是」：零向量不满足条件，或找一组具体的 $x,y$ 使 $x+y\notin V$++`],
          refs: [
            { src: "教材 定义2.5 p65", text: R`若对于任意的 $x,y\in V$，$x+y\in V$，$kx\in V$（$k$ 为任意实数），则称 $V$ 是 $\mathbf R^n$ 的子空间，也称为向量空间` },
            { src: "李永乐讲义 第3章 定义3.7 p88", text: R`(1) $\forall\alpha,\beta\in W$，必有 $\alpha+\beta\in W$；(2) $\forall\alpha\in W$ 及任一实数 $k$，必有 $k\alpha\in W$，则称 $W$ 是 $n$ 维向量空间的子空间` }
          ]
        },
        think: R`$V_3$ 是满足一个齐次方程的向量全体。齐次方程「两边同乘 $k$、两个方程相加」右边还是 0，所以封闭。写法上就是把 $x+y$、$kx$ 的分量代进方程`,
        first: R`任取 $x=(x_1,x_2,x_3)^{\mathrm T}$，$y=(y_1,y_2,y_3)^{\mathrm T}\in V_3$，写出 $Ax_1+Bx_2+Cx_3=0$，$Ay_1+By_2+Cy_3=0$`,
        steps: [
          R`++验证加法封闭++：$x+y=(x_1+y_1,x_2+y_2,x_3+y_3)^{\mathrm T}$，$A(x_1+y_1)+B(x_2+y_2)+C(x_3+y_3)=0+0=0$，所以 $x+y\in V_3$`,
          R`++验证数乘封闭++：$kx=(kx_1,kx_2,kx_3)^{\mathrm T}$，$kAx_1+kBx_2+kCx_3=k\cdot0=0$，所以 $kx\in V_3$`,
          R`++下结论++：$V_3$ 对线性运算封闭，是 $\mathbf R^3$ 的子空间（几何上是过原点的平面）`,
          R`++对照++：把方程右边换成 1，$\{x\mid Ax_1+Bx_2+Cx_3=1\}$ 不含零向量，不是向量空间（不过原点的平面）`
        ],
        pitfall: R`!!只验证了加法没验证数乘!!；!!方程右边不是 0 也当成向量空间!!`,
        practice: "教材 例2.6–2.8（p65–66）；李永乐讲义 第3章 定义3.7 及解空间的例子（p88–89）"
      },
      {
        id: "t2", name: "验证一组向量是基，并求向量在这组基下的坐标",
        exam: "2/10", examNote: "5–6 分填空",
        signal: R`给出 $\mathbf R^3$（或 $\mathbf R^n$）中 $n$ 个向量，要求==证明是一组基、再求某向量的坐标==，或直接「求坐标」`,
        example: { q: R`证明：$\alpha_1=\begin{pmatrix}1\\2\\-3\end{pmatrix}$，$\alpha_2=\begin{pmatrix}0\\1\\1\end{pmatrix}$，$\alpha_3=\begin{pmatrix}1\\4\\1\end{pmatrix}$ 是 $\mathbf R^3$ 的一组基，并求向量 $\beta=\begin{pmatrix}1\\0\\-4\end{pmatrix}$ 在这组基下的坐标。`, src: "教材 例2.10（p66–67）" },
        idea: {
          key: R`==拼成 $(\alpha_1,\alpha_2,\alpha_3\mid\beta)$，只做初等行变换化成行最简形==：左边化成 $E$ 说明秩为 3、是基，右边那一列就是坐标。`,
          how: [R`++按列拼矩阵：基向量在左，要求坐标的向量在竖线右边++`, R`++只用初等行变换化行最简形（行变换不改变列向量之间的线性关系）++`, R`++左边秩 $=n$：$n$ 个 $n$ 维向量线性无关，是基++`, R`++右边一列就是坐标；代回 $k_1\alpha_1+k_2\alpha_2+k_3\alpha_3$ 检验++`],
          refs: [
            { src: "教材 例2.10 注 p67", text: "求向量在一组基下的坐标就是求向量用这组基线性表示时的系数，也就是求对应的非齐次线性方程组的解" },
            { src: "李永乐讲义 第3章 例3.26(2) p91", text: R`设 $x_1\alpha_1+x_2\alpha_2+x_3\alpha_3=\gamma$，对 $(\alpha_1,\alpha_2,\alpha_3\mid\gamma)$ 作初等行变换化为 $(E\mid x)$` }
          ]
        },
        think: R`「是基」和「求坐标」可以一次做完：方程组 $(\alpha_1,\alpha_2,\alpha_3)x=\beta$ 的系数矩阵秩为 3 就说明三个向量线性无关，而解就是坐标`,
        first: R`写出 $(\alpha_1,\alpha_2,\alpha_3\mid\beta)=\left(\begin{array}{ccc|c}1&0&1&1\\2&1&4&0\\-3&1&1&-4\end{array}\right)$，做 $r_2-2r_1$，$r_3+3r_1$`,
        steps: [
          R`++消第 1 列++：得 $\left(\begin{array}{ccc|c}1&0&1&1\\0&1&2&-2\\0&1&4&-1\end{array}\right)$`,
          R`++消第 2 列++：$r_3-r_2$ 得第 3 行 $(0,0,2\mid1)$，$\tfrac12r_3$ 得 $(0,0,1\mid\tfrac12)$`,
          R`++回代成行最简形++：$r_2-2r_3$、$r_1-r_3$ 得 $\left(\begin{array}{ccc|c}1&0&0&\frac12\\0&1&0&-3\\0&0&1&\frac12\end{array}\right)$`,
          R`++下结论++：$r(\alpha_1,\alpha_2,\alpha_3)=3$，$\alpha_1,\alpha_2,\alpha_3$ 线性无关，是 $\mathbf R^3$ 的一组基；$\beta$ 的坐标为 $\left(\frac12,-3,\frac12\right)$`,
          R`++检验++：$\frac12(1,2,-3)^{\mathrm T}-3(0,1,1)^{\mathrm T}+\frac12(1,4,1)^{\mathrm T}=(1,0,-4)^{\mathrm T}$（已用代码验算）`
        ],
        pitfall: R`!!把 $\beta$ 的分量当成坐标!!（只有标准基才是）；!!向量按行拼、或用了列变换!!`,
        practice: "教材 例2.10（p66–67）、练习题2.2 第1题（p67）；2020秋A卷 第5题、2022秋补考B卷 第7题（坐标）；李永乐讲义 例3.26(2)（p91）"
      },
      {
        id: "t3", name: "一次求几个向量的坐标、两组基下的坐标",
        signal: R`==同一组基下要求两个以上向量的坐标==，或同一个向量要求在==两组不同基==下的坐标`,
        example: { q: R`设 $A=(\alpha_1,\alpha_2,\alpha_3)=\begin{pmatrix}1&2&1\\2&3&1\\3&4&0\end{pmatrix}$，$B=(\beta_1,\beta_2)=\begin{pmatrix}1&-1\\1&-2\\2&1\end{pmatrix}$。验证 $\alpha_1,\alpha_2,\alpha_3$ 是 $\mathbf R^3$ 的一组基，并求 $\beta_1,\beta_2$ 在这组基下的坐标。`, src: "教材 例2.11（p67）" },
        idea: {
          key: R`==同一组基：把要求坐标的向量都放在竖线右边，一次行变换 $(A\mid B)\to(E\mid X)$==，$X$ 的每一列就是对应向量的坐标；两组基就各做一次。`,
          how: [R`++拼 $(\alpha_1,\cdots,\alpha_n\mid\beta_1,\cdots,\beta_s)$++`, R`++初等行变换把左边化成 $E$（化不成说明不是基）++`, R`++右边第 $j$ 列 = $\beta_j$ 的坐标++`, R`++两组不同的基：分别拼、分别化，不能混在一个矩阵里++`],
          refs: [
            { src: "教材 例2.11 p67", text: R`对向量组 $\alpha_1,\alpha_2,\alpha_3,\beta_1,\beta_2$ 拼成的矩阵进行初等行变换` },
            { src: "李永乐讲义 第3章 例3.24 p90", text: R`由 $[\beta_1,\beta_2]=[\alpha_1,\alpha_2]C$，即 $C=[\alpha_1,\alpha_2]^{-1}[\beta_1,\beta_2]$` }
          ]
        },
        think: R`两个方程组 $Ax=\beta_1$、$Ax=\beta_2$ 系数矩阵相同，消元步骤完全一样，所以把两个常数列并排放、一起消，效率翻倍。这和用 $(A\mid B)\to(E\mid A^{-1}B)$ 解矩阵方程是同一个操作`,
        first: R`写 $(A\mid B)=\left(\begin{array}{ccc|cc}1&2&1&1&-1\\2&3&1&1&-2\\3&4&0&2&1\end{array}\right)$，做 $r_2-2r_1$，$r_3-3r_1$`,
        steps: [
          R`++消第 1 列++：得 $\left(\begin{array}{ccc|cc}1&2&1&1&-1\\0&-1&-1&-1&0\\0&-2&-3&-1&4\end{array}\right)$`,
          R`++消第 2 列++：$r_3-2r_2$ 得 $(0,0,-1\mid1,4)$；再把各行首元化为 1：第 2 行 $(0,1,1\mid1,0)$，第 3 行 $(0,0,1\mid-1,-4)$`,
          R`++回代++：$r_2-r_3$ 得 $(0,1,0\mid2,4)$；$r_1-r_3-2r_2$ 得 $(1,0,0\mid-2,-5)$`,
          R`++读结果++：左边化成 $E$，$r(\alpha_1,\alpha_2,\alpha_3)=3$，是一组基；$\beta_1$ 的坐标 $(-2,2,-1)$，$\beta_2$ 的坐标 $(-5,4,-4)$（已用代码验算）`
        ],
        pitfall: R`!!两组不同的基拼在同一个矩阵里一起化!!；!!读坐标时把行当列读!!`,
        practice: "教材 例2.11（p67）、练习题2.2 第2题（p68）；李永乐讲义 例3.26（p90–91）"
      },
      {
        id: "t4", name: "求从一组基到另一组基的过渡矩阵",
        exam: "8/10", examNote: "5 分填空",
        signal: R`问「==从基 $\alpha_1,\alpha_2$ 到基 $\beta_1,\beta_2$ 的过渡矩阵==」`,
        example: { q: R`$\mathbf R^2$ 的两组基 $\alpha_1=(1,1)^{\mathrm T}$，$\alpha_2=(1,-1)^{\mathrm T}$；$\beta_1=(3,1)^{\mathrm T}$，$\beta_2=(7,-1)^{\mathrm T}$，求从基 $\alpha_1,\alpha_2$ 到基 $\beta_1,\beta_2$ 的过渡矩阵。`, src: "2025秋 期末A卷 第3题" },
        idea: {
          key: R`由 $(\beta_1,\beta_2)=(\alpha_1,\alpha_2)C$ 得 ==$C=A^{-1}B$==：拼 ==$(A\mid B)$ 行变换到 $(E\mid C)$==。==$C$ 的第 $j$ 列 = $\beta_j$ 在基 $\alpha$ 下的坐标==。`,
          how: [R`++记 $A=(\alpha_1,\alpha_2)$（旧基，「从」后面那组），$B=(\beta_1,\beta_2)$（新基，「到」后面那组）++`, R`++写出定义式 $B=AC$，所以 $C=A^{-1}B$++`, R`++二阶直接用伴随求 $A^{-1}$ 再乘；三阶用 $(A\mid B)\to(E\mid C)$++`, R`++检验：$AC$ 应等于 $B$++`],
          refs: [
            { src: "李永乐讲义 第3章 定义3.10 p89", text: R`$[\beta_1,\beta_2,\cdots,\beta_n]=[\alpha_1,\alpha_2,\cdots,\alpha_n]C$……则称矩阵 $C$ 为由基 $\alpha_1,\alpha_2,\cdots,\alpha_n$ 到基 $\beta_1,\beta_2,\cdots,\beta_n$ 的过渡矩阵` },
            { src: "李永乐讲义 第3章 例3.24 p90", text: R`或由式(3.2)有 $[\beta_1,\beta_2]=[\alpha_1,\alpha_2]C$，即 $C=[\alpha_1,\alpha_2]^{-1}[\beta_1,\beta_2]$` }
          ]
        },
        think: R`过渡矩阵就是「新基用旧基表示的系数」排成列。也可以逐个求：$\beta_1$ 在 $\alpha$ 下的坐标是第 1 列，$\beta_2$ 的坐标是第 2 列。二阶矩阵求逆最快：$\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$`,
        first: R`写出 $A=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$，$B=\begin{pmatrix}3&7\\1&-1\end{pmatrix}$，$C=A^{-1}B$`,
        steps: [
          R`++求 $A^{-1}$++：$|A|=-2$，$A^{-1}=\frac1{-2}\begin{pmatrix}-1&-1\\-1&1\end{pmatrix}=\frac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}$`,
          R`++相乘++：$C=\frac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}3&7\\1&-1\end{pmatrix}=\frac12\begin{pmatrix}4&6\\2&8\end{pmatrix}=\begin{pmatrix}2&3\\1&4\end{pmatrix}$`,
          R`++按列检验++：$2\alpha_1+\alpha_2=(3,1)^{\mathrm T}=\beta_1$，$3\alpha_1+4\alpha_2=(7,-1)^{\mathrm T}=\beta_2$。所以过渡矩阵为 $\begin{pmatrix}2&3\\1&4\end{pmatrix}$（与参考答案一致，已用代码验算）`
        ],
        pitfall: R`!!写成 $B^{-1}A$（方向反了）!!；!!把 $\beta_j$ 的坐标排成行，得到 $C^{\mathrm T}$!!`,
        practice: R`期末：2020秋A 第6题、2021秋A 第6题、2022.5补考 第6题、2022秋补考B 第6题（三阶）、2023春A 第7题、2023秋A 第8题（$\mathbf R^3$ 中两个向量张成的子空间）、2025秋B 第4题；李永乐讲义 例3.24（p90）、例3.27(2)（p91–92）`
      },
      {
        id: "t5", name: "研 · 用过渡矩阵做坐标变换、反求基",
        signal: R`已知==过渡矩阵 $C$==，求某向量在另一组基下的坐标，或由一组基和 $C$ 求另一组基`,
        example: { q: R`已知 $\alpha_1,\alpha_2,\alpha_3$ 和 $\beta_1,\beta_2,\beta_3$ 是 $\mathbf R^3$ 的两组基，从基 $\alpha$ 到基 $\beta$ 的过渡矩阵为 $C=\begin{pmatrix}0&1&1\\-1&-3&-2\\2&4&4\end{pmatrix}$，$\beta_1=(0,1,1)^{\mathrm T}$，$\beta_2=(-1,1,0)^{\mathrm T}$，$\beta_3=(1,2,1)^{\mathrm T}$。(1) 求基 $\alpha_1,\alpha_2,\alpha_3$；(2) 若向量 $\delta$ 在基 $\beta$ 下的坐标是 $(1,-3,5)^{\mathrm T}$，求 $\delta$ 在基 $\alpha$ 下的坐标。`, src: "李永乐讲义 第3章 例3.26（p90–91）" },
        idea: {
          key: R`两个公式：==$B=AC$==（基的关系）和 ==$x=Cy$==（坐标关系，$x$ 是旧基 $\alpha$ 下的坐标）。缺什么就从哪个式子解出来。`,
          how: [R`++写出 $B=AC$，求基：$A=BC^{-1}$++`, R`++坐标：$x=Cy$；反过来 $y=C^{-1}x$++`, R`++分清 $x$、$y$ 分别对应哪组基++`, R`++求出的基或坐标代回验证++`],
          refs: [
            { src: "李永乐讲义 第3章 定理3.12 p89", text: R`如果向量 $\gamma$ 在基底 $\alpha_1,\cdots,\alpha_n$ 的坐标为 $x_1,\cdots,x_n$，向量 $\gamma$ 在基底 $\beta_1,\cdots,\beta_n$ 的坐标为 $y_1,\cdots,y_n$，则坐标变换公式为……$x=Cy$` },
            { src: "李永乐讲义 第3章 例3.26 p90", text: R`$[\alpha_1,\alpha_2,\alpha_3]=[\beta_1,\beta_2,\beta_3]C^{-1}$` }
          ]
        },
        think: R`$\delta=By=ACy$，又 $\delta=Ax$，比较得 $x=Cy$：所以「新基下的坐标左乘 $C$ 得旧基下的坐标」。方向记不住时就现场推一遍这两行`,
        first: R`由 $(\beta_1,\beta_2,\beta_3)=(\alpha_1,\alpha_2,\alpha_3)C$，得 $(\alpha_1,\alpha_2,\alpha_3)=(\beta_1,\beta_2,\beta_3)C^{-1}$`,
        steps: [
          R`++求基++：$(\alpha_1,\alpha_2,\alpha_3)=\begin{pmatrix}0&-1&1\\1&1&2\\1&0&1\end{pmatrix}C^{-1}=\begin{pmatrix}1&2&1\\0&1&1\\-1&1&1\end{pmatrix}$，即 $\alpha_1=(1,0,-1)^{\mathrm T}$，$\alpha_2=(2,1,1)^{\mathrm T}$，$\alpha_3=(1,1,1)^{\mathrm T}$`,
          R`++检验基++：$(\alpha_1,\alpha_2,\alpha_3)C$ 的第 1 列 $=0\cdot\alpha_1-\alpha_2+2\alpha_3=(0,1,1)^{\mathrm T}=\beta_1$，其余两列同样成立`,
          R`++求坐标++：$x=Cy=\begin{pmatrix}0&1&1\\-1&-3&-2\\2&4&4\end{pmatrix}\begin{pmatrix}1\\-3\\5\end{pmatrix}=\begin{pmatrix}2\\-2\\10\end{pmatrix}$`,
          R`++下结论++：$\delta$ 在基 $\alpha$ 下的坐标为 $(2,-2,10)^{\mathrm T}$（检验：$2\alpha_1-2\alpha_2+10\alpha_3=\beta_1-3\beta_2+5\beta_3=(8,8,6)^{\mathrm T}$，已用代码验算）`
        ],
        pitfall: R`!!坐标变换写成 $y=Cx$!!；!!求基时写成 $A=C^{-1}B$!!（矩阵乘法不交换，$C^{-1}$ 要乘在右边）`,
        practice: "李永乐讲义 例3.25（两组基下坐标相同的向量，p91）、例3.26（p90–91）、例3.27（p91–92）"
      }
    ],

    pitfalls: [
      { id: "e1", wrong: R`$\{x\mid Ax=b\}$（$b\neq0$）也是向量空间`, why: R`不含零向量；两个解相加得 $A(x+y)=2b\neq b$，不封闭`, right: R`只有齐次方程组的解集是向量空间；判断时先看零向量`, test: R`$V=\{(x_1,x_2,x_3)^{\mathrm T}\mid x_1+x_2+x_3=1\}$ 是向量空间吗？`, ans: R`不是：$0\notin V$`, link: "知识点 齐次方程组的解集是向量空间" },
      { id: "e2", wrong: R`向量 $\alpha=(1,2,3)^{\mathrm T}$ 在任何基下的坐标都是 $(1,2,3)$`, why: R`只有标准基下坐标才等于分量`, right: R`解 $(\alpha_1,\alpha_2,\alpha_3)x=\alpha$ 求坐标`, test: R`$\alpha=(1,2,3)^{\mathrm T}$ 在基 $(1,0,0)^{\mathrm T},(1,1,0)^{\mathrm T},(1,1,1)^{\mathrm T}$ 下的坐标？`, ans: R`$(-1,-1,3)$（教材 练习题2.2 第1题）`, link: "题型 2" },
      { id: "e3", wrong: R`从基 $\alpha$ 到基 $\beta$ 的过渡矩阵是 $B^{-1}A$`, why: R`定义是 $B=AC$，所以 $C=A^{-1}B$；$B^{-1}A$ 是从 $\beta$ 到 $\alpha$ 的过渡矩阵`, right: R`先写定义式 $(\beta_1,\cdots,\beta_n)=(\alpha_1,\cdots,\alpha_n)C$ 再解 $C$`, test: R`$\alpha_1=(1,1)^{\mathrm T},\alpha_2=(1,0)^{\mathrm T}$ 到 $\beta_1=(1,2)^{\mathrm T},\beta_2=(2,3)^{\mathrm T}$ 的过渡矩阵？`, ans: R`$\begin{pmatrix}2&3\\-1&-1\end{pmatrix}$（2023春A 第7题）`, link: "题型 4" },
      { id: "e4", wrong: R`把 $\beta_j$ 在基 $\alpha$ 下的坐标排成过渡矩阵的第 $j$ 行`, why: R`$B=AC$ 按列看：$\beta_j=A\cdot(C\text{ 的第 } j\text{ 列})$`, right: R`坐标排成列；排成行得到的是 $C^{\mathrm T}$`, test: R`$\beta_1=2\alpha_1+\alpha_2$，$\beta_2=3\alpha_1+4\alpha_2$，过渡矩阵？`, ans: R`$\begin{pmatrix}2&3\\1&4\end{pmatrix}$，不是 $\begin{pmatrix}2&1\\3&4\end{pmatrix}$`, link: "题型 4" },
      { id: "e5", wrong: R`坐标变换公式是 $y=Cx$（$x$ 为旧基坐标）`, why: R`$\gamma=Ax=By=ACy$，比较得 $x=Cy$：$C$ 把新坐标变成旧坐标`, right: R`记不住就现场推：$Ax=By=ACy$`, test: R`$C=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ 是从 $\alpha$ 到 $\beta$ 的过渡矩阵，$\gamma$ 在 $\beta$ 下坐标 $(1,1)$，在 $\alpha$ 下坐标？`, ans: R`$x=Cy=(2,1)$`, link: "题型 5" },
      { id: "e6", wrong: R`$V=\{x\in\mathbf R^3\mid x_1+x_2+x_3=0\}$ 里的向量是 3 维的，所以 $\dim V=3$`, why: R`维数是基里向量的个数，不是每个向量的分量个数`, right: R`$V$ 是 $Ax=0$ 的解空间，$\dim V=n-r(A)=3-1=2$`, test: R`写出 $V$ 的一组基`, ans: R`如 $(-1,1,0)^{\mathrm T},(-1,0,1)^{\mathrm T}$`, link: "知识点 基与维数" },
      { id: "e7", wrong: R`$\mathbf R^3$ 中两个线性无关的向量就是 $\mathbf R^3$ 的一组基`, why: R`还要能表示 $\mathbf R^3$ 中所有向量；两个向量只能张成一个平面`, right: R`$\mathbf R^n$ 的基必须恰好 $n$ 个线性无关向量`, test: R`$(1,0,0)^{\mathrm T},(0,1,0)^{\mathrm T}$ 能表示 $(0,0,1)^{\mathrm T}$ 吗？`, ans: R`不能，所以不是 $\mathbf R^3$ 的基（是 $xOy$ 平面这个子空间的基）`, link: "知识点 基与维数" }
    ]
  });
})();
