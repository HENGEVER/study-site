/*
类型: 题型
标题: 线性代数 第3章 第6节 矩阵相似对角化的简单应用 —— 知识点和题型梳理
科目: 线性代数
写入者: 线性代数科目项目
创建日期: 2026-12-15
状态: 完成

页码一律是印刷页。教材 = 学校教材《线性代数》（第2版）第3章 3.6 节 p108–111（2026-12-15 由恆拍的照片逐页转写：
3.6.1 矩阵的高次幂的计算 p108–110（命题3.1、例3.25 斐波那契数列）；3.6.2 耦合线性常系数微分方程组 p110–111（例3.26）；本节没有练习题）。
李永乐讲义 = 李永乐《线性代数辅导讲义》（提高版），页码 = 转换稿页尾标记减 1；严选题 = 李永乐《复习全书·基础篇·线性代数基础严选题》，页码按转换稿页尾标记。
张宇的书不再用。教材本节只有两道例题，题型卡补了李永乐讲义「用相似求 A^n」「反求矩阵 A」和严选题的题，标「研」。
期末高频标记按 xiandai/说明.md 末尾的规则（江南期末真题 2020 后 10 份）。所有数字答案已用代码（sympy）验算。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "3.6",
    chapter: 3,
    title: "矩阵相似对角化的简单应用",
    pages: "教材 p108–111",
    sources: ["教材 3.6 p108–111（命题3.1、例3.25–3.26）", "李永乐讲义 第5章「用相似求 A^n」例5.22–5.23（p150–152）、「反求矩阵 A」例5.24（p153–154）、例5.27（p156–157）", "严选题 第5章 自测练习 第24题（p60）、第30题（p61）", "江南期末真题 2020 后 10 份（期末高频统计）"],
    updated: "2026-12-15",

    framework: {
      main: R`对角化的回报：==$P^{-1}AP=\Lambda$ 把 $A$ 换成了对角矩阵==，对角矩阵的幂、多项式、微分方程都只要对每个对角元单独做。所以 $A^n=P\Lambda^nP^{-1}$；递推数列写成 $x_{n+1}=Ax_n$ 后就是求 $A^n$；微分方程组 $X'=AX$ 令 $X=P\tilde X$ 就==拆成互不相干的一元方程== $\tilde x_i'=\lambda_i\tilde x_i$。`,
      nodes: [
        { id: "DG", go: "p2", col: 0, row: 0, kind: "build", label: "相似对角化", sub: R`$P^{-1}AP=\Lambda$` },
        { id: "PW", go: "p1", col: 1, row: 0, kind: "func", label: "求高次幂", sub: R`$A^n=P\Lambda^nP^{-1}$` },
        { id: "FA", go: "p2", col: 2, row: 0, kind: "func", label: "矩阵多项式", sub: R`$f(A)=Pf(\Lambda)P^{-1}$` },
        { id: "RC", go: "p3", col: 1, row: 1, kind: "map", label: "线性递推数列", sub: R`$x_{n+1}=Ax_n\Rightarrow x_n=A^nx_0$` },
        { id: "OD", go: "p4", col: 0, row: 2, kind: "map", label: "微分方程组", sub: R`$X'(t)=AX(t)$` },
        { id: "DC", go: "p5", col: 1, row: 2, kind: "func", label: "代换解耦", sub: R`$X=P\tilde X$，$\tilde X'=\Lambda\tilde X$` },
        { id: "SL", go: "p6", col: 2, row: 2, kind: "prop", label: "通解 + 初值", sub: R`$X=c_1\mathrm e^{\lambda_1t}p_1+c_2\mathrm e^{\lambda_2t}p_2$` }
      ],
      edges: [
        { from: "DG", to: "PW", label: "幂只作用在 Λ 上" },
        { from: "PW", to: "FA", label: "逐项相加" },
        { from: "PW", to: "RC", label: "迭代 n 次" },
        { from: "DG", to: "OD", label: "同一个 P" },
        { from: "OD", to: "DC", label: "左乘 P⁻¹" },
        { from: "DC", to: "SL", label: "变回 X = PX̃" }
      ],
      keys: [
        { q: R`$A$ 可对角化时，$A^n$ 怎么求？`, a: R`求出 $P$、$\Lambda$ 使 $P^{-1}AP=\Lambda$，则 ==$A^n=P\Lambda^nP^{-1}$==，$\Lambda^n$ 只要把对角元各自 $n$ 次方（命题3.1 p108；李永乐讲义 第5章 p150）。` },
        { q: R`斐波那契数列怎样变成矩阵问题？`, a: R`$\begin{pmatrix}F_{n+1}\\F_n\end{pmatrix}=\begin{pmatrix}1&1\\1&0\end{pmatrix}\begin{pmatrix}F_n\\F_{n-1}\end{pmatrix}=\cdots=\begin{pmatrix}1&1\\1&0\end{pmatrix}^n\begin{pmatrix}F_1\\F_0\end{pmatrix}$，==求通项就是求矩阵的 $n$ 次幂==（例3.25 p108–110）。` },
        { q: R`微分方程组 $X'=AX$ 怎样解？`, a: R`对角化 $P^{-1}AP=\Lambda$，令 ==$X=P\tilde X$==，得 $\tilde X'=\Lambda\tilde X$，即 $\tilde x_i=c_i\mathrm e^{\lambda_it}$；再变回 $X=P\tilde X$，用初值定 $c_i$（例3.26 p110–111）。` }
      ]
    },

    points: [
      {
        group: "一、用相似对角化求高次幂",
        items: [
          {
            id: "p1", kind: "结论", name: "相似矩阵的幂也相似", page: "教材 命题3.1 p108",
            body: R`若 $B=P^{-1}AP$，则对任意自然数 $n$，==$B^n=P^{-1}A^nP$==。原因：$B^n=(P^{-1}AP)(P^{-1}AP)\cdots(P^{-1}AP)$，==中间的 $PP^{-1}$ 全部抵消==。`,
            notes: [
              R`反过来写：$A=PBP^{-1}\Rightarrow A^n=PB^nP^{-1}$；$B$ 不一定是对角矩阵，只要 $B^n$ 好算就行（李永乐讲义 例5.23 p152：$B=E+C$，$C^2=O$）`,
              R`同理对多项式成立：$f(B)=P^{-1}f(A)P$，所以 $A\sim B\Rightarrow f(A)\sim f(B)$`
            ],
            quiz: R`$B=P^{-1}AP$，$A^3$ 用 $B$ 怎么写？`
          },
          {
            id: "p2", kind: "公式", name: "可对角化矩阵的幂和多项式", page: "教材 p109；李永乐讲义 第5章 p150、例5.27 p157",
            body: R`$P^{-1}AP=\Lambda=\mathrm{diag}(\lambda_1,\cdots,\lambda_k)$ 时，==$A^n=P\Lambda^nP^{-1}$==，$\Lambda^n=\mathrm{diag}(\lambda_1^n,\cdots,\lambda_k^n)$；更一般地 ==$f(A)=Pf(\Lambda)P^{-1}$==，$f(\Lambda)=\mathrm{diag}(f(\lambda_1),\cdots,f(\lambda_k))$。`,
            notes: [
              R`顺序：由 $P^{-1}AP=\Lambda$ 解出 $A=P\Lambda P^{-1}$，==$P$ 在左、$P^{-1}$ 在右==`,
              R`$\Lambda$ 的对角元顺序和 $P$ 的列顺序一致；特征值 0 的那一项 $0^n=0$（$n\geqslant1$）`,
              R`特征值相同的 $f(\lambda_i)$ 全部相等时直接得数量矩阵：$P^{-1}(A-3E)^{100}P=3^{100}E\Rightarrow(A-3E)^{100}=3^{100}E$（李永乐讲义 例5.27 p157）`,
              R`$A$ 不能对角化时这个公式不能用，要换办法（分块、拆成 $E+N$ 等）`
            ],
            quiz: R`$P^{-1}AP=\mathrm{diag}(1,-1)$，$A^{100}$ 等于什么？`
          },
          {
            id: "p3", kind: "方法", name: "线性递推数列写成矩阵的幂", page: "教材 例3.25 p108–110",
            body: R`二阶递推 $F_{n+1}=F_n+F_{n-1}$ 写成 ==$\begin{pmatrix}F_{n+1}\\F_n\end{pmatrix}=\begin{pmatrix}1&1\\1&0\end{pmatrix}\begin{pmatrix}F_n\\F_{n-1}\end{pmatrix}$==，迭代得 $\begin{pmatrix}F_{n+1}\\F_n\end{pmatrix}=A^n\begin{pmatrix}F_1\\F_0\end{pmatrix}$；把 $A$ 对角化求 $A^n$ 就得通项。斐波那契（$F_0=F_1=1$）：==$F_n=\frac1{\sqrt5}\left[\left(\frac{1+\sqrt5}2\right)^{n+1}-\left(\frac{1-\sqrt5}2\right)^{n+1}\right]$==。`,
            notes: [
              R`$A$ 的特征方程 $\lambda^2-\lambda-1=0$ 正好就是递推式「$x^2=x+1$」——递推系数直接给出特征方程`,
              R`$\begin{pmatrix}1&1\\1&0\end{pmatrix}$ 的特征向量可取 $(\lambda_i,1)^{\mathrm T}$，因为第二行是 $x_1=\lambda x_2$（教材 p109）`,
              R`下标要和初值对齐：教材 $F_0=1$，所以指数是 $n+1$；若规定 $F_1=F_2=1$，通项指数是 $n$`
            ],
            quiz: R`$a_{n+1}=3a_n-2a_{n-1}$ 对应的矩阵是什么？它的特征值是多少？`
          }
        ]
      },
      {
        group: "二、解耦合的线性常系数微分方程组",
        items: [
          {
            id: "p4", kind: "方法", name: "把微分方程组写成矩阵形式", page: "教材 p110",
            body: R`$\begin{cases}x'(t)=a_{11}x+a_{12}y\\y'(t)=a_{21}x+a_{22}y\end{cases}$ 令 $X(t)=\begin{pmatrix}x(t)\\y(t)\end{pmatrix}$，写成 ==$X'(t)=AX(t)$==，$A=\begin{pmatrix}a_{11}&a_{12}\\a_{21}&a_{22}\end{pmatrix}$；初值写成 $X(0)$。`,
            notes: [
              R`「耦合」指 $x'$ 里有 $y$、$y'$ 里有 $x$，不能分开解；$A$ 是对角矩阵时就不耦合了`,
              R`例3.26：$x'=x-2y$，$y'=x+4y$，$A=\begin{pmatrix}1&-2\\1&4\end{pmatrix}$，$X(0)=(0,1)^{\mathrm T}$（式 3.2）`
            ],
            quiz: R`$x'=3x+y$，$y'=2y$ 的系数矩阵是什么？`
          },
          {
            id: "p5", kind: "方法", name: "变量代换 X = PX̃ 解耦", page: "教材 p110–111",
            body: R`$P^{-1}AP=\Lambda$，令 ==$X=P\tilde X$==，代入 $X'=AX$ 得 $P\tilde X'=AP\tilde X$，左乘 $P^{-1}$：==$\tilde X'=\Lambda\tilde X$==，即 $\tilde x_i'=\lambda_i\tilde x_i$，每个方程只含一个未知函数，解得 ==$\tilde x_i=c_i\mathrm e^{\lambda_it}$==。`,
            notes: [
              R`$P$ 是常数矩阵，所以 $(P\tilde X)'=P\tilde X'$`,
              R`$y'=\lambda y$ 的通解 $y=c\,\mathrm e^{\lambda t}$ 是高数里的一阶线性方程`
            ],
            quiz: R`$\tilde X'=\begin{pmatrix}2&0\\0&3\end{pmatrix}\tilde X$ 的通解是什么？`
          },
          {
            id: "p6", kind: "结论", name: "解的结构和初值", page: "教材 例3.26 p111",
            body: R`变回 $X=P\tilde X$：==$X(t)=c_1\mathrm e^{\lambda_1t}p_1+c_2\mathrm e^{\lambda_2t}p_2$==（$p_i$ 是 $P$ 的第 $i$ 列，即 $\lambda_i$ 的特征向量）；再由 ==$X(0)=c_1p_1+c_2p_2$== 解出 $c_1,c_2$。`,
            notes: [
              R`每一项都是「$\mathrm e^{\lambda_it}$ × 对应的特征向量」，配对不能错`,
              R`初值条件就是解线性方程组 $P\begin{pmatrix}c_1\\c_2\end{pmatrix}=X(0)$`,
              R`例3.26 答案：$x(t)=2\mathrm e^{2t}-2\mathrm e^{3t}$，$y(t)=-\mathrm e^{2t}+2\mathrm e^{3t}$`
            ],
            quiz: R`例3.26 中 $c_1,c_2$ 由哪个方程组解出？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", name: "相似对角化求 Aⁿ", exam: "7/10", examNote: "12 分大题，对角化 / 求 Aⁿ / 正交对角化三选一；直接求 Aⁿ 的 1/10",
        signal: R`求具体矩阵的高次幂 $A^n$、$A^{99}$，或矩阵多项式 $f(A)$，而 $A$ 不是秩 1、不是初等矩阵`,
        example: { q: R`已知矩阵 $A=\begin{pmatrix}0&-1&1\\2&-3&0\\0&0&0\end{pmatrix}$，求 $A^{99}$。`, src: "教材 复习题3 第3(8)①题（p113）" },
        idea: {
          key: R`==求特征值和特征向量，写 $P^{-1}AP=\Lambda$，再用 $A^n=P\Lambda^nP^{-1}$==；$\Lambda^n$ 只对对角元取幂。`,
          how: [
            R`++解 $|\lambda E-A|=0$ 求特征值++`,
            R`++每个特征值求特征向量，排成 $P$，确认可对角化++`,
            R`++求 $P^{-1}$++`,
            R`++算 $P\Lambda^nP^{-1}$，代一个小的 $n$（如 $n=1$）检验++`
          ],
          refs: [
            { src: "教材 命题3.1 p108", text: R`若 $B=P^{-1}AP$，则对任意自然数 $n$，$B^n=P^{-1}A^nP$` },
            { src: "李永乐讲义 第5章 p150", text: R`若 $A\sim\Lambda$，则 $P^{-1}AP=\Lambda$，从而 $P^{-1}A^nP=\Lambda^n$，故 $A^n=P\Lambda^nP^{-1}$` }
          ]
        },
        think: R`第三行全为 0，按第三行展开特征多项式最快；三个特征值不同就一定能对角化`,
        first: R`$|\lambda E-A|=\lambda\begin{vmatrix}\lambda&1\\-2&\lambda+3\end{vmatrix}=\lambda(\lambda+1)(\lambda+2)$`,
        steps: [
          R`++求特征值++：$\lambda_1=0$，$\lambda_2=-1$，$\lambda_3=-2$，互不相同，可对角化`,
          R`++求特征向量++：$\lambda=0$：$(3,2,2)^{\mathrm T}$；$\lambda=-1$：$(1,1,0)^{\mathrm T}$；$\lambda=-2$：$(1,2,0)^{\mathrm T}$`,
          R`++写 $P$、$\Lambda$++：$P=\begin{pmatrix}3&1&1\\2&1&2\\2&0&0\end{pmatrix}$，$\Lambda=\mathrm{diag}(0,-1,-2)$`,
          R`++算 $A^{99}=P\Lambda^{99}P^{-1}$++：$A^{99}=\begin{pmatrix}2^{99}-2&1-2^{99}&2-2^{98}\\2^{100}-2&1-2^{100}&2-2^{99}\\0&0&0\end{pmatrix}$（已用代码验算）`
        ],
        pitfall: R`!!$A^n=P^{-1}\Lambda^nP$!!（由 $P^{-1}AP=\Lambda$ 得 $A=P\Lambda P^{-1}$）；!!$\Lambda^n$ 的对角元顺序和 $P$ 的列对不上!!`,
        practice: R`教材 练习题3.5 第2题（求 $A^5$，p108）；李永乐讲义 例5.22（p150–151，先由 $\lambda=0$ 定参数再求 $A^n$）；期末原题：2025 秋 A 第14题 $A=\begin{pmatrix}0&-1\\2&-3\end{pmatrix}$ 求 $A^5$（答 $\begin{pmatrix}30&-31\\62&-63\end{pmatrix}$）`
      },
      {
        id: "t2", name: "二阶线性递推数列求通项（斐波那契）",
        signal: R`数列由前两项递推，如 $F_{n+1}=F_n+F_{n-1}$，求通项公式`,
        example: { q: R`著名的斐波那契数列定义如下：$F_0=1,F_1=1,F_{n+1}=F_n+F_{n-1},n\geqslant1$。求斐波那契数列的通项公式。`, src: "教材 例3.25（p108–110）" },
        idea: {
          key: R`==把相邻两项排成向量，写成 $x_{n+1}=Ax_n$==，于是 $x_n=A^nx_0$，对角化求 $A^n$。`,
          how: [
            R`++写 $\begin{pmatrix}F_{n+1}\\F_n\end{pmatrix}=A\begin{pmatrix}F_n\\F_{n-1}\end{pmatrix}$，读出 $A$++`,
            R`++迭代到初值：$\begin{pmatrix}F_{n+1}\\F_n\end{pmatrix}=A^n\begin{pmatrix}F_1\\F_0\end{pmatrix}$++`,
            R`++求 $A$ 的特征值、特征向量，写 $A^n=P\Lambda^nP^{-1}$++`,
            R`++乘上初值向量，取第二个分量++`
          ],
          refs: [
            { src: "教材 p109", text: R`由此可知，为了得到通项公式只需要计算矩阵的 $n$ 次幂：$\begin{pmatrix}1&1\\1&0\end{pmatrix}^n$` }
          ]
        },
        think: R`$A=\begin{pmatrix}1&1\\1&0\end{pmatrix}$ 的特征方程 $\lambda^2-\lambda-1=0$，两根 $\lambda_{1,2}=\frac{1\pm\sqrt5}2$，满足 $\lambda_1+\lambda_2=1$，$\lambda_1-\lambda_2=\sqrt5$，化简时要用`,
        first: R`$A=\begin{pmatrix}1&1\\1&0\end{pmatrix}$，$\begin{pmatrix}F_{n+1}\\F_n\end{pmatrix}=A^n\begin{pmatrix}1\\1\end{pmatrix}$`,
        steps: [
          R`++对角化++：特征向量 $(\lambda_1,1)^{\mathrm T},(\lambda_2,1)^{\mathrm T}$，$P=\begin{pmatrix}\lambda_1&\lambda_2\\1&1\end{pmatrix}$，$P^{-1}=\frac1{\sqrt5}\begin{pmatrix}1&-\lambda_2\\-1&\lambda_1\end{pmatrix}$`,
          R`++求 $A^n$++：$A^n=P\begin{pmatrix}\lambda_1^n&0\\0&\lambda_2^n\end{pmatrix}P^{-1}=\frac1{\sqrt5}\begin{pmatrix}\lambda_1^{n+1}-\lambda_2^{n+1}&\lambda_1\lambda_2^{n+1}-\lambda_1^{n+1}\lambda_2\\\lambda_1^n-\lambda_2^n&\lambda_1\lambda_2^n-\lambda_1^n\lambda_2\end{pmatrix}$`,
          R`++乘初值取第二行++：$F_n=\frac1{\sqrt5}\left[\lambda_1^n(1-\lambda_2)-\lambda_2^n(1-\lambda_1)\right]$`,
          R`++用 $1-\lambda_2=\lambda_1$ 化简++：$F_n=\frac1{\sqrt5}\left[\left(\frac{1+\sqrt5}2\right)^{n+1}-\left(\frac{1-\sqrt5}2\right)^{n+1}\right]$（已用代码验算前 15 项）`
        ],
        pitfall: R`!!指数写成 $n$!!（教材 $F_0=1$，指数是 $n+1$）；!!取了第一个分量!!（第一个分量是 $F_{n+1}$）`,
        practice: R`教材 例3.25（p108–110）；自己练：$a_0=0,a_1=1,a_{n+1}=3a_n-2a_{n-1}$，求 $a_n$（答 $a_n=2^n-1$）`
      },
      {
        id: "t3", name: "解常系数线性微分方程组",
        signal: R`$x'(t)$、$y'(t)$ 都是 $x,y$ 的线性组合（耦合），给出初值，求 $x(t),y(t)$`,
        example: { q: R`求解线性微分方程组 $\begin{cases}x'(t)=x(t)-2y(t),\\y'(t)=x(t)+4y(t)\end{cases}$ 满足条件 $\begin{cases}x(0)=0,\\y(0)=1\end{cases}$ 的解。`, src: "教材 例3.26（p110–111）" },
        idea: {
          key: R`==写成 $X'=AX$，对角化 $A$，令 $X=P\tilde X$ 拆成 $\tilde x_i'=\lambda_i\tilde x_i$==，解出后变回，用初值定常数。`,
          how: [
            R`++写出系数矩阵 $A$ 和 $X(0)$++`,
            R`++求特征值、特征向量，写 $P$ 和 $\Lambda$++`,
            R`++令 $X=P\tilde X$，得 $\tilde x_i=c_i\mathrm e^{\lambda_it}$++`,
            R`++变回 $X=P\tilde X$，代入 $t=0$ 解 $c_i$++`
          ],
          refs: [
            { src: "教材 p110", text: "我们在微积分课程中学习了如何解线性微分方程的初步知识，下面应用相似对角化的方法来解耦合的线性微分方程组" }
          ]
        },
        think: R`$A=\begin{pmatrix}1&-2\\1&4\end{pmatrix}$，迹 5、行列式 6，特征值是 $2,3$，不同，可对角化`,
        first: R`$X'(t)=\begin{pmatrix}1&-2\\1&4\end{pmatrix}X(t)$，$X(0)=\begin{pmatrix}0\\1\end{pmatrix}$`,
        steps: [
          R`++对角化++：$\lambda_1=2$：$p_1=(-2,1)^{\mathrm T}$；$\lambda_2=3$：$p_2=(-1,1)^{\mathrm T}$；$P=\begin{pmatrix}-2&-1\\1&1\end{pmatrix}$`,
          R`++解耦++：$X=P\tilde X$，$\tilde X'=\mathrm{diag}(2,3)\tilde X$，$\tilde x=c_1\mathrm e^{2t}$，$\tilde y=c_2\mathrm e^{3t}$`,
          R`++变回++：$x=-2c_1\mathrm e^{2t}-c_2\mathrm e^{3t}$，$y=c_1\mathrm e^{2t}+c_2\mathrm e^{3t}$`,
          R`++代初值++：$-2c_1-c_2=0$，$c_1+c_2=1$，得 $c_1=-1$，$c_2=2$；$x(t)=2\mathrm e^{2t}-2\mathrm e^{3t}$，$y(t)=-\mathrm e^{2t}+2\mathrm e^{3t}$（已用代码验算）`
        ],
        pitfall: R`!!$\mathrm e^{2t}$ 配了 $\lambda=3$ 的特征向量!!；!!解出 $\tilde X$ 就停，忘了变回 $X=P\tilde X$!!`,
        practice: R`教材 例3.26（p110–111）；自己练：$x'=3x+y$，$y'=2y$，$x(0)=1,y(0)=-1$（答 $x(t)=\mathrm e^{2t}$，$y(t)=-\mathrm e^{2t}$：$\lambda=3$ 的特征向量 $(1,0)^{\mathrm T}$，$\lambda=2$ 的 $(1,-1)^{\mathrm T}$，初值给出 $c_1=0,c_2=1$）`
      },
      {
        id: "t4", name: "研 · 已知 B = P⁻¹AP，借 B 求 Aⁿ（B 不必是对角矩阵）",
        signal: R`题目直接给了 $P$，或 $P^{-1}AP=B$ 中 $B$ 是==三角、$E+N$（$N^2=O$）之类好求幂的矩阵==`,
        example: { q: R`设 $A=\begin{pmatrix}3&4\\-1&-1\end{pmatrix}$，$P=\begin{pmatrix}2&3\\-1&-1\end{pmatrix}$，$B=P^{-1}AP$，求 $A^{100}$。`, src: "李永乐讲义 第5章 例5.23（p152）" },
        idea: {
          key: R`==$A=PBP^{-1}\Rightarrow A^n=PB^nP^{-1}$==；$B=E+C$ 且 $C^2=O$ 时 $B^n=E+nC$（$E$ 和 $C$ 可交换，二项式只剩两项）。`,
          how: [
            R`++算 $B=P^{-1}AP$++`,
            R`++看 $B$ 的结构：拆成 $E+C$，验证 $C^2=O$++`,
            R`++二项式展开：$B^n=E+nC$++`,
            R`++算 $A^n=PB^nP^{-1}$++`
          ],
          refs: [
            { src: "李永乐讲义 例5.23 分析 p152", text: R`因为 $A$ 与 $B$ 相似，有 $B^{100}=P^{-1}A^{100}P$，从而可利用 $B^{100}$ 间接求出 $A^{100}$` }
          ]
        },
        think: R`$A$ 的特征值是 $1,1$（迹 2、行列式 1），但 $A\neq E$，所以 $A$ 不能对角化，只能借一个简单的 $B$`,
        first: R`$B=P^{-1}AP=\begin{pmatrix}1&1\\0&1\end{pmatrix}=E+C$，$C=\begin{pmatrix}0&1\\0&0\end{pmatrix}$，$C^2=O$`,
        steps: [
          R`++求 $B^{100}$++：$B^{100}=(E+C)^{100}=E+100C=\begin{pmatrix}1&100\\0&1\end{pmatrix}$`,
          R`++变回++：$A^{100}=PB^{100}P^{-1}$，$P^{-1}=\begin{pmatrix}-1&-3\\1&2\end{pmatrix}$`,
          R`++乘出来++：$A^{100}=\begin{pmatrix}201&400\\-100&-199\end{pmatrix}$（已用代码验算）`
        ],
        pitfall: R`!!$(A+B)^n$ 对不可交换的 $A,B$ 也用二项式!!（这里能用是因为 $E$ 和任何矩阵可交换）；!!对不能对角化的 $A$ 硬求 $\Lambda$!!`,
        practice: R`李永乐讲义 例5.23（p152）；复习题3 第3(10)题（$A$ 不能对角化，用分块求 $b_{22}$，见章末题型）`
      },
      {
        id: "t5", name: "研 · 求 Aⁿβ：把 β 按特征向量分解",
        signal: R`给了 $A$ 的特征值和特征向量（或能求出），要求 ==$A^n\beta$==（向量），不要求整个 $A^n$`,
        example: { q: R`设三阶矩阵 $A$ 的特征值为 $\lambda_1=1,\lambda_2=2,\lambda_3=3$，对应的特征向量依次为 $\xi_1=(1,1,1)^{\mathrm T}$，$\xi_2=(1,2,4)^{\mathrm T}$，$\xi_3=(1,3,9)^{\mathrm T}$，又向量 $\beta=(1,1,3)^{\mathrm T}$。(1) 将 $\beta$ 用 $\xi_1,\xi_2,\xi_3$ 线性表出；(2) 求 $A^n\beta$（$n$ 为自然数）。`, src: "严选题 第5章 自测练习 第24题（p60）" },
        idea: {
          key: R`==$\beta=x_1\xi_1+x_2\xi_2+x_3\xi_3$，则 $A^n\beta=x_1\lambda_1^n\xi_1+x_2\lambda_2^n\xi_2+x_3\lambda_3^n\xi_3$==，不用求 $A$。`,
          how: [
            R`++解方程组 $(\xi_1,\xi_2,\xi_3)x=\beta$++`,
            R`++用 $A^n\xi_i=\lambda_i^n\xi_i$ 逐项作用++`,
            R`++合并成一个向量++`
          ],
          refs: [
            { src: "李永乐讲义 第5章 定理5.1 p132", text: R`如果 $\alpha_1,\alpha_2,\cdots,\alpha_t$ 都是矩阵 A 的属于特征值 $\lambda$ 的特征向量，那么当 $k_1\alpha_1+\cdots+k_t\alpha_t$ 非零时，仍是矩阵 A 的属于特征值 $\lambda$ 的特征向量` }
          ]
        },
        think: R`$(\xi_1,\xi_2,\xi_3)$ 是范德蒙德型矩阵，可逆；$\beta$ 的表示唯一`,
        first: R`解 $x_1\xi_1+x_2\xi_2+x_3\xi_3=\beta$`,
        steps: [
          R`++求系数++：$x_1=2$，$x_2=-2$，$x_3=1$，即 $\beta=2\xi_1-2\xi_2+\xi_3$`,
          R`++作用 $A^n$++：$A^n\beta=2\xi_1-2\cdot2^n\xi_2+3^n\xi_3$`,
          R`++写成向量++：$A^n\beta=\begin{pmatrix}2-2^{n+1}+3^n\\2-2^{n+2}+3^{n+1}\\2-2^{n+3}+3^{n+2}\end{pmatrix}$（已用代码验算）`
        ],
        pitfall: R`!!先求出 $A$ 再求 $A^n$!!（能做但很慢）；!!$A^n\xi_2$ 写成 $2n\xi_2$!!`,
        practice: R`严选题 第5章 自测第24题（p60）、第30题（p61，$B=A^5-4A^3+E$ 的特征向量）`
      },
      {
        id: "t6", name: "研 · 由特征值和特征向量反求矩阵 A",
        signal: R`已知 $A$ 的全部特征值和对应的（线性无关的）特征向量，求 $A$ 本身或 $A$ 的多项式`,
        example: { q: R`已知 $A$ 是三阶矩阵，特征值是 $1,-1,0$，对应的特征向量依次为 $\alpha_1=(1,0,-1)^{\mathrm T}$，$\alpha_2=(0,3,2)^{\mathrm T}$，$\alpha_3=(-2,-1,1)^{\mathrm T}$，求矩阵 $A$ 和 $r(A^2-E)$。`, src: "李永乐讲义 第5章 例5.24（p153–154，取其中 $a=0$ 的情形）" },
        idea: {
          key: R`==$P=(\alpha_1,\alpha_2,\alpha_3)$，$A=P\Lambda P^{-1}$==；也可写 $A=(\lambda_1\alpha_1,\lambda_2\alpha_2,\lambda_3\alpha_3)(\alpha_1,\alpha_2,\alpha_3)^{-1}$。求秩用 $P^{-1}f(A)P=f(\Lambda)$。`,
          how: [
            R`++按特征值顺序排 $P$ 和 $\Lambda$++`,
            R`++求 $P^{-1}$++`,
            R`++算 $A=P\Lambda P^{-1}$++`,
            R`++求 $f(A)$ 的秩时：$r(f(A))=r(f(\Lambda))$ = 非零 $f(\lambda_i)$ 的个数++`
          ],
          refs: [
            { src: "李永乐讲义 第5章「反求矩阵 A」p153", text: R`如 $A\alpha_1=\lambda_1\alpha_1,A\alpha_2=\lambda_2\alpha_2,A\alpha_3=\lambda_3\alpha_3$，则 $A=[\lambda_1\alpha_1,\lambda_2\alpha_2,\lambda_3\alpha_3][\alpha_1,\alpha_2,\alpha_3]^{-1}$` }
          ]
        },
        think: R`三个特征值不同，特征向量自动线性无关，$P$ 可逆`,
        first: R`$P=\begin{pmatrix}1&0&-2\\0&3&-1\\-1&2&1\end{pmatrix}$，$\Lambda=\mathrm{diag}(1,-1,0)$，$P^{-1}=\begin{pmatrix}-5&4&-6\\-1&1&-1\\-3&2&-3\end{pmatrix}$`,
        steps: [
          R`++算 $A$++：$A=P\Lambda P^{-1}=\begin{pmatrix}-5&4&-6\\3&-3&3\\7&-6&8\end{pmatrix}$`,
          R`++求秩++：$P^{-1}(A^2-E)P=\Lambda^2-E=\mathrm{diag}(0,0,-1)$，所以 $r(A^2-E)=1$（已用代码验算）`
        ],
        pitfall: R`!!$A=P^{-1}\Lambda P$!!；!!$\Lambda$ 的对角元顺序和 $P$ 的列不对应!!`,
        practice: R`李永乐讲义 例5.24（p153–154）、例5.27（p156–157，实对称时缺的特征向量用正交求）；严选题 第5章 自测第31题（p62，见 3.5 题型 8）`
      }
    ],

    pitfalls: [
      { id: "e1", wrong: R`由 $P^{-1}AP=\Lambda$ 写 $A^n=P^{-1}\Lambda^nP$`, why: R`$P^{-1}AP=\Lambda$ 左乘 $P$、右乘 $P^{-1}$ 得 $A=P\Lambda P^{-1}$`, right: R`$A^n=P\Lambda^nP^{-1}$：$P$ 在左，$P^{-1}$ 在右`, test: R`$P=\begin{pmatrix}1&1\\0&1\end{pmatrix}$，$\Lambda=\mathrm{diag}(1,2)$，$A=P\Lambda P^{-1}$ 和 $P^{-1}\Lambda P$ 一样吗？`, ans: R`$P\Lambda P^{-1}=\begin{pmatrix}1&1\\0&2\end{pmatrix}$，$P^{-1}\Lambda P=\begin{pmatrix}1&-1\\0&2\end{pmatrix}$，不一样`, link: "题型 1" },
      { id: "e2", wrong: R`$P=(p_1,p_2)$，$p_1$ 属于 $\lambda=3$、$p_2$ 属于 $\lambda=2$，却写 $\Lambda=\mathrm{diag}(2,3)$`, why: R`$AP=P\Lambda$ 逐列比较，$\Lambda$ 的第 $i$ 个对角元必须是 $p_i$ 的特征值`, right: R`$P$ 的列按什么顺序，$\Lambda$ 就按同样顺序`, test: R`例3.26 若取 $P=\begin{pmatrix}-1&-2\\1&1\end{pmatrix}$，$\Lambda$ 应写成什么？`, ans: R`$\mathrm{diag}(3,2)$`, link: "知识点 可对角化矩阵的幂和多项式" },
      { id: "e3", wrong: R`斐波那契通项直接背 $F_n=\frac1{\sqrt5}(\lambda_1^n-\lambda_2^n)$ 填到教材的题里`, why: R`教材规定 $F_0=F_1=1$，序列整体往前挪了一位`, right: R`按初值推：$F_0=1$ 时 $F_n=\frac1{\sqrt5}(\lambda_1^{n+1}-\lambda_2^{n+1})$；验证 $n=0$ 得 1`, test: R`用 $\frac1{\sqrt5}(\lambda_1^n-\lambda_2^n)$ 算 $n=0$ 得多少？和 $F_0=1$ 相符吗？`, ans: R`得 0，不相符`, link: "题型 2" },
      { id: "e4", wrong: R`$\mathrm e^{\lambda_1t}$ 配了 $\lambda_2$ 的特征向量：$X=c_1\mathrm e^{2t}p_2+c_2\mathrm e^{3t}p_1$`, why: R`$X=P\tilde X$，$\tilde x_i=c_i\mathrm e^{\lambda_it}$ 乘的是 $P$ 的第 $i$ 列`, right: R`每一项是「$\mathrm e^{\lambda_it}$ × $\lambda_i$ 的特征向量」`, test: R`把 $X=\mathrm e^{2t}(-1,1)^{\mathrm T}$ 代回例3.26 的方程，成立吗？`, ans: R`$X'=2\mathrm e^{2t}(-1,1)^{\mathrm T}$，而 $AX=\mathrm e^{2t}(-3,3)^{\mathrm T}$，不成立`, link: "题型 3" },
      { id: "e5", wrong: R`特征值有重根时照样写 $A^n=P\Lambda^nP^{-1}$`, why: R`重根的线性无关特征向量不够时 $A$ 不能对角化，$P$ 凑不出来`, right: R`先查可对角化（$k$ 重根要有 $k$ 个无关特征向量）；不能对角化就借 $B=E+N$、分块等办法`, test: R`$A=\begin{pmatrix}2&0&0\\1&3&1\\-1&1&3\end{pmatrix}$（复习题3 第3(10)题）能对角化吗？`, ans: R`不能：$\lambda=2$ 是二重根，但 $r(2E-A)=2$，只有 1 个无关特征向量`, link: "题型 4" },
      { id: "e6", wrong: R`$(A+B)^n$ 用二项式展开，不管 $AB$ 是否等于 $BA$`, why: R`$(A+B)^2=A^2+AB+BA+B^2$，只有 $AB=BA$ 才能合并成 $2AB$`, right: R`拆成 $E+C$ 或 $\lambda E+C$ 时可以用（$E$ 和谁都可交换）；一般的 $A+B$ 不行`, test: R`$A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$，$B=\begin{pmatrix}0&0\\1&0\end{pmatrix}$，$(A+B)^2$ 和 $A^2+2AB+B^2$ 各是什么？`, ans: R`$(A+B)^2=E$；$A^2+2AB+B^2=\begin{pmatrix}2&0\\0&0\end{pmatrix}$`, link: "题型 4" }
    ]
  });
})();
