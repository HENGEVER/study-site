/*
类型: 题型
标题: 线性代数 第3章 第3节 相似矩阵 —— 知识点和题型梳理
科目: 线性代数
写入者: 线性代数科目项目
创建日期: 2026-12-15
状态: 完成

页码一律是印刷页。教材 = 学校教材《线性代数》（第2版）第3章 3.3 节 p91–93（2026-12-15 恆拍照，照片为准）；
李永乐讲义 = 李永乐《线性代数辅导讲义》（提高版）第5章「相似、相似对角化」p142–145，页码 = 转换稿页尾标记减 1；
严选题 = 李永乐《线性代数基础篇严选题》第5章，页码按转换稿页尾标记。
期末高频：相似的性质判断（选择）2/10（2022秋A 第5题、2025秋B 第9题）；
「能否对角化、求 P 和 Λ」的大题在 3.4 节统计（7/10）。
所有数字答案已用代码（sympy）验算。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "3.3",
    chapter: 3,
    title: "相似矩阵",
    pages: "教材 p91–93",
    sources: ["教材 3.3 p91–93（定义3.3–3.4、例3.10–3.12、性质3.1–3.4、定理3.4、练习题3.3）", "李永乐讲义 第5章 相似、相似对角化 p142–145（运算性质、2016 真题、例5.11–5.14）", "严选题 第5章 自测题7（p56）", "江南期末真题 2020 后 10 份：相似性质判断 2/10"],
    updated: "2026-12-15",

    framework: {
      main: R`==存在可逆矩阵 $P$ 使 $P^{-1}AP=B$，就说 $A$ 与 $B$ 相似==——它们是同一个线性变换在两组基下的矩阵。相似的矩阵行列式、秩、迹（以及下一节的特征值）都相同，但==这些相同只是必要条件==，反过来不成立。最好的情形是 $A$ 相似于对角矩阵（可对角化），定理3.4 说这等价于有 $n$ 个线性无关的向量 $p_i$ 满足 $Ap_i=\lambda_ip_i$。`,
      nodes: [
        { id: "DEF", go: "p1", col: 0, row: 0, kind: "build", label: "相似", sub: R`$P^{-1}AP=B$` },
        { id: "BLK", go: "p2", col: 1, row: 0, kind: "func", label: "分块对角", sub: "各块分别相似" },
        { id: "EQV", go: "p3", col: 2, row: 0, kind: "prop", label: "等价关系", sub: "反身、对称、传递" },
        { id: "INV", go: "p4", col: 0, row: 1, kind: "prop", label: "不变量", sub: R`$|A|$、$r$、$\mathrm{tr}$` },
        { id: "OPS", go: "p4", col: 1, row: 1, kind: "prop", label: "运算性质", sub: R`$f(A)\sim f(B)$` },
        { id: "NEC", go: "p5", col: 2, row: 1, kind: "prop", label: "只是必要条件", sub: R`$E$ 与 $\begin{pmatrix}1&1\\0&1\end{pmatrix}$` },
        { id: "DIA", go: "p6", col: 0, row: 2, kind: "build", label: "可对角化", sub: R`$P^{-1}AP=\Lambda$` },
        { id: "CND", go: "p7", col: 1, row: 2, kind: "map", label: "定理3.4", sub: R`$n$ 个无关的 $p_i$` }
      ],
      edges: [
        { from: "DEF", to: "BLK", label: "例3.11" },
        { from: "DEF", to: "EQV", label: "性质3.1" },
        { from: "DEF", to: "INV", label: "性质3.2–3.4" },
        { from: "INV", to: "OPS", label: "推广" },
        { from: "INV", to: "NEC", label: "反之不成立" },
        { from: "DEF", to: "DIA", label: "B 取对角矩阵" },
        { from: "DIA", to: "CND", label: "充要条件" }
      ],
      keys: [
        { q: R`$A$ 与 $B$ 相似的定义是什么？`, a: R`存在==可逆==矩阵 $P$ 使 $P^{-1}AP=B$（定义3.3 p91）；相似是等价关系（性质3.1 p92），相似一定等价，等价不一定相似。` },
        { q: R`相似矩阵有哪些相同的量？`, a: R`==$|A|=|B|$，$r(A)=r(B)$，$\mathrm{tr}A=\mathrm{tr}B$==（性质3.2–3.4 p92），还有特征多项式和特征值（3.4 节）；而且 $A+kE\sim B+kE$，$f(A)\sim f(B)$，$A^{\mathrm T}\sim B^{\mathrm T}$，可逆时 $A^{-1}\sim B^{-1}$（李永乐讲义 p142）。` },
        { q: R`行列式、秩、迹都相同，两个矩阵一定相似吗？`, a: R`==不一定==：$E$ 与 $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ 这三个量都相同，但 $P^{-1}EP=E$，$E$ 只和自己相似（例3.12 p92–93）。` },
        { q: R`$n$ 阶矩阵 $A$ 可对角化的充要条件是什么？`, a: R`==有 $n$ 个线性无关的向量 $p_1,\cdots,p_n$ 满足 $Ap_i=\lambda_ip_i$==；这时 $P=(p_1,\cdots,p_n)$，$P^{-1}AP=\mathrm{diag}(\lambda_1,\cdots,\lambda_n)$，$P$ 的列和 $\Lambda$ 的对角元顺序对应（定理3.4 p93）。` }
      ]
    },

    points: [
      {
        group: "一、相似的定义",
        items: [
          {
            id: "p1", kind: "定义", name: "相似矩阵（定义3.3）", page: "教材 p91",
            body: R`$A$、$B$ 都是 $n$ 阶矩阵，若存在==可逆矩阵 $P$== 使 ==$P^{-1}AP=B$==，则称 $A$ 与 $B$ 相似，记作 $A\sim B$；$P$ 叫相似变换矩阵。由定理3.3，相似矩阵就是同一个线性变换在两组基下的矩阵。`,
            notes: [
              R`例3.10：$\begin{pmatrix}k&a\\0&l\end{pmatrix}\sim\begin{pmatrix}l&0\\a&k\end{pmatrix}$，取 $P=\begin{pmatrix}0&1\\1&0\end{pmatrix}$（$P^{-1}=P$），即交换两行再交换两列`,
              R`证相似要==具体找出 $P$== 并说明可逆；只验证 $AP=PB$ 时别忘了 $P$ 可逆`
            ],
            quiz: R`$P=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ 时，$P^{-1}AP$ 相当于对 $A$ 做了什么初等变换？`
          },
          {
            id: "p2", kind: "结论", name: "分块对角矩阵的相似（例3.11）", page: "教材 p91–92",
            body: R`若 $A_1\sim B_1$（用 $P_1$），$A_2\sim B_2$（用 $P_2$），则 ==$\begin{pmatrix}A_1&O\\O&A_2\end{pmatrix}\sim\begin{pmatrix}B_1&O\\O&B_2\end{pmatrix}$==，相似变换矩阵取 $\begin{pmatrix}P_1&O\\O&P_2\end{pmatrix}$。`,
            notes: [
              R`分块对角矩阵的逆就是各块分别求逆，所以各块可以分开处理`
            ],
            quiz: R`$\mathrm{diag}(A_1,A_2)$ 与 $\mathrm{diag}(B_1,B_2)$ 相似时，相似变换矩阵怎么取？`
          },
          {
            id: "p3", kind: "性质", name: "相似是等价关系（性质3.1）", page: "教材 p92",
            body: R`==反身==：$A\sim A$；==对称==：$A\sim B\Rightarrow B\sim A$；==传递==：$A\sim B,\ B\sim C\Rightarrow A\sim C$。相似的矩阵一定等价（$P^{-1}AP=B$ 是左右乘可逆矩阵），反之不然。`,
            notes: [
              R`传递性的常用形式：$A\sim\Lambda$，$B\sim\Lambda$ ⇒ $A\sim B$，且 $P_1^{-1}AP_1=\Lambda=P_2^{-1}BP_2$ 时 $P=P_1P_2^{-1}$ 满足 $P^{-1}AP=B$（李永乐讲义 p142）`,
              R`等价但不相似：$\begin{pmatrix}1&0\\0&0\end{pmatrix}$ 与 $\begin{pmatrix}0&1\\0&0\end{pmatrix}$ 秩都是 1（等价），迹分别是 1 和 0（不相似）`
            ],
            quiz: R`$A\sim\Lambda$，$B\sim\Lambda$，$A$ 与 $B$ 相似吗？相似变换矩阵怎么取？`
          }
        ]
      },
      {
        group: "二、相似的必要条件",
        items: [
          {
            id: "p4", kind: "性质", name: "相似矩阵的不变量（性质3.2–3.4）", page: "教材 p92；李永乐讲义 p142",
            body: R`$A\sim B$ ⇒ ==$|A|=|B|$，$r(A)=r(B)$，$\mathrm{tr}A=\mathrm{tr}B$==（迹是主对角元之和）。更进一步：==$A+kE\sim B+kE$，$f(A)\sim f(B)$==（$f$ 为多项式），$A^{\mathrm T}\sim B^{\mathrm T}$，$A,B$ 可逆时 $A^{-1}\sim B^{-1}$、$A^*\sim B^*$。`,
            notes: [
              R`$f(A)\sim f(B)$ 的理由：$P^{-1}A^kP=(P^{-1}AP)^k=B^k$，再逐项相加`,
              R`所以 $r(A-kE)=r(B-kE)$、$|A+kE|=|B+kE|$ 都成立，常用来求参数或判断不相似`
            ],
            quiz: R`$A\sim B$，$B=\begin{pmatrix}1&2\\0&3\end{pmatrix}$，$|A+E|$ 和 $r(A-E)$ 各是多少？`
          },
          {
            id: "p5", kind: "结论", name: "不变量相同不一定相似（例3.12）", page: "教材 p92–93",
            body: R`$E=\begin{pmatrix}1&0\\0&1\end{pmatrix}$ 与 $B=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ 的行列式、秩、迹都相同，但==对任意可逆 $P$，$P^{-1}EP=E\ne B$==，所以不相似。行列式、秩、迹相同只是相似的==必要条件==。`,
            notes: [
              R`判断「不相似」：找一个不同的不变量即可（如 $r(A-kE)$）；判断「相似」：通常证明两者相似于同一个对角矩阵（李永乐讲义 例5.14 p144）`
            ],
            quiz: R`$3E$ 与 $\begin{pmatrix}3&1\\0&3\end{pmatrix}$ 相似吗？用哪个不变量最快说明？`
          }
        ]
      },
      {
        group: "三、可对角化",
        items: [
          {
            id: "p6", kind: "定义", name: "可对角化（定义3.4）", page: "教材 p93",
            body: R`若 $n$ 阶矩阵 $A$ 与对角矩阵 $\Lambda$ 相似，即存在可逆 $P$ 使 ==$P^{-1}AP=\Lambda$==，则称 $A$ 可（相似）对角化。`,
            notes: [
              R`可对角化后 $A=P\Lambda P^{-1}$，$A^k=P\Lambda^kP^{-1}$，算高次幂就容易了（3.6 节）`
            ],
            quiz: R`$P^{-1}AP=\Lambda$ 时 $A^{10}$ 怎么表示？`
          },
          {
            id: "p7", kind: "定理", name: "可对角化的充要条件（定理3.4）", page: "教材 p93",
            body: R`$n$ 阶矩阵 $A$ 可对角化 ⇔ 存在 ==$n$ 个线性无关的向量 $p_1,\cdots,p_n$ 使 $Ap_i=\lambda_ip_i$==。此时取 $P=(p_1,\cdots,p_n)$，$P^{-1}AP=\mathrm{diag}(\lambda_1,\cdots,\lambda_n)$。`,
            notes: [
              R`推导：$P^{-1}AP=\Lambda\Leftrightarrow AP=P\Lambda\Leftrightarrow(Ap_1,\cdots,Ap_n)=(\lambda_1p_1,\cdots,\lambda_np_n)$；$P$ 可逆 ⇔ 列线性无关`,
              R`==$P$ 的第 $i$ 列对应 $\Lambda$ 的第 $i$ 个对角元==：$P$ 的列换顺序，$\Lambda$ 的对角元跟着换（严选题 自测题7 p56）`
            ],
            quiz: R`$A\alpha_1=\alpha_1,A\alpha_2=2\alpha_2,A\alpha_3=3\alpha_3$（$\alpha_i$ 无关），$P=(\alpha_3,\alpha_1,\alpha_2)$，$P^{-1}AP$ 是什么？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", name: "用定义证明两个矩阵相似（找 P）", level: "期末",
        signal: R`两个矩阵元素差不多，只是位置换了，要求「证明相似」或「求可逆矩阵 $P$ 使 $P^{-1}AP=B$」`,
        example: { q: R`证明 $\begin{pmatrix}k&a\\0&l\end{pmatrix}$ 与 $\begin{pmatrix}l&0\\a&k\end{pmatrix}$ 相似。`, src: "教材 例3.10（p91）" },
        idea: {
          key: R`==观察 $B$ 是 $A$ 怎样换行换列得到的==，用对应的初等矩阵 $P$（$P^{-1}$ 对行、$P$ 对列做同一种对换），验证 $P^{-1}AP=B$。`,
          how: [
            R`++比较 A、B，看出交换了哪两行哪两列++`,
            R`++取对应的初等矩阵 P，写出 P⁻¹++`,
            R`++算 P⁻¹AP，等于 B 即得证++`
          ],
          refs: [
            { src: "教材 定义3.3（p91）", text: R`设 $A$、$B$ 都是 $n$ 阶矩阵，若有可逆矩阵 $P$，使 $P^{-1}AP=B$，则称 $B$ 是 $A$ 的相似矩阵` }
          ]
        },
        think: R`$B$ 的主对角元 $k,l$ 换了位置，$a$ 从右上跑到左下：交换两行、再交换两列`,
        first: R`取 $P=\begin{pmatrix}0&1\\1&0\end{pmatrix}$，$P^{-1}=P$`,
        steps: [
          R`++左乘 P⁻¹（交换两行）++：$P^{-1}\begin{pmatrix}k&a\\0&l\end{pmatrix}=\begin{pmatrix}0&l\\k&a\end{pmatrix}$`,
          R`++右乘 P（交换两列）++：$\begin{pmatrix}0&l\\k&a\end{pmatrix}P=\begin{pmatrix}l&0\\a&k\end{pmatrix}$`,
          R`++下结论++：存在可逆矩阵 $P$ 使 $P^{-1}AP=B$，所以 $A\sim B$（已用代码验算）`
        ],
        pitfall: R`!!只交换行不交换列!!：$P^{-1}A$ 只是等价变换，必须左右同时做才是相似`,
        practice: R`教材 例3.11（p91–92）；李永乐讲义 例5.14 及其练习（p144–145，先学完 3.4 再做）`
      },
      {
        id: "t2", name: "相似的必要条件与运算性质（选择判断）", level: "期末", exam: "2/10", examNote: "选择题",
        signal: R`「$A$ 与 $B$ 相似，则下列结论正确/错误的是」或「某条件是相似的什么条件」`,
        example: { q: R`说明 $E$ 与 $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ 的行列式、秩、迹都相同，但它们不相似。`, src: "教材 例3.12（p92–93）" },
        idea: {
          key: R`相似 ⇒ $|A|$、$r$、$\mathrm{tr}$、特征值相同，==反之不成立==；运算性质只对==同一个 $P$ 能同时作用==的式子成立（$A^{\mathrm T}$、$A^{-1}$、$f(A)$），$A+A^{\mathrm T}$ 不行。`,
          how: [
            R`++正确选项：写出 P⁻¹AP = B，两边做同一运算看能否推出++`,
            R`++错误选项：找反例，常用 E 与非对角的上三角矩阵++`,
            R`++判断不相似：比较 r(A − kE)、迹、行列式++`
          ],
          refs: [
            { src: "李永乐讲义 第5章 相似（p142）", text: R`如 $A\sim B$，则 $|A|=|B|$；$r(A)=r(B)$；$\lambda_A=\lambda_B$；$\sum a_{ii}=\sum b_{ii}$。$A+kE\sim B+kE$，$f(A)\sim f(B)$。$A^{\mathrm T}\sim B^{\mathrm T}$，$A^*\sim B^*$，$A^{-1}\sim B^{-1}$（如 $A$ 可逆）` }
          ]
        },
        think: R`$E$ 的特殊之处：对任何可逆 $P$，$P^{-1}EP=E$`,
        first: R`算三个量：$|E|=|B|=1$，$r(E)=r(B)=2$，$\mathrm{tr}E=\mathrm{tr}B=2$`,
        steps: [
          R`++反证++：若 $E\sim B$，则存在可逆 $P$ 使 $B=P^{-1}EP=P^{-1}P=E$`,
          R`++矛盾++：$B\ne E$，所以不相似`,
          R`++也可以++：$r(E-E)=0$，$r(B-E)=1$，$E-E$ 与 $B-E$ 秩不同，所以不相似（李永乐讲义 例5.13 p143）`
        ],
        pitfall: R`!!由 $A\sim B$ 推出 $A+A^{\mathrm T}\sim B+B^{\mathrm T}$!!：$P^{-1}AP=B$ 但 $P^{-1}A^{\mathrm T}P$ 一般不等于 $B^{\mathrm T}$（转置用的是 $P^{\mathrm T}$）`,
        practice: R`期末：2022秋A 第5题（往年期末原题，相似与特征值相同的条件关系）、2025秋B 第9题（往年期末原题，与讲义 2016 真题同型）；李永乐讲义 2016 真题练习（p142）、例5.13（p143）；教材 练习题3.4 第5题（p101）`
      },
      {
        id: "t3", name: "构造 n 个无关向量证明可对角化", level: "期末",
        signal: R`题目给出 $A$ 作用在若干向量上的结果（$AB=O$、行和相等、$A\alpha_i=\lambda_i\alpha_i$），要求「证明 $A$ 可对角化」或写出 $\Lambda$`,
        example: { q: R`3 阶矩阵 $A$ 每行元素之和都是 3，且 $AB=O$，其中 $B=\begin{pmatrix}1&2\\0&1\\-2&0\end{pmatrix}$。证明 $A$ 可对角化，并写出对角矩阵。`, src: "教材 练习题3.3（p93）" },
        idea: {
          key: R`由条件读出 ==$Ap=\lambda p$ 的向量==：行和为 $k$ ⇒ $A(1,\cdots,1)^{\mathrm T}=k(1,\cdots,1)^{\mathrm T}$；$AB=O$ ⇒ $B$ 的每一列 $b$ 满足 $Ab=0\cdot b$。凑够 $n$ 个线性无关的，用定理3.4。`,
          how: [
            R`++把条件翻译成 Ap = λp++`,
            R`++检查这些向量线性无关（行列式不为零）++`,
            R`++用定理3.4，按 P 的列顺序写 Λ++`
          ],
          refs: [
            { src: "教材 定理3.4（p93）", text: R`$n$ 阶矩阵 $A$ 与对角矩阵相似的充分必要条件是：存在 $n$ 个线性无关的向量 $p_i$ 满足 $Ap_i=\lambda_ip_i$` }
          ]
        },
        think: R`行和为 3：$A\xi=3\xi$，$\xi=(1,1,1)^{\mathrm T}$；$AB=O$：$Ab_1=0$，$Ab_2=0$`,
        first: R`$Ab_1=0\cdot b_1$，$Ab_2=0\cdot b_2$，$A\xi=3\xi$`,
        steps: [
          R`++验证无关++：$|b_1,b_2,\xi|=\begin{vmatrix}1&2&1\\0&1&1\\-2&0&1\end{vmatrix}=-1\ne0$，三个向量线性无关（已用代码验算）`,
          R`++用定理3.4++：取 $P=(b_1,b_2,\xi)$，可逆`,
          R`++写结论++：$P^{-1}AP=\mathrm{diag}(0,0,3)$，$A$ 可对角化`
        ],
        pitfall: R`!!不验证线性无关就套定理!!；!!$\Lambda$ 的对角元顺序和 $P$ 的列顺序不对应!!`,
        practice: R`严选题 第5章 自测题7（p56，$P=(\alpha_3,\alpha_1,\alpha_2)$ 时 $\Lambda=\mathrm{diag}(3,1,2)$）；3.4 节「证明可对角化」`
      },
      {
        id: "t4", name: "研 · 用 f(A)∼f(B) 求秩或行列式", level: "拔高", tag: "研",
        signal: R`已知 $A\sim B$，$B$ 具体给出，求 $r(f(A))$、$|f(A)|$ 之类`,
        example: { q: R`已知 $A\sim B$，$B=\begin{pmatrix}2&1&3\\1&1&0\\3&0&1\end{pmatrix}$，求 $r(A^2+A-2E)$。`, src: "李永乐讲义 第5章 例5.11（p143）" },
        idea: {
          key: R`==$f(A)\sim f(B)$，秩和行列式都转到 $B$ 上算==；多项式先因式分解，可逆的因子不影响秩。`,
          how: [
            R`++由 A ∼ B 得 f(A) ∼ f(B)，r(f(A)) = r(f(B))++`,
            R`++把 f 因式分解，判断哪个因子可逆++`,
            R`++去掉可逆因子，算剩下因子的秩++`
          ],
          refs: [
            { src: "李永乐讲义 第5章 例5.11（p143）", text: R`因 $A\sim B$ 有 $A^2+A-2E\sim B^2+B-2E$，又 $B+2E$ 可逆，于是 $r(A^2+A-2E)=r[(B+2E)(B-E)]=r(B-E)=2$` }
          ]
        },
        think: R`$\lambda^2+\lambda-2=(\lambda+2)(\lambda-1)$`,
        first: R`$r(A^2+A-2E)=r(B^2+B-2E)=r[(B+2E)(B-E)]$`,
        steps: [
          R`++判断可逆++：$|B+2E|=\begin{vmatrix}4&1&3\\1&3&0\\3&0&3\end{vmatrix}=6\ne0$`,
          R`++去掉可逆因子++：$r[(B+2E)(B-E)]=r(B-E)$`,
          R`++算秩++：$B-E=\begin{pmatrix}1&1&3\\1&0&0\\3&0&0\end{pmatrix}$，后两行成比例，秩为 $2$（已用代码验算）`
        ],
        pitfall: R`!!直接把 $A$ 当成 $B$ 代入后忘了说明理由!!：要写出 $f(A)\sim f(B)$，相似矩阵秩相同`,
        practice: R`李永乐讲义 例5.11（p143）；教材 练习题3.4 第5题（$A\sim B$ ⇒ $A^2\sim B^2$）`
      }
    ],

    pitfalls: [
      { id: "e1", wrong: R`行列式、秩、迹都相同，所以 $A$ 与 $B$ 相似`, why: R`这些都只是==必要条件==；例3.12 的 $E$ 与 $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ 都相同却不相似`, right: R`证明相似要找 $P$，或证明二者相似于同一个对角矩阵；证明不相似找一个不同的不变量`, test: R`$3E$ 与 $\begin{pmatrix}3&1\\0&3\end{pmatrix}$ 相似吗？`, ans: R`不相似：$P^{-1}(3E)P=3E$；或 $r(3E-3E)=0\ne r\begin{pmatrix}0&1\\0&0\end{pmatrix}=1$（李永乐讲义 例5.13 p143）`, link: "题型 2" },
      { id: "e2", wrong: R`$A\alpha_1=\alpha_1,A\alpha_2=2\alpha_2,A\alpha_3=3\alpha_3$，$P=(\alpha_3,\alpha_1,\alpha_2)$，则 $P^{-1}AP=\mathrm{diag}(1,2,3)$`, why: R`$AP=P\Lambda$ 按列比较，==$P$ 的第 $i$ 列配 $\Lambda$ 的第 $i$ 个对角元==`, right: R`$P^{-1}AP=\mathrm{diag}(3,1,2)$`, test: R`同样条件，$P=(\alpha_2,\alpha_3,\alpha_1)$，$\Lambda$ 是什么？`, ans: R`$\mathrm{diag}(2,3,1)$`, link: "知识点 可对角化的充要条件（定理3.4）" },
      { id: "e3", wrong: R`$A$ 与 $B$ 等价（秩相同），所以相似`, why: R`等价是 $QAP=B$（$Q,P$ 任意可逆），相似要求 $Q=P^{-1}$，条件强得多`, right: R`相似 ⇒ 等价，等价 ⇏ 相似`, test: R`$\begin{pmatrix}1&0\\0&0\end{pmatrix}$ 与 $\begin{pmatrix}0&1\\0&0\end{pmatrix}$ 等价吗？相似吗？`, ans: R`秩都是 1，等价；迹分别是 1 和 0，不相似`, link: "知识点 相似是等价关系（性质3.1）" },
      { id: "e4", wrong: R`$A\sim B$，所以 $A+A^{\mathrm T}\sim B+B^{\mathrm T}$`, why: R`$P^{-1}AP=B$ 转置得 $P^{\mathrm T}A^{\mathrm T}(P^{-1})^{\mathrm T}=B^{\mathrm T}$，用的是另一个矩阵 $(P^{-1})^{\mathrm T}$，两部分不能用同一个 $P$ 合并`, right: R`只有同一个 $P$ 能同时变换的式子才保持相似：$f(A)\sim f(B)$，$A^{-1}+A\sim B^{-1}+B$ 成立，$A+A^{\mathrm T}$ 不一定`, test: R`$A\sim B$ 且可逆，$A+A^{-1}$ 与 $B+B^{-1}$ 一定相似吗？`, ans: R`一定：$P^{-1}(A+A^{-1})P=B+B^{-1}$（2016 真题，李永乐讲义 p142）`, link: "题型 2" }
    ]
  });
})();
