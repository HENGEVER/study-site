/*
类型: 题型
标题: 线性代数 第2章 第1节 向量及其线性相关性 —— 知识点和题型梳理
科目: 线性代数
写入者: 线性代数科目项目
创建日期: 2026-12-15
更新日期: 2026-12-15
状态: 完成

页码一律是印刷页。教材 = 学校教材《线性代数》（第2版）第2章 2.1 节 p55–64（2026-12-15 按恆拍的照片转写，转换稿没有这一节）；
李永乐讲义 = 李永乐《线性代数辅导讲义》（提高版）第3章「n 维向量」；严选题 = 李永乐《复习全书·基础篇·线性代数基础严选题》第3章「向量」。
李永乐讲义页码 = 转换稿页尾标记减 1（纸质书页码）；严选题页码按转换稿页尾标记。张宇的书不再用（项目指令 2026-11-25）。
题型卡主体用教材例题和练习题2.1，李永乐讲义、严选题做分类和补充；教材没有的标「研」。
期末高频（exam 字段）= 江南期末真题 2020 后 10 份转写稿（Drive 知识库/线性代数/江南期末真题/）里出现的卷数。
所有数字答案已用代码（sympy）验算。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "2.1",
    chapter: 2,
    title: "向量及其线性相关性",
    pages: "教材 p55–64",
    sources: ["教材 2.1 p55–64（定义2.1–2.4、性质2.1–2.7、定理2.1–2.4、推论2.1、例2.1–2.5、练习题2.1）", "李永乐讲义 第3章 线性相关无关 p69–70、线性无关的判定与证明 p72–77（例3.1–3.11）、线性表出 p77–82（例3.12–3.16）、秩和极大无关组 p83–85（例3.17–3.19）", "严选题 第3章 例1、2、5、6、13、16（p24–27），自测练习 第1、3、8、12–14、16、17、21、25、28、29、31题（p29–36）", "江南期末真题 2020 后 10 份（期末高频统计）"],
    updated: "2026-12-15",

    framework: {
      main: R`把方程组的一列看成一个==向量==，整章就是在问两件事：一个向量==能不能由一组向量线性表示==（$Ax=\beta$ 有没有解），一组向量==有没有「多余」的==（线性相关：$Ax=0$ 有没有非零解）。两件事都化成矩阵的秩：$\beta$ 能表示 $\Leftrightarrow r(A)=r(A,\beta)$，列向量组相关 $\Leftrightarrow r(A)<$ 列数。把多余的去掉，剩下的就是==极大无关组==，它的个数是==向量组的秩==，而且和矩阵的秩、行秩、列秩是同一个数。`,
      nodes: [
        { id: "VEC", go: "p1", col: 0, row: 0, kind: "build", label: "n 维向量", sub: "默认是列向量" },
        { id: "COMB", go: "p2", col: 1, row: 0, kind: "func", label: "线性组合 · 线性表示", sub: R`$\Leftrightarrow Ax=\beta$ 有解` },
        { id: "EQV", go: "p3", col: 2, row: 0, kind: "map", label: "向量组的表示与等价", sub: "可以互相表示" },
        { id: "DEP", go: "p4", col: 0, row: 1, kind: "build", label: "线性相关 · 无关", sub: "有没有非零组合等于 0" },
        { id: "THM", go: "p6", col: 1, row: 1, kind: "prop", label: "相关 ⇔ 某个是其余的组合", sub: "无关 + 添一个相关 ⇒ 唯一表示" },
        { id: "RANKT", go: "p8", col: 2, row: 1, kind: "prop", label: "用秩、行列式判定", sub: R`相关 $\Leftrightarrow r(A)<n$` },
        { id: "MAX", go: "p10", col: 0, row: 2, kind: "build", label: "极大无关组", sub: "不唯一，但个数相同" },
        { id: "RK", go: "p11", col: 1, row: 2, kind: "map", label: "向量组的秩", sub: "= 矩阵的秩 = 行秩 = 列秩" }
      ],
      edges: [
        { from: "VEC", to: "COMB", label: "加法 + 数乘" },
        { from: "COMB", to: "EQV", label: "每个都能表示" },
        { from: "COMB", to: "DEP", label: "组合等于 0" },
        { from: "DEP", to: "THM", label: "换个说法" },
        { from: "DEP", to: "RANKT", label: "写成 Ax = 0" },
        { from: "THM", to: "MAX", label: "去掉多余的" },
        { from: "MAX", to: "RK", label: "数个数" },
        { from: "RANKT", to: "RK", label: "初等行变换求" }
      ],
      keys: [
        { q: R`怎样判断一个具体的向量组线性相关还是无关？`, a: R`拼成矩阵 $A=(\alpha_1,\cdots,\alpha_m)$：==$r(A)<m$ 相关，$r(A)=m$ 无关==（定理2.3 p59）；向量个数等于维数时看 ==$|A|=0$==（推论2.1 p60）；个数大于维数一定相关（性质2.4 p60）。` },
        { q: R`$\beta$ 能不能由 $\alpha_1,\cdots,\alpha_m$ 线性表示，怎么判断？`, a: R`就是方程组 $(\alpha_1,\cdots,\alpha_m)x=\beta$ 有没有解：==$r(A)=r(A,\beta)$ 能表示==，再等于 $m$ 时表示唯一；$r(A)<r(A,\beta)$ 不能表示（定义2.1 p56；李永乐讲义 第3章 定理3.4 p78）。` },
        { q: R`抽象向量组怎么证线性无关？`, a: R`==设 $k_1\beta_1+\cdots+k_s\beta_s=0$==，整理成已知无关组的组合，令系数全为 0 解出 $k_i=0$；或者写成 $(\beta_1,\cdots,\beta_s)=(\alpha_1,\cdots,\alpha_s)C$，==$|C|\neq0$ 就无关==（李永乐讲义 第3章 例3.4 p72）。` },
        { q: R`怎样求极大无关组，并用它表示其余向量？`, a: R`向量按列拼成矩阵，==只做初等行变换==化成行最简形：==主元所在的列==对应原来的向量就是一个极大无关组，非主元列的数就是表示系数（例2.5 p62–63）。` },
        { q: R`向量组的秩和矩阵的秩是什么关系？`, a: R`矩阵的秩 = 列向量组的秩（列秩）= 行向量组的秩（行秩）（定理2.4 p63）。所以求向量组的秩，就是拼成矩阵求秩。` }
      ]
    },

    points: [
      {
        group: "一、向量与线性表示",
        items: [
          {
            id: "p1", kind: "定义", name: "n 维向量", page: "教材 p55–56",
            body: R`$n$ 个有次序的数排成一列 $\alpha=(x_1,x_2,\cdots,x_n)^{\mathrm T}$ 叫 ==$n$ 维列向量==，排成一行叫 $n$ 维行向量；$n$ 维列向量的全体记作 $\mathbf R^n$。加法、数乘按分量做，和矩阵相同。==本书「向量」一词均指列向量==。`,
            notes: [
              R`列向量就是 $n\times1$ 矩阵，行向量就是 $1\times n$ 矩阵，所以向量的运算就是矩阵的运算（p56）`,
              R`写行向量时一定带转置号：$(1,2,3)^{\mathrm T}$ 才是列向量；$(1,2,3)$ 是行向量`
            ],
            quiz: R`$\alpha=(1,2,3)^{\mathrm T}$ 是几行几列的矩阵？`
          },
          {
            id: "p2", kind: "定义", name: "线性组合与线性表示", page: "教材 p56",
            body: R`$\alpha_1,\cdots,\alpha_m$ 是 $m$ 个 $n$ 维向量，$k_1,\cdots,k_m$ 是实数，==$k_1\alpha_1+\cdots+k_m\alpha_m$== 叫它们的==线性组合==，$k_i$ 叫组合系数。若 ==$\beta=k_1\alpha_1+\cdots+k_m\alpha_m$==，就说 $\beta$ 可由 $\alpha_1,\cdots,\alpha_m$ ==线性表示==（定义2.1）。`,
            notes: [
              R`换成方程组：==$\beta$ 能由 $\alpha_1,\cdots,\alpha_m$ 线性表示 $\Leftrightarrow(\alpha_1,\cdots,\alpha_m)x=\beta$ 有解 $\Leftrightarrow r(\alpha_1,\cdots,\alpha_m)=r(\alpha_1,\cdots,\alpha_m,\beta)$==；系数就是解（李永乐讲义 第3章 定理3.4 p78）`,
              R`例2.1：$\alpha_1=(1,0,2,0)^{\mathrm T}$，$\alpha_2=(3,-1,0,1)^{\mathrm T}$，$\alpha_3=(0,1,-1,0)^{\mathrm T}$，$\beta=(-2,3,0,-1)^{\mathrm T}$，有 $\beta=\alpha_1-\alpha_2+2\alpha_3$（p56）`,
              R`零向量是任何向量组的线性组合（系数全取 0）；$\alpha_i$ 本身也是 $\alpha_1,\cdots,\alpha_m$ 的线性组合（$\alpha_i$ 的系数取 1，其余取 0）`
            ],
            quiz: R`$\beta=(0,3)^{\mathrm T}$ 能由 $\alpha_1=(1,0)^{\mathrm T}$，$\alpha_2=(2,0)^{\mathrm T}$ 线性表示吗？`
          },
          {
            id: "p3", kind: "定义", name: "向量组的线性表示与等价", page: "教材 p56–57",
            body: R`若向量组 $S_1$ 中==每一个向量==都可由向量组 $S_2$ 线性表示，就说 ==$S_1$ 可由 $S_2$ 线性表示==；若 $S_1$、$S_2$ ==可以互相线性表示==，就说它们==等价==。线性表示有==传递性==：$S_1$ 可由 $S_2$ 表示，$S_2$ 可由 $S_3$ 表示，则 $S_1$ 可由 $S_3$ 表示（例2.2 推广 p57）。`,
            notes: [
              R`不同的向量组可以等价，例如 $\alpha_1,\alpha_2$ 与 $\alpha_1,\alpha_2,\alpha_1+\alpha_2$；向量组里的向量个数可以无限，但每个线性组合只用有限个（p56）`,
              R`$S_1$ 可由 $S_2$ 表示 $\Rightarrow r(S_1)\leqslant r(S_2)$；等价的向量组==秩相等==，反过来秩相等不一定等价（李永乐讲义 第3章 定理3.8 p83）`,
              R`矩阵写法：$(\beta_1,\cdots,\beta_s)=(\alpha_1,\cdots,\alpha_t)C$，$C$ 的第 $j$ 列就是 $\beta_j$ 的表示系数（性质2.5 证明 p60）`
            ],
            quiz: R`$\alpha_1,\alpha_2$ 与 $\alpha_1,\alpha_2,\alpha_1+\alpha_2$ 等价吗？`
          }
        ]
      },
      {
        group: "二、线性相关与线性无关",
        items: [
          {
            id: "p4", kind: "定义", name: "线性相关与线性无关", page: "教材 p57",
            body: R`若==存在不全为零==的数 $k_1,\cdots,k_m$，使 $k_1\alpha_1+\cdots+k_m\alpha_m=0$，就说 $\alpha_1,\cdots,\alpha_m$ ==线性相关==；否则叫==线性无关==，即 ==$k_1\alpha_1+\cdots+k_m\alpha_m=0$ 只在 $k_1=\cdots=k_m=0$ 时成立==（定义2.2）。`,
            notes: [
              R`例2.1 里 $\alpha_1-\alpha_2+2\alpha_3-\beta=0$，系数 $1,-1,2,-1$ 不全为 0，这 4 个向量线性相关（p57）`,
              R`$e_1=(1,0,0)^{\mathrm T},e_2=(0,1,0)^{\mathrm T},e_3=(0,0,1)^{\mathrm T}$ 线性无关：$k_1e_1+k_2e_2+k_3e_3=(k_1,k_2,k_3)^{\mathrm T}=0\Rightarrow k_i=0$（p57）`,
              R`==系数全取 0 时组合总等于 0==，这说明不了任何事；相关的关键是「==不全为零==」的系数也能做到`,
              R`一个向量：相关 $\Leftrightarrow$ 它是零向量；两个向量：相关 $\Leftrightarrow$ ==对应分量成比例==`
            ],
            quiz: R`$(1,2)^{\mathrm T},(2,4)^{\mathrm T}$ 相关还是无关？写出一组不全为零的系数。`
          },
          {
            id: "p5", kind: "性质", name: "部分与整体", page: "教材 p57–58",
            body: R`==含零向量的向量组必线性相关==（性质2.1）；==含两个相同向量的向量组必线性相关==（性质2.2）；==部分组相关 $\Rightarrow$ 整体相关；整体无关 $\Rightarrow$ 部分无关==（性质2.3）。`,
            notes: [
              R`性质2.3 证明：部分组 $\alpha_1,\cdots,\alpha_r$ 有不全为零的 $k_1,\cdots,k_r$ 使组合为 0，其余向量的系数补 0 即可；第二句是第一句的逆否命题（p58）`,
              R`==反过来都不成立==：整体相关时部分组可以无关，部分无关时整体可以相关（李永乐讲义 第3章 定理3.2 p69）`,
              R`研：==无关组每个向量添上几个分量（延伸组）仍无关；相关组去掉几个分量（缩短组）仍相关==，反之不成立（李永乐讲义 第3章 定理3.3 p70）`
            ],
            quiz: R`$\alpha_1,\alpha_2,\alpha_3$ 线性相关，能推出 $\alpha_1,\alpha_2$ 线性相关吗？`
          },
          {
            id: "p6", kind: "定理", name: "相关 ⇔ 有一个是其余的组合", page: "教材 p58",
            body: R`$m\ (m\geqslant2)$ 个向量 $\alpha_1,\cdots,\alpha_m$ 线性相关 $\Leftrightarrow$ ==其中必有一个向量是其余 $m-1$ 个向量的线性组合==（定理2.1）。`,
            notes: [
              R`证：相关时设 $k_1\neq0$，两边除以 $k_1$ 得 $\alpha_1=-\frac{k_2}{k_1}\alpha_2-\cdots-\frac{k_m}{k_1}\alpha_m$；反之把 $\alpha_1=k_2\alpha_2+\cdots$ 移项，$\alpha_1$ 的系数是 $-1\neq0$（p58）`,
              R`==「有一个」不是「每一个」==：$(1,0)^{\mathrm T},(2,0)^{\mathrm T},(0,1)^{\mathrm T}$ 相关，但 $(0,1)^{\mathrm T}$ 不能由前两个表示`
            ],
            quiz: R`向量组线性无关，用定理2.1 怎么说？`
          },
          {
            id: "p7", kind: "定理", name: "无关组添一个向量变相关 ⇒ 唯一表示", page: "教材 p58",
            body: R`若 ==$\alpha_1,\cdots,\alpha_m$ 线性无关==，而 ==$\alpha_1,\cdots,\alpha_m,\beta$ 线性相关==，则 ==$\beta$ 可由 $\alpha_1,\cdots,\alpha_m$ 线性表示，且表示法唯一==（定理2.2）。`,
            notes: [
              R`证 $\beta$ 的系数 $k\neq0$：若 $k=0$，则 $k_1\alpha_1+\cdots+k_m\alpha_m=0$ 且 $k_i$ 不全为零，与无关矛盾（p58）`,
              R`唯一性：两种表示相减得 $(k_1-l_1)\alpha_1+\cdots+(k_m-l_m)\alpha_m=0$，由无关得 $k_i=l_i$（p58）。反过来也对：==表示法唯一 $\Leftrightarrow$ $\alpha_1,\cdots,\alpha_r$ 线性无关==（练习题2.1 第7题 p64）`
            ],
            quiz: R`$\alpha_1,\alpha_2$ 无关，$\alpha_1,\alpha_2,\beta$ 相关，$\beta$ 的表示式可能有两种吗？`
          },
          {
            id: "p8", kind: "定理", name: "用方程组、秩、行列式判定相关性", page: "教材 p59–60",
            body: R`$A=(\beta_1,\cdots,\beta_n)$ 按列分块，则 ==$\beta_1,\cdots,\beta_n$ 线性相关 $\Leftrightarrow Ax=0$ 有非零解 $\Leftrightarrow r(A)<n$==（定理2.3）。$A$ 为 $n$ 阶方阵时：$n$ 个列（行）向量线性相关 ==$\Leftrightarrow|A|=0\Leftrightarrow r(A)<n$==（推论2.1）。`,
            notes: [
              R`道理：$k_1\beta_1+\cdots+k_n\beta_n=A\begin{pmatrix}k_1\\\vdots\\k_n\end{pmatrix}$，「有不全为零的 $k$」就是「$Ax=0$ 有非零解」（p59–60）`,
              R`==判定的是「列」==：$A$ 是 $m\times n$ 矩阵时看 $r(A)$ 和==列数 $n$== 比；相应地，行向量组相关 $\Leftrightarrow r(A)<$ 行数`,
              R`无关 $\Leftrightarrow r(\alpha_1,\cdots,\alpha_s)=s$，即==秩等于向量个数==（李永乐讲义 第3章 定理3.1 p69）`
            ],
            quiz: R`3 个 4 维向量拼成 $4\times3$ 矩阵，秩是 3，它们相关还是无关？`
          },
          {
            id: "p9", kind: "性质", name: "个数多于维数；多数由少数表示", page: "教材 p60",
            body: R`==$m>n$ 时，$m$ 个 $n$ 维向量必线性相关==（性质2.4）。若 $\xi_1,\cdots,\xi_r$ 可由 $\eta_1,\cdots,\eta_s$ 线性表示，且 ==$r>s$==，则 ==$\xi_1,\cdots,\xi_r$ 线性相关==（性质2.5，「多数向量由少数向量表示，多数必相关」）。`,
            notes: [
              R`性质2.4：拼成 $n\times m$ 矩阵，秩 $\leqslant n<m$。所以平面内任意 3 个向量、三维空间任意 4 个向量都相关（p60）`,
              R`性质2.5 证明：$(\xi_1,\cdots,\xi_r)=(\eta_1,\cdots,\eta_s)A$，$A$ 是 $s\times r$ 矩阵，$r>s$，$Ax=0$ 有非零解 $k$，两边右乘 $k$ 得 $\sum k_j\xi_j=0$（p60）`,
              R`逆否：==无关组 $\alpha_1,\cdots,\alpha_s$ 可由 $\beta_1,\cdots,\beta_t$ 表示 $\Rightarrow s\leqslant t$==（李永乐讲义 第3章 定理3.7 推论 p78）`
            ],
            quiz: R`4 个 3 维向量一定相关吗？3 个 4 维向量呢？`
          }
        ]
      },
      {
        group: "三、极大无关组与秩",
        items: [
          {
            id: "p10", kind: "定义", name: "极大无关组", page: "教材 p61–62",
            body: R`向量组 $S$ 的部分组 $M$ ==线性无关==，并且==把 $S$ 中任意一个向量添进 $M$ 都线性相关==，就称 $M$ 是 $S$ 的==极大线性无关组==（极大无关组，定义2.3）。$S$ 中==任一向量都可由极大无关组唯一地线性表示==（性质2.6），所以==向量组与它的极大无关组等价==。`,
            notes: [
              R`例2.4：$e_1,e_2,e_3$ 是 $\mathbf R^3$ 的一个极大无关组，因为它们无关，且任意 $x=x_1e_1+x_2e_2+x_3e_3$（p61）`,
              R`==极大无关组不唯一==：例如 $(1,0)^{\mathrm T},(0,1)^{\mathrm T},(1,1)^{\mathrm T}$ 中任意两个都是极大无关组。教材 p61 的例子说明了这一点，但==每个极大无关组的向量个数都相同==（p61–62）`,
              R`性质2.6 由定理2.2 推出：$M$ 无关，$M$ 添一个向量相关 $\Rightarrow$ 那个向量能由 $M$ 唯一表示（p62）`
            ],
            quiz: R`向量组只有一个非零向量 $\alpha$ 和若干零向量，极大无关组是什么？`
          },
          {
            id: "p11", kind: "定义", name: "向量组的秩", page: "教材 p62",
            body: R`==向量组的任意两个极大无关组所含向量个数相等==（性质2.7），这个个数叫==向量组的秩==，记作 $r(S)$ 或 $\mathrm{rank}(S)$（定义2.4）。`,
            notes: [
              R`性质2.7 证明：两个极大无关组可以互相表示，个数多的那个由个数少的表示就会相关（性质2.5），矛盾（p62）`,
              R`$\alpha_1,\cdots,\alpha_s$ 线性无关 ==$\Leftrightarrow$ 秩 $=s$==；只含零向量的向量组秩为 0`,
              R`==$S_1$ 可由 $S_2$ 表示 $\Rightarrow r(S_1)\leqslant r(S_2)$==；等价向量组秩相等（李永乐讲义 第3章 定理3.8 及推论 p83）`
            ],
            quiz: R`向量组的秩为 3，里面任意 4 个向量一定相关吗？任意 3 个一定无关吗？`
          },
          {
            id: "p12", kind: "方法", name: "初等行变换保持列向量之间的线性关系", page: "教材 p62–63",
            body: R`对 $A=(\alpha_1,\cdots,\alpha_m)$ 作==初等行变换==得 $B=(\beta_1,\cdots,\beta_m)$，则 $Ax=0$ 与 $Bx=0$ 同解，所以 ==$\alpha_j$ 之间的线性关系和 $\beta_j$ 之间的完全一样==。化成==行最简形==后：主元列是一个极大无关组，非主元列的元素就是表示系数（例2.5）。`,
            notes: [
              R`例2.5 化出 $B$ 后 $2\beta_1-3\beta_2+\beta_3=0$，即 $(2,-3,1,0,0)^{\mathrm T}$ 是 $Bx=0$ 的解，也就是 $Ax=0$ 的解，所以 $\alpha_3=-2\alpha_1+3\alpha_2$（p63）`,
              R`==只能用行变换==：列变换会把列向量混起来，关系就变了。行向量组求极大无关组时，先转置成列`
            ],
            quiz: R`把向量按列拼好后，交换第 1、2 列再求极大无关组，可以吗？`
          },
          {
            id: "p13", kind: "定理", name: "秩 = 行秩 = 列秩", page: "教材 p63",
            body: R`矩阵的==列向量组的秩叫列秩，行向量组的秩叫行秩==。==矩阵的秩等于它的列秩，也等于它的行秩==（定理2.4）。`,
            notes: [
              R`所以==求向量组的秩 = 拼成矩阵求秩==，第 1 章 1.5 节化阶梯形的办法全部能用`,
              R`$m\times n$ 矩阵的秩 $\leqslant\min\{m,n\}$，从向量组看就是：列秩不超过列的维数 $m$，也不超过列的个数 $n$`
            ],
            quiz: R`$3\times5$ 矩阵的 5 个列向量最多有几个线性无关？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", name: "判定具体向量组是否线性相关",
        signal: R`给出几个==具体数字的向量==，问线性相关还是无关`,
        example: { q: R`判定下列各组向量是否线性相关：(1) $\alpha=(2,3,-2,5,1)^{\mathrm T}$，$\beta=(3,-1,2,0,4)^{\mathrm T}$，$\gamma=(4,-5,6,-5,7)^{\mathrm T}$；(2) $\alpha=(1,-2,3,-1)^{\mathrm T}$，$\beta=(2,-1,2,2)^{\mathrm T}$，$\gamma=(3,1,2,3)^{\mathrm T}$；(3) $\alpha_1=(1,2,3)^{\mathrm T}$，$\alpha_2=(1,\sqrt2,\sqrt3)^{\mathrm T}$，$\alpha_3=(1,2^2,3^2)^{\mathrm T}$，$\alpha_4=\left(1,\frac12,\frac13\right)^{\mathrm T}$。`, src: "教材 练习题2.1 第4题（p64）" },
        idea: {
          key: R`==先数个数和维数==：个数 > 维数直接相关；个数 = 维数算行列式；个数 < 维数拼矩阵求秩，==秩 < 个数就相关==。`,
          how: [
            R`++比较向量个数 $m$ 和维数 $n$：$m>n$ 直接相关++`,
            R`++$m=n$：拼成方阵算行列式，$=0$ 相关，$\neq0$ 无关++`,
            R`++$m<n$：按列拼成矩阵，行变换化阶梯形，数非零行得秩++`,
            R`++秩 $<m$ 相关，秩 $=m$ 无关；相关时顺便读出一个组合关系++`
          ],
          refs: [
            { src: "李永乐讲义 第3章 定理3.1 p69", text: R`向量组 $\alpha_1,\cdots,\alpha_s$ 线性相关 $\Leftrightarrow$ 齐次线性方程组 $[\alpha_1,\cdots,\alpha_s]x=0$ 有非零解 $\Leftrightarrow$ 向量组的秩 $r(\alpha_1,\cdots,\alpha_s)<s$` },
            { src: "李永乐讲义 第3章 推论2 p69", text: R`$n+1$ 个 $n$ 维向量一定线性相关` }
          ]
        },
        think: R`(1)(2) 都是 3 个向量，维数比 3 大，只能求秩；(3) 是 4 个 3 维向量，不用算`,
        first: R`(1) 拼成 $5\times3$ 矩阵 $(\alpha,\beta,\gamma)$，作初等行变换`,
        steps: [
          R`++(1) 求秩++：$(\alpha,\beta,\gamma)$ 化成行最简形 $\begin{pmatrix}1&0&-1\\0&1&2\\0&0&0\\0&0&0\\0&0&0\end{pmatrix}$，秩 $2<3$，==线性相关==，并且 $\gamma=-\alpha+2\beta$`,
          R`++(2) 求秩++：$(\alpha,\beta,\gamma)$ 化成阶梯形后有 3 个非零行，秩 $=3$，==线性无关==`,
          R`++(3) 数个数++：4 个 3 维向量，个数大于维数，由性质2.4 ==必线性相关==`,
          R`++检查++：$-\alpha+2\beta=(-2+6,-3-2,2+4,-5+0,-1+8)^{\mathrm T}=(4,-5,6,-5,7)^{\mathrm T}=\gamma$（已用代码验算）`
        ],
        pitfall: R`!!列变换和行变换混用后再读组合关系!!（判相关性只看秩可以混用，读关系只能行变换）；!!看到根号、平方就硬算 4 个向量!!（先数个数）`,
        practice: R`教材 练习题2.1 第4题（p64）；严选题 第3章 例5、例6（p25–26）；李永乐讲义 第3章 例3.1（p70）`
      },
      {
        id: "t2", name: "含参数：向量组线性相关（无关），求参数",
        signal: R`向量里带参数 $t$、$a$，问「何值时线性相关 / 无关」`,
        exam: "4/10", examNote: "填空选择或大题第一问",
        example: { q: R`设 $\alpha_1=(1,1,1)^{\mathrm T}$，$\alpha_2=(1,2,3)^{\mathrm T}$，$\alpha_3=(1,3,t)^{\mathrm T}$。问当 $t$ 为何值时，(1) 向量组 $\alpha_1,\alpha_2,\alpha_3$ 线性无关？(2) 向量组 $\alpha_1,\alpha_2,\alpha_3$ 线性相关？`, src: "教材 练习题2.1 第3题（p63）；2022 秋补考 B 卷第 9 题同组向量" },
        idea: {
          key: R`==个数 = 维数：令 $|\alpha_1,\cdots,\alpha_n|=0$ 解参数==；个数 < 维数：化阶梯形，让秩 $<$ 个数。`,
          how: [
            R`++按列拼成矩阵，看是不是方阵++`,
            R`++方阵：算行列式，因式分解，$=0$ 的参数值使相关，其余无关++`,
            R`++非方阵：行变换化阶梯形，让含参数的那一行变成零行++`,
            R`++题目还要表示时，把参数代回，化行最简形读系数++`
          ],
          refs: [
            { src: "教材 推论2.1 p60", text: R`设 $A$ 为 $n$ 阶矩阵，则 $A$ 的 $n$ 个列向量（或行向量）线性相关当且仅当行列式 $|A|=0$ 当且仅当 $r(A)<n$` },
            { src: "李永乐讲义 第3章 例3.3 p72", text: "4个四维向量可用行列式" }
          ]
        },
        think: R`3 个 3 维向量，直接算行列式；行列式是 $t$ 的一次式，只有一个值使它为 0`,
        first: R`$|\alpha_1,\alpha_2,\alpha_3|=\begin{vmatrix}1&1&1\\1&2&3\\1&3&t\end{vmatrix}$`,
        steps: [
          R`++算行列式++：$r_2-r_1,\ r_3-r_1$ 得 $\begin{vmatrix}1&1&1\\0&1&2\\0&2&t-1\end{vmatrix}=t-1-4=t-5$`,
          R`++下结论++：(1) ==$t\neq5$ 时 $|\ |\neq0$，线性无关==；(2) ==$t=5$ 时线性相关==`,
          R`++顺手写出关系++：$t=5$ 时 $\alpha_1-2\alpha_2+\alpha_3=0$，即 $\alpha_3=2\alpha_2-\alpha_1$，或 $\alpha_2=\frac12(\alpha_1+\alpha_3)$（期末题就问这一步，已用代码验算）`
        ],
        pitfall: R`!!行列式算错一个符号，参数值全错!!（算完代一个值回去检查）；!!非方阵也去算「行列式」!!`,
        practice: R`教材 练习题2.1 第3题（p63）；严选题 第3章 自测练习 第1、25题（p29、p34）；李永乐讲义 第3章 例3.2、例3.3（p70–72）；期末：2022 秋 A 卷、2024 春 A 卷第 6 题（矩阵的列向量组相关，求 $t$）`
      },
      {
        id: "t3", name: "含参数：β 能否由 α 线性表示（唯一 / 不唯一 / 不能）",
        signal: R`问「何值时 $\beta$ ==可由 $\alpha_1,\cdots,\alpha_m$ 线性表示，表示式唯一 / 不唯一 / 不能表示==」`,
        example: { q: R`设有三维列向量 $\alpha_1=(1+\lambda,1,1)^{\mathrm T}$，$\alpha_2=(1,1+\lambda,1)^{\mathrm T}$，$\alpha_3=(1,1,1+\lambda)^{\mathrm T}$，$\beta=(0,\lambda,\lambda^2)^{\mathrm T}$。问 $\lambda$ 取何值时，(1) $\beta$ 可由 $\alpha_1,\alpha_2,\alpha_3$ 线性表示，且表达式唯一？(2) $\beta$ 可由 $\alpha_1,\alpha_2,\alpha_3$ 线性表示，但表达式不唯一？(3) $\beta$ 不能由 $\alpha_1,\alpha_2,\alpha_3$ 线性表示？`, src: "教材 练习题2.1 第5题（p64）；严选题 第3章 例2（p25）同题" },
        idea: {
          key: R`==转成方程组 $(\alpha_1,\cdots,\alpha_m)x=\beta$==：$r(A)=r(A,\beta)=m$ 唯一，$r(A)=r(A,\beta)<m$ 不唯一，$r(A)<r(A,\beta)$ 不能表示。`,
          how: [
            R`++写出系数矩阵 $A=(\alpha_1,\cdots,\alpha_m)$ 和增广矩阵 $(A,\beta)$++`,
            R`++$A$ 是方阵：先算 $|A|$，$|A|\neq0$ 时唯一表示++`,
            R`++把使 $|A|=0$ 的参数逐个代入增广矩阵，化阶梯形比较两个秩++`,
            R`++按「唯一 / 不唯一 / 不能」三种情况写结论++`
          ],
          refs: [
            { src: "李永乐讲义 第3章 定理3.4 p78", text: R`向量 $\beta$ 可由向量组 $\alpha_1,\cdots,\alpha_s$ 线性表出 $\Leftrightarrow$ 非齐次线性方程组 $[\alpha_1,\cdots,\alpha_s]x=\beta$ 有解 $\Leftrightarrow$ 秩 $r[\alpha_1,\cdots,\alpha_s]=r[\alpha_1,\cdots,\alpha_s,\beta]$` },
            { src: "教材 定理2.2 p58", text: R`若向量组 $\alpha_1,\cdots,\alpha_m$ 线性无关，但 $\alpha_1,\cdots,\alpha_m,\beta$ 线性相关，则 $\beta$ 是 $\alpha_1,\cdots,\alpha_m$ 的线性组合，且其线性表示唯一` }
          ]
        },
        think: R`$A$ 每行和都是 $\lambda+3$，行列式好算；它为 0 的 $\lambda$ 只有 $0$ 和 $-3$，这两个值单独代入看增广矩阵`,
        first: R`$|A|=\begin{vmatrix}1+\lambda&1&1\\1&1+\lambda&1\\1&1&1+\lambda\end{vmatrix}$，各列加到第 1 列提出 $\lambda+3$`,
        steps: [
          R`++算 $|A|$++：$|A|=(\lambda+3)\begin{vmatrix}1&1&1\\1&1+\lambda&1\\1&1&1+\lambda\end{vmatrix}=(\lambda+3)\lambda^2$`,
          R`++唯一的情形++：$\lambda\neq0$ 且 $\lambda\neq-3$ 时 $|A|\neq0$，$r(A)=r(A,\beta)=3$，==表示唯一==`,
          R`++$\lambda=0$++：$\alpha_1=\alpha_2=\alpha_3=(1,1,1)^{\mathrm T}$，$\beta=0$，$r(A)=r(A,\beta)=1<3$，==能表示但不唯一==`,
          R`++$\lambda=-3$++：$(A,\beta)=\begin{pmatrix}-2&1&1&0\\1&-2&1&-3\\1&1&-2&9\end{pmatrix}$，三行相加得 $(0,0,0,6)$，$r(A)=2<r(A,\beta)=3$，==不能表示==（已用代码验算）`
        ],
        pitfall: R`!!$|A|=0$ 就说「不能表示」!!（$\lambda=0$ 时照样能表示）；!!只比较 $r(A)$ 和 $3$，忘了看增广矩阵!!`,
        practice: R`教材 练习题2.1 第5题（p64）；严选题 第3章 例1（p24）、自测练习 第12、14、17题（p31–32，第14题是往年期末原题：2023 春 A 卷第 8 题）；李永乐讲义 第3章 例3.12（p78）；3.3 节「含参方程组」是同一套方法`
      },
      {
        id: "t4", name: "已知一组无关，证明（判断）新组线性无关：系数矩阵法",
        signal: R`已知 ==$\alpha_1,\cdots,\alpha_s$ 线性无关==，新向量组是它们的==具体组合==（如 $\alpha_1+\alpha_2,\alpha_2+\alpha_3,\cdots$），问新组相关还是无关`,
        exam: "9/10", examNote: "8 分证明题，都从「设组合为 0」起步",
        example: { q: R`已知向量组 $\alpha_1,\alpha_2,\alpha_3,\alpha_4$ 线性无关，判断下列向量组的线性相关性：(1) $\alpha_1+\alpha_2,\alpha_2+\alpha_3,\alpha_3+\alpha_4,\alpha_4+\alpha_1$；(2) $\alpha_1-\alpha_2,\alpha_2-\alpha_3,\alpha_3-\alpha_4,\alpha_4-\alpha_1$；(3) $\alpha_1+\alpha_2,\alpha_2+\alpha_3,\alpha_3+\alpha_4,\alpha_4-\alpha_1$；(4) $\alpha_1+\alpha_2,\alpha_2+\alpha_3,\alpha_3-\alpha_4,\alpha_4-\alpha_1$。`, src: "教材 练习题2.1 第6题（p64）" },
        idea: {
          key: R`==$(\beta_1,\cdots,\beta_s)=(\alpha_1,\cdots,\alpha_s)C$，$\alpha$ 无关时：$|C|\neq0\Leftrightarrow\beta$ 无关==；写证明时设 $\sum k_i\beta_i=0$，按 $\alpha_i$ 合并，系数全为 0 得到关于 $k$ 的方程组，系数行列式就是 $|C|$。`,
          how: [
            R`++把每个 $\beta_j$ 的系数写成 $C$ 的第 $j$ 列++`,
            R`++算 $|C|$：$\neq0$ 无关，$=0$ 相关++`,
            R`++证明题写法：设 $k_1\beta_1+\cdots+k_s\beta_s=0$，按 $\alpha_i$ 合并同类项++`,
            R`++由 $\alpha$ 无关，各 $\alpha_i$ 的系数为 0，得齐次方程组，系数行列式 $\neq0$ 推出 $k_i=0$++`
          ],
          refs: [
            { src: "李永乐讲义 第3章 例3.4 p72", text: R`$[\beta_1,\beta_2,\beta_3]=[\alpha_1,\alpha_2,\alpha_3]\begin{bmatrix}3&0&-5\\2&1&0\\0&-1&4\end{bmatrix}$。因为矩阵可逆，所以 $r(\beta_1,\beta_2,\beta_3)=r(\alpha_1,\alpha_2,\alpha_3)=3$，即 $\beta_1,\beta_2,\beta_3$ 线性无关` },
            { src: "李永乐讲义 第3章 p72", text: R`用定义法证 $\alpha_1,\cdots,\alpha_s$ 线性无关：设 $k_1\alpha_1+\cdots+k_s\alpha_s=0$ ↓ 恒等变形 $k_1=0,\cdots,k_s=0$` }
          ]
        },
        think: R`四组都是 4 个向量由 $\alpha_1,\cdots,\alpha_4$ 表示，各写一个 4 阶系数矩阵 $C$ 算行列式；(1)(2) 能直接凑出组合为 0`,
        first: R`(1) $(\beta_1,\beta_2,\beta_3,\beta_4)=(\alpha_1,\alpha_2,\alpha_3,\alpha_4)\begin{pmatrix}1&0&0&1\\1&1&0&0\\0&1&1&0\\0&0&1&1\end{pmatrix}$`,
        steps: [
          R`++(1)++：$|C|=1-1=0$，==线性相关==；具体地 $\beta_1-\beta_2+\beta_3-\beta_4=0$`,
          R`++(2)++：四个向量相加 $=0$，系数 $1,1,1,1$ 不全为零，==线性相关==`,
          R`++(3)++：$C=\begin{pmatrix}1&0&0&-1\\1&1&0&0\\0&1&1&0\\0&0&1&1\end{pmatrix}$，按第 1 行展开 $|C|=1\cdot1+(-1)\cdot(-1)^{1+4}\cdot1=2\neq0$，==线性无关==`,
          R`++(4)++：$|C|=0$，==线性相关==；具体地 $\beta_1-\beta_2+\beta_3+\beta_4=0$（四个行列式都已用代码验算）`,
          R`++证明题的写法++（以 (3) 为例）：设 $k_1(\alpha_1+\alpha_2)+k_2(\alpha_2+\alpha_3)+k_3(\alpha_3+\alpha_4)+k_4(\alpha_4-\alpha_1)=0$，得 $(k_1-k_4)\alpha_1+(k_1+k_2)\alpha_2+(k_2+k_3)\alpha_3+(k_3+k_4)\alpha_4=0$；由 $\alpha_i$ 无关，四个系数都为 0，这个齐次方程组的系数行列式是 $2\neq0$，只有零解，所以无关`
        ],
        pitfall: R`!!凭「个数是偶数就相关」的印象下结论!!（(3) 就是无关）；!!合并同类项时漏掉 $\alpha_4-\alpha_1$ 里的 $-\alpha_1$!!`,
        practice: R`教材 练习题2.1 第1、6题（p63–64）；严选题 第3章 自测练习 第3、8、21题（p29–33）；李永乐讲义 第3章 例3.4、例3.10、例3.11（p72–77）；期末：2020 秋 A 卷第 12 题（$\alpha_1+\alpha_2,\alpha_2+\alpha_3,\alpha_3+\alpha_1$ 无关、$\alpha_1-\alpha_2,\cdots$ 相关）、2022 秋补考 B 卷第 15 题`
      },
      {
        id: "t5", name: "证明线性无关：设组合为 0，左乘 A 消项",
        signal: R`条件里有矩阵 $A$ 作用在向量上：==$A\alpha_1=0$、$A\alpha_2=\alpha_1$、$A^m\alpha=0$== 一类，或 $\beta$ 是 $Ax=b$ 的解、$\alpha_i$ 是 $Ax=0$ 的解`,
        exam: "7/10", examNote: "证明题；β+α 型 5 次（要用 2.3 解的结构），Aα 型 2 次",
        example: { q: R`设 $\alpha_1\neq0$，$A\alpha_1=0$，$A\alpha_2=\alpha_1$，$A^2\alpha_3=\alpha_1$，证明 $\alpha_1,\alpha_2,\alpha_3$ 线性无关。`, src: "2025 秋 B 卷第 15 题（往年期末原题）；李永乐讲义 第3章 例3.5、例3.6 同法" },
        idea: {
          key: R`==设 $k_1\alpha_1+k_2\alpha_2+k_3\alpha_3=0$，两边左乘 $A$ 的适当次幂，让大部分项变成 0==，逐个解出 $k_i=0$。`,
          how: [
            R`++设 $k_1\alpha_1+\cdots+k_s\alpha_s=0$++`,
            R`++看哪个向量「最晚变成 0」，左乘能只留下它的那个幂++`,
            R`++得到 $k\cdot(\text{非零向量})=0$，推出这个 $k=0$++`,
            R`++代回原式，降一次幂再乘，依次得到其余 $k_i=0$++`
          ],
          refs: [
            { src: "李永乐讲义 第3章 例3.5 p72", text: "（用定义，同乘）设……" },
            { src: "李永乐讲义 第3章 p72", text: "若向量的坐标没有给出，通常用定义法或用秩的理论来分析判断论证，也要有反证法的构思" }
          ]
        },
        think: R`$A^2$ 作用后：$A^2\alpha_1=0$，$A^2\alpha_2=A\alpha_1=0$，只有 $A^2\alpha_3=\alpha_1\neq0$ 留下，所以先乘 $A^2$`,
        first: R`设 $k_1\alpha_1+k_2\alpha_2+k_3\alpha_3=0$ ①`,
        steps: [
          R`++左乘 $A^2$++：$k_1A^2\alpha_1+k_2A^2\alpha_2+k_3A^2\alpha_3=0+0+k_3\alpha_1=0$，而 $\alpha_1\neq0$，所以 $k_3=0$`,
          R`++代回再左乘 $A$++：① 变成 $k_1\alpha_1+k_2\alpha_2=0$，左乘 $A$ 得 $k_2\alpha_1=0$，所以 $k_2=0$`,
          R`++最后一个++：$k_1\alpha_1=0$，$\alpha_1\neq0$，所以 $k_1=0$`,
          R`++下结论++：$k_1=k_2=k_3=0$，$\alpha_1,\alpha_2,\alpha_3$ 线性无关`
        ],
        pitfall: R`!!先乘 $A$ 而不是 $A^2$，留下两项解不开!!；!!最后忘了写「$\alpha_1\neq0$」这个依据!!（$k\alpha=0$ 推 $k=0$ 必须 $\alpha\neq0$）`,
        practice: R`李永乐讲义 第3章 例3.5、例3.6（p72–73）；期末：2025 秋 B 卷第 15 题；$\beta+\alpha_i$ 型（$\beta$ 是 $Ax=b$ 的解、$\alpha_i$ 是基础解系）见 2.3 节，2021 秋、2022.5 补考、2022 秋、2023 春、2025 秋 A 卷都考过`
      },
      {
        id: "t6", name: "用定理判断抽象向量组的表示与相关性",
        signal: R`只给「==某组相关、某组无关==」这类条件，问某个向量能不能由别的表示（选择、判断）`,
        exam: "3/10", examNote: "选择题",
        example: { q: R`设向量组 $\alpha_1,\alpha_2,\alpha_3$ 线性相关，向量组 $\alpha_2,\alpha_3,\alpha_4$ 线性无关，问：(1) $\alpha_1$ 能否由 $\alpha_2,\alpha_3$ 线性表出？(2) $\alpha_4$ 能否由 $\alpha_1,\alpha_2,\alpha_3$ 线性表出？为什么？`, src: "教材 练习题2.1 第2题（p63）；2023 秋 A 卷第 4 题（往年期末原题）；李永乐讲义 第3章 例3.15（1992 数一）" },
        idea: {
          key: R`==找一个「无关组 + 添一个变相关」的结构，用定理2.2 得唯一表示==；问「不能表示」时用反证法，推出某个无关组相关。`,
          how: [
            R`++整体无关 $\Rightarrow$ 部分无关：先从已知无关组里取出要用的部分组++`,
            R`++无关组添一个向量后相关：由定理2.2，添的那个能由无关组表示++`,
            R`++判断「不能表示」：假设能表示，用传递性代入，推出已知无关的组相关，矛盾++`
          ],
          refs: [
            { src: "李永乐讲义 第3章 定理3.6 p78", text: R`如果 $\alpha_1,\cdots,\alpha_s$ 线性无关，$\alpha_1,\cdots,\alpha_s,\beta$ 线性相关，则 $\beta$ 可由 $\alpha_1,\cdots,\alpha_s$ 线性表出，且表示法唯一` },
            { src: "李永乐讲义 第3章 定理3.2 p69", text: "任何部分组相关 ⇒ 整体组相关；整体组无关 ⇒ 任何部分组无关，反之都不成立" }
          ]
        },
        think: R`$\alpha_2,\alpha_3,\alpha_4$ 无关，所以部分组 $\alpha_2,\alpha_3$ 无关；再加上 $\alpha_1$ 就相关，正好是定理2.2 的结构`,
        first: R`由 $\alpha_2,\alpha_3,\alpha_4$ 无关得 $\alpha_2,\alpha_3$ 无关（性质2.3）`,
        steps: [
          R`++(1) 能++：$\alpha_2,\alpha_3$ 无关，$\alpha_1,\alpha_2,\alpha_3$ 相关，由定理2.2，==$\alpha_1$ 能由 $\alpha_2,\alpha_3$ 线性表示==（且唯一），设 $\alpha_1=l_2\alpha_2+l_3\alpha_3$`,
          R`++(2) 假设能++：若 $\alpha_4=k_1\alpha_1+k_2\alpha_2+k_3\alpha_3$，把 $\alpha_1=l_2\alpha_2+l_3\alpha_3$ 代入，得 $\alpha_4=(k_1l_2+k_2)\alpha_2+(k_1l_3+k_3)\alpha_3$`,
          R`++(2) 推矛盾++：$\alpha_4$ 能由 $\alpha_2,\alpha_3$ 表示，由定理2.1，$\alpha_2,\alpha_3,\alpha_4$ 线性相关，与已知矛盾，所以 ==$\alpha_4$ 不能由 $\alpha_1,\alpha_2,\alpha_3$ 线性表示==`
        ],
        pitfall: R`!!由「$\alpha_1,\alpha_2,\alpha_3$ 相关」直接说「每个都能由其余两个表示」!!；!!(2) 只说「因为 $\alpha_4$ 和它们无关」而不证!!`,
        practice: R`教材 练习题2.1 第2题（p63）；严选题 第3章 自测练习 第13、16、23题（p31–34）；李永乐讲义 第3章 例3.14–3.16（p81–82）；期末：2022 秋 A 卷（部分与整体的相关性，选择）、2025 秋 B 卷（$\alpha_i$ 相关 $\Rightarrow A\alpha_i$ 相关，选择）`
      },
      {
        id: "t7", name: "用「无关 + 添一个相关 ⇒ 唯一表示」证明命题",
        signal: R`证明题里同时出现「某组==线性无关==」「添一个（或换一个）后==线性相关==」，要证另一组无关或表示唯一`,
        example: { q: R`设有 $k+1$ 个 $n$ 维向量 $\alpha_0,\alpha_1,\cdots,\alpha_k$，其中向量组 $\alpha_1,\alpha_2,\cdots,\alpha_k$ 线性无关，而向量组 $\alpha_1+\lambda\alpha_0,\alpha_2,\cdots,\alpha_k$ 线性相关，其中 $\lambda$ 为常数。求证：向量组 $\alpha_0,\alpha_2,\alpha_3,\cdots,\alpha_k$ 线性无关。`, src: "教材 例2.3（p59）" },
        idea: {
          key: R`==用定理2.2 把「相关」变成一个具体的表示式==，再用反证法：假设结论的组相关，也写成表示式，两式一合并就让已知无关组相关。`,
          how: [
            R`++从已知无关组取出部分组，它仍无关++`,
            R`++无关部分组 + 一个向量变相关：写出那个向量的表示式++`,
            R`++假设要证的组相关，同样写出表示式++`,
            R`++两个式子消元，推出某个已知无关组相关，矛盾++`
          ],
          refs: [
            { src: "教材 定理2.2 p58", text: R`若向量组 $\alpha_1,\cdots,\alpha_m$ 线性无关，但 $\alpha_1,\cdots,\alpha_m,\beta$ 线性相关，则 $\beta$ 是 $\alpha_1,\cdots,\alpha_m$ 的线性组合，且其线性表示唯一` },
            { src: "李永乐讲义 第3章 例3.16 p82", text: R`设向量 $\beta$ 可以由向量组 $\alpha_1,\cdots,\alpha_m$ 线性表出，但 $\beta$ 不能由向量组 $\alpha_1,\cdots,\alpha_{m-1}$ 线性表出。判断……` }
          ]
        },
        think: R`$\alpha_2,\cdots,\alpha_k$ 无关（部分组），加上 $\alpha_1+\lambda\alpha_0$ 就相关，于是 $\alpha_1+\lambda\alpha_0$ 能由 $\alpha_2,\cdots,\alpha_k$ 表示；若 $\alpha_0$ 也能由它们表示，$\alpha_1$ 就能由它们表示`,
        first: R`$\alpha_2,\cdots,\alpha_k$ 是无关组 $\alpha_1,\cdots,\alpha_k$ 的部分组，线性无关；由定理2.2，$\alpha_1+\lambda\alpha_0=a_2\alpha_2+\cdots+a_k\alpha_k$ ①`,
        steps: [
          R`++反设++：若 $\alpha_0,\alpha_2,\cdots,\alpha_k$ 线性相关，由于 $\alpha_2,\cdots,\alpha_k$ 无关，由定理2.2，$\alpha_0=b_2\alpha_2+\cdots+b_k\alpha_k$ ②`,
          R`++消去 $\alpha_0$++：① 减去 $\lambda$ 倍 ②，得 $\alpha_1=(a_2-\lambda b_2)\alpha_2+\cdots+(a_k-\lambda b_k)\alpha_k$`,
          R`++矛盾++：$\alpha_1$ 是 $\alpha_2,\cdots,\alpha_k$ 的组合，由定理2.1，$\alpha_1,\alpha_2,\cdots,\alpha_k$ 线性相关，与题设矛盾`,
          R`++结论++：$\alpha_0,\alpha_2,\cdots,\alpha_k$ 线性无关（p59）`
        ],
        pitfall: R`!!直接用「$\alpha_1+\lambda\alpha_0,\alpha_2,\cdots$ 相关」说成「$\alpha_0$ 能由其余表示」!!（定理2.2 要求先有一个无关组）；!!反设时写成「$\alpha_0,\cdots,\alpha_k$ 全部相关」!!（少了 $\alpha_1$ 才是要证的组）`,
        practice: R`教材 例2.3（p59）、练习题2.1 第7题（p64）；李永乐讲义 第3章 例3.16（p82）；严选题 第3章 自测练习 第16、23题（p32–34）`
      },
      {
        id: "t8", name: "求极大无关组和秩，并用它表示其余向量",
        signal: R`给出一组具体向量，要求「==秩、一个极大无关组，其余向量用它线性表示==」`,
        exam: "8/10", examNote: "12 分大题",
        example: { q: R`求向量组 $\alpha_1=(3,3,2,1)^{\mathrm T}$，$\alpha_2=(2,3,1,2)^{\mathrm T}$，$\alpha_3=(0,3,-1,4)^{\mathrm T}$，$\alpha_4=(3,5,4,1)^{\mathrm T}$，$\alpha_5=(2,-1,-3,2)^{\mathrm T}$ 的极大无关组和秩，并将其余向量用极大无关组线性表示出来。`, src: "教材 例2.5（p62–63）" },
        idea: {
          key: R`==按列拼成矩阵，只做初等行变换化成行最简形==：主元列对应的原向量是极大无关组，非主元列里的数就是表示系数。`,
          how: [
            R`++向量==按列==拼成矩阵 $A=(\alpha_1,\cdots,\alpha_m)$++`,
            R`++只用初等行变换化成行阶梯形，非零行数就是秩++`,
            R`++继续化成行最简形（主元为 1，主元列其余为 0）++`,
            R`++主元列对应的 $\alpha$ 是极大无关组；第 $j$ 个非主元列的元素，从上往下就是 $\alpha_j$ 用主元列表示的系数++`
          ],
          refs: [
            { src: "教材 p63", text: "原向量组中向量之间的线性关系与经过初等行变换后所得到的行最简形的列向量组中向量之间的线性关系一一对应，而行最简形的列向量组中向量之间的线性关系可以通过观察得到" },
            { src: "李永乐讲义 第3章 例3.17 p83", text: R`求向量组的秩和一个极大线性无关组，并把其余向量用该极大线性无关组线性表出` }
          ]
        },
        think: R`5 个 4 维向量，必相关，秩至多 4。第 4 行 $(1,2,4,1,2)$ 首元是 1，先换到第一行好消元`,
        first: R`$A=\begin{pmatrix}3&2&0&3&2\\3&3&3&5&-1\\2&1&-1&4&-3\\1&2&4&1&2\end{pmatrix}$，$r_1\leftrightarrow r_4$`,
        steps: [
          R`++消第 1 列++：用新第 1 行 $(1,2,4,1,2)$ 消去下面三行第 1 列，得 $\begin{pmatrix}1&2&4&1&2\\0&-3&-9&2&-7\\0&-3&-9&2&-7\\0&-4&-12&0&-4\end{pmatrix}$`,
          R`++继续化简++：第 2、3 行相同，消去一行；第 4 行除以 $-4$ 得 $(0,1,3,0,1)$，再消元`,
          R`++行最简形++：$B=\begin{pmatrix}1&0&-2&0&2\\0&1&3&0&1\\0&0&0&1&-2\\0&0&0&0&0\end{pmatrix}$，主元在第 1、2、4 列`,
          R`++读结果++：==秩为 3，$\alpha_1,\alpha_2,\alpha_4$ 是一个极大无关组==；第 3 列 $(-2,3,0)$ 给出 $\alpha_3=-2\alpha_1+3\alpha_2$，第 5 列 $(2,1,-2)$ 给出 $\alpha_5=2\alpha_1+\alpha_2-2\alpha_4$（已用代码验算）`
        ],
        pitfall: R`!!用了列变换!!（列之间的关系就变了）；!!只化到阶梯形就读系数!!（系数要在行最简形里读）；!!第 5 列的系数对到 $\alpha_1,\alpha_2,\alpha_3$ 上!!（系数对应的是主元列 $\alpha_1,\alpha_2,\alpha_4$）`,
        practice: R`教材 例2.5（p62）、练习题2.1 第9题（p64，第 (4) 小题就是 2021 秋 A 卷第 10 题）；严选题 第3章 例13（p27，和 2024 春 A 卷第 12 题只差 $\alpha_5$）、自测练习 第28题（p35）；李永乐讲义 第3章 例3.17（p83）`
      },
      {
        id: "t9", name: "已知向量组的秩，求参数",
        signal: R`「已知向量组的==秩为 2==（或某个数），求 $t$」`,
        example: { q: R`已知向量组 $\alpha_1=(1,2,-1,1)^{\mathrm T}$，$\alpha_2=(2,0,t,0)^{\mathrm T}$，$\alpha_3=(0,-4,5,-2)^{\mathrm T}$ 的秩为 2，求 $t$。`, src: "教材 练习题2.1 第8题（p64）；严选题 第3章 自测练习 第29题（p35）同题" },
        idea: {
          key: R`==拼成矩阵化阶梯形，含参数的那一行必须全为 0==，使非零行数正好等于给定的秩。`,
          how: [
            R`++拼成矩阵（按行、按列都行，求秩不分）++`,
            R`++把不含参数的行放前面，消元++`,
            R`++令多出来的非零行全为 0，解出参数++`
          ],
          refs: [
            { src: "教材 定理2.4 p63", text: "矩阵的秩等于其列秩也等于其行秩" },
            { src: "李永乐讲义 第3章 p72", text: R`要注意公式：$r(A)=A$ 的列秩 $=A$ 的行秩` }
          ]
        },
        think: R`3 个向量秩为 2，说明化完阶梯形只剩 2 个非零行；按行拼更顺手（行变换就是在向量之间做组合）`,
        first: R`按行拼：$\begin{pmatrix}1&2&-1&1\\2&0&t&0\\0&-4&5&-2\end{pmatrix}$，$r_2-2r_1$`,
        steps: [
          R`++消元++：$r_2-2r_1$ 得 $(0,-4,t+2,-2)$；再 $r_3-r_2$ 得 $(0,0,3-t,0)$`,
          R`++令第 3 行为 0++：秩为 2 要求 $3-t=0$，所以 ==$t=3$==（已用代码验算）`
        ],
        pitfall: R`!!只令某一个元素为 0，没检查同一行其他元素!!；!!把「秩为 2」理解成「任意两个向量无关」就停了!!`,
        practice: R`教材 练习题2.1 第8题（p64）；严选题 第3章 自测练习 第29题（p35）；1.5 节题型「含参数求秩」`
      },
      {
        id: "t10", name: "含参数：讨论相关性，再求极大无关组",
        signal: R`向量带参数，问「==何值时线性相关，相关时求一个极大无关组并表示其余向量==」`,
        example: { q: R`设四维向量组 $\alpha_1=(1+a,1,1,1)^{\mathrm T}$，$\alpha_2=(2,2+a,2,2)^{\mathrm T}$，$\alpha_3=(3,3,3+a,3)^{\mathrm T}$，$\alpha_4=(4,4,4,4+a)^{\mathrm T}$，问 $a$ 为何值时 $\alpha_1,\alpha_2,\alpha_3,\alpha_4$ 线性相关？当线性相关时，求其一个极大线性无关组，并将其余向量用该极大线性无关组线性表出。`, src: "严选题 第3章 自测练习 第31题（p36，往年期末原题：2025 秋 B 卷第 13 题）" },
        idea: {
          key: R`==先用行列式找出使相关的参数，再把每个参数值分别代回，按题型 8 求极大无关组==。`,
          how: [
            R`++方阵：算行列式并因式分解，找出使 $|A|=0$ 的参数值++`,
            R`++每个参数值单独代入，化行最简形++`,
            R`++读主元列和表示系数，分情况写结论++`
          ],
          refs: [
            { src: "教材 推论2.1 p60", text: R`设 $A$ 为 $n$ 阶矩阵，则 $A$ 的 $n$ 个列向量（或行向量）线性相关当且仅当行列式 $|A|=0$` },
            { src: "教材 p63", text: "原向量组中向量之间的线性关系与经过初等行变换后所得到的行最简形的列向量组中向量之间的线性关系一一对应" }
          ]
        },
        think: R`$\alpha_j$ 是 $j(1,1,1,1)^{\mathrm T}$ 再在第 $j$ 个分量加 $a$；把各行都加到第 1 行，提出公因子`,
        first: R`$|\alpha_1,\alpha_2,\alpha_3,\alpha_4|$：各行加到第 1 行，第 1 行变成 $(10+a)(1,1,1,1)$`,
        steps: [
          R`++算行列式++：提出 $10+a$ 后各行减去第 1 行，得 $|A|=(a+10)a^3$，所以 ==$a=0$ 或 $a=-10$ 时线性相关==`,
          R`++$a=0$++：$\alpha_j=j\alpha_1$，秩为 1，==$\alpha_1$ 是极大无关组==，$\alpha_2=2\alpha_1,\alpha_3=3\alpha_1,\alpha_4=4\alpha_1$`,
          R`++$a=-10$++：$(\alpha_1,\alpha_2,\alpha_3,\alpha_4)$ 化成行最简形 $\begin{pmatrix}1&0&0&-1\\0&1&0&-1\\0&0&1&-1\\0&0&0&0\end{pmatrix}$，秩为 3，==$\alpha_1,\alpha_2,\alpha_3$ 是极大无关组==，$\alpha_4=-\alpha_1-\alpha_2-\alpha_3$（已用代码验算）`
        ],
        pitfall: R`!!只讨论了一个参数值!!；!!$a=-10$ 时没化到行最简形就读系数!!`,
        practice: R`严选题 第3章 自测练习 第31题（p36）；李永乐讲义 第3章 例3.17（p83）；期末：2025 秋 B 卷第 13 题`
      },
      {
        id: "t11", name: "研 · 两个向量组的相互表示与等价，求参数",
        signal: R`两组向量带参数，条件是「==(I) 可由 (II) 表示，(II) 不能由 (I) 表示==」或「(I) 与 (II) 等价」`,
        example: { q: R`已知向量组（I）$\alpha_1=(1,1,a)^{\mathrm T},\alpha_2=(1,a,1)^{\mathrm T}$ 和（II）$\beta_1=(a,1,1)^{\mathrm T},\beta_2=(4,1,-5)^{\mathrm T}$ 等价，则 $a=$ ____。`, src: "李永乐讲义 第3章 例3.19（p85）" },
        idea: {
          key: R`==等价 $\Leftrightarrow r(\mathrm I)=r(\mathrm{II})=r(\mathrm I,\mathrm{II})$==；(I) 可由 (II) 表示 $\Leftrightarrow r(\mathrm{II})=r(\mathrm{II},\mathrm I)$。把两组拼在一起化阶梯形。`,
          how: [
            R`++先看容易确定秩的那一组++`,
            R`++把两组拼成 $(\mathrm I,\mathrm{II})$ 化阶梯形++`,
            R`++按「等价」或「能表示」的秩条件列方程，解参数并检验++`
          ],
          refs: [
            { src: "李永乐讲义 第3章 例3.19 p85", text: R`又因（I）与（II）等价，有 $r(\mathrm I)=r(\mathrm{II})=r(\mathrm I,\mathrm{II})=2$` },
            { src: "李永乐讲义 第3章 定理3.8 p83", text: R`设 $\alpha_1,\cdots,\alpha_s$ 可由 $\beta_1,\cdots,\beta_t$ 线性表出，则 $r(\alpha_1,\cdots,\alpha_s)\leqslant r(\beta_1,\cdots,\beta_t)$` }
          ]
        },
        think: R`$\beta_1,\beta_2$ 明显不成比例，$r(\mathrm{II})=2$；等价要求合起来的秩也是 2，同时 $r(\mathrm I)=2$`,
        first: R`$(\alpha_1,\alpha_2,\beta_1,\beta_2)=\begin{pmatrix}1&1&a&4\\1&a&1&1\\a&1&1&-5\end{pmatrix}\to\begin{pmatrix}1&1&a&4\\0&a-1&1-a&-3\\0&0&a^2+a-2&4a+8\end{pmatrix}$`,
        steps: [
          R`++列条件++：合起来秩为 2，第 3 行必须全为 0：$a^2+a-2=0$ 且 $4a+8=0$，得 $a=-2$`,
          R`++检验++：$a=-2$ 时 $a-1=-3\neq0$，$r(\mathrm I)=2$，三个秩都等于 2，(I)(II) 等价；而 $a=1$ 时 $r(\mathrm I)=1$，不等价（已用代码验算）`,
          R`++答案++：$a=-2$`
        ],
        pitfall: R`!!只要求 $r(\mathrm I)=r(\mathrm{II})$!!（秩相等不一定等价，还要 $r(\mathrm I,\mathrm{II})$ 相等）`,
        practice: R`李永乐讲义 第3章 例3.13（2005 数二，p79）、例3.19（p85）；严选题 第3章 自测练习 第30题（p36）`
      }
    ],

    pitfalls: [
      { id: "e1", wrong: R`向量组线性相关，所以其中每个向量都能由其余向量线性表示`, why: R`定理2.1 只保证「==至少有一个==」能由其余表示`, right: R`相关 $\Leftrightarrow$ 存在一个向量能由其余表示；要说某个特定向量能表示，得另外论证（例如用定理2.2）`, test: R`$\alpha_1=(1,0)^{\mathrm T},\alpha_2=(2,0)^{\mathrm T},\alpha_3=(0,1)^{\mathrm T}$ 相关吗？$\alpha_3$ 能由 $\alpha_1,\alpha_2$ 表示吗？`, ans: R`相关（$2\alpha_1-\alpha_2=0$）；$\alpha_3$ 不能表示，$\alpha_1,\alpha_2$ 的组合第二个分量总是 0`, link: "知识点 相关 ⇔ 有一个是其余的组合" },
      { id: "e2", wrong: R`$\alpha_1,\alpha_2,\alpha_3$ 两两不成比例（任意两个都无关），所以三个一起也无关`, why: R`部分无关推不出整体无关；三个向量可能共面`, right: R`三个一起要单独判：拼矩阵求秩或算行列式`, test: R`$(1,0)^{\mathrm T},(0,1)^{\mathrm T},(1,1)^{\mathrm T}$ 两两无关，三个一起呢？`, ans: R`相关：3 个二维向量必相关，且第三个等于前两个之和`, link: "知识点 部分与整体" },
      { id: "e3", wrong: R`因为 $0\alpha_1+0\alpha_2+0\alpha_3=0$，所以 $\alpha_1,\alpha_2,\alpha_3$ 线性相关`, why: R`系数全取 0 时任何向量组的组合都等于 0；相关要求==不全为零==的系数`, right: R`无关的定义是：组合为 0 ==只有==全零系数这一种可能`, test: R`$e_1,e_2$ 满足 $0e_1+0e_2=0$，它们相关吗？`, ans: R`无关：$k_1e_1+k_2e_2=(k_1,k_2)^{\mathrm T}=0$ 只能 $k_1=k_2=0$`, link: "知识点 线性相关与线性无关" },
      { id: "e4", wrong: R`$\alpha_1,\cdots,\alpha_4$ 无关，$\alpha_1+\alpha_2,\alpha_2+\alpha_3,\alpha_3+\alpha_4,\alpha_4\pm\alpha_1$ 这类「首尾相连」的组都相关`, why: R`要看系数矩阵的行列式；符号一变结果就变`, right: R`写出系数矩阵 $C$ 算 $|C|$`, test: R`$\alpha_1+\alpha_2,\alpha_2+\alpha_3,\alpha_3+\alpha_4,\alpha_4-\alpha_1$ 相关吗？`, ans: R`无关：系数行列式 $=2\neq0$（已用代码验算）`, link: "题型 4" },
      { id: "e5", wrong: R`$|A|=0$，所以 $\beta$ 不能由 $A$ 的列向量线性表示`, why: R`$|A|=0$ 只说明不能唯一表示；能不能表示要比较 $r(A)$ 和 $r(A,\beta)$`, right: R`$r(A)=r(A,\beta)$ 能表示（$<n$ 时不唯一），$r(A)<r(A,\beta)$ 不能表示`, test: R`$\alpha_1=\alpha_2=(1,1)^{\mathrm T}$，$\beta=(2,2)^{\mathrm T}$，$|\alpha_1,\alpha_2|=0$，$\beta$ 能表示吗？`, ans: R`能：$\beta=2\alpha_1$，也 $=\alpha_1+\alpha_2$，不唯一`, link: "题型 3" },
      { id: "e6", wrong: R`求极大无关组时行变换、列变换一起用，化简后照样读表示系数`, why: R`只有初等行变换保持列向量之间的线性关系（$Ax=0$ 与 $Bx=0$ 同解）；列变换把向量本身换了`, right: R`读表示系数只能用初等行变换；单纯求秩才可以行列混用`, test: R`$(\alpha_1,\alpha_2)=\begin{pmatrix}1&2\\2&4\end{pmatrix}$，做 $c_2-2c_1$ 后第 2 列变成 0，能说 $\alpha_2=0$ 吗？`, ans: R`不能：$\alpha_2=(2,4)^{\mathrm T}\neq0$，真实关系是 $\alpha_2=2\alpha_1$`, link: "题型 8" },
      { id: "e7", wrong: R`极大无关组是唯一的；或者两个人求出的极大无关组不同，一定有人错了`, why: R`极大无关组一般不唯一，唯一的是==个数==（秩）`, right: R`只要选出的组无关、且其余向量都能由它表示，就是极大无关组`, test: R`$(1,0)^{\mathrm T},(0,1)^{\mathrm T},(1,1)^{\mathrm T}$ 有几个极大无关组？`, ans: R`3 个：任取两个都是`, link: "知识点 极大无关组" }
    ]
  });
})();
