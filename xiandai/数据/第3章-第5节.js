/*
类型: 题型
标题: 线性代数 第3章 第5节 正交矩阵和正交变换 —— 知识点和题型梳理
科目: 线性代数
写入者: 线性代数科目项目
创建日期: 2026-12-15
状态: 完成

页码一律是印刷页。教材 = 学校教材《线性代数》（第2版）第3章 3.5 节 p101–108（2026-12-15 由恆拍的照片逐页转写：
3.5.1 内积、范数和夹角 p102；3.5.2 格拉姆-施密特 p103–104；3.5.3 正交矩阵 p104–105；3.5.4 对称矩阵的对角化 p105–108；练习题3.5 p108）。
李永乐讲义 = 李永乐《线性代数辅导讲义》（提高版），页码 = 转换稿页尾标记减 1；严选题 = 李永乐《复习全书·基础篇·线性代数基础严选题》，页码按转换稿页尾标记。
张宇的书不再用（项目指令 2026-11-25）。题型主体用教材例题和练习题，李永乐讲义、严选题用来分类、补题型和总结。
期末高频标记按 xiandai/说明.md 末尾的规则：统计 Drive 知识库/线性代数/江南期末真题/ 2020 后 10 份转写稿。
教材 p103 第 (3) 步把 p2 又写成 [α3,α1]α1/‖α1‖² + [α3,α2]α2/‖α2‖²，这个等号一般不成立（要用正交化以后的向量），已写进易错点 e3。
所有数字答案已用代码（sympy）验算。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "3.5",
    chapter: 3,
    title: "正交矩阵和正交变换",
    pages: "教材 p101–108",
    sources: ["教材 3.5 p101–108（定义3.6–3.11、定理3.6–3.9、性质3.9–3.10、例3.21–3.24、练习题3.5）", "李永乐讲义 第5章 定理5.9–5.11 和 Schmidt 正交规范化（p134）、例5.26–5.27（p155–157）、练习题严选（p158–161）；第3章 定理3.13–3.14（p90）", "严选题 第3章 例21–22（p28）、自测练习 第10题（p30）；第5章 例18、例20（p54）、自测练习 第11–12题（p57）、第31–32题（p62）", "江南期末真题 2020 后 10 份（期末高频统计）"],
    updated: "2026-12-15",

    framework: {
      main: R`这一节把「长度、角度」搬进 $\mathbb R^n$：内积 $[\alpha,\beta]=\alpha^{\mathrm T}\beta$ 定义了==正交==，施密特方法把任意一组无关向量==改造成规范正交组==；把规范正交组排成矩阵就是==正交矩阵 $Q^{\mathrm T}Q=E$==，它求逆只要转置、乘到向量上不改变长度。最后落到期末大题：==实对称矩阵一定能用正交矩阵对角化==，$Q^{\mathrm T}AQ=\Lambda$。`,
      nodes: [
        { id: "IP", go: "p1", col: 0, row: 0, kind: "build", label: "内积 · 范数 · 夹角", sub: R`$[\alpha,\beta]=\alpha^{\mathrm T}\beta$` },
        { id: "OR", go: "p4", col: 1, row: 0, kind: "prop", label: "正交向量组", sub: "非零且两两正交 ⇒ 线性无关" },
        { id: "GS", go: "p6", col: 2, row: 0, kind: "func", label: "施密特正交化", sub: "先正交化，再单位化" },
        { id: "QM", go: "p7", col: 1, row: 1, kind: "build", label: "正交矩阵", sub: R`$Q^{\mathrm T}Q=E$，$Q^{-1}=Q^{\mathrm T}$` },
        { id: "QP", go: "p9", col: 0, row: 1, kind: "prop", label: "正交矩阵的性质", sub: R`$|Q|=\pm1$，乘积、逆仍正交` },
        { id: "QT", go: "p10", col: 2, row: 1, kind: "map", label: "正交变换", sub: "保长度、保内积" },
        { id: "SY", go: "p11", col: 0, row: 2, kind: "prop", label: "实对称矩阵", sub: "特征值实 · 不同特征值的特征向量正交" },
        { id: "OD", go: "p14", col: 1, row: 2, kind: "func", label: "正交相似对角化", sub: R`$Q^{\mathrm T}AQ=\Lambda$` }
      ],
      edges: [
        { from: "IP", to: "OR", label: "内积为 0" },
        { from: "OR", to: "GS", label: "怎样造出来" },
        { from: "GS", to: "QM", label: "列排成矩阵" },
        { from: "QM", to: "QP", label: "取行列式、相乘" },
        { from: "QM", to: "QT", label: "y = Qx" },
        { from: "SY", to: "OD", label: "定理3.9" },
        { from: "GS", to: "OD", label: "重根的特征向量" },
        { from: "QM", to: "OD", label: "逆就是转置" }
      ],
      keys: [
        { q: R`施密特正交化分哪两步？三个向量时公式怎么写？`, a: R`先正交化：$\beta_1=\alpha_1$，$\beta_2=\alpha_2-\frac{[\alpha_2,\beta_1]}{[\beta_1,\beta_1]}\beta_1$，$\beta_3=\alpha_3-\frac{[\alpha_3,\beta_1]}{[\beta_1,\beta_1]}\beta_1-\frac{[\alpha_3,\beta_2]}{[\beta_2,\beta_2]}\beta_2$；再单位化 $\gamma_i=\beta_i/\|\beta_i\|$（教材 3.5.2 p103；李永乐讲义 第5章 p134）。` },
        { q: R`怎样判断一个矩阵是正交矩阵？`, a: R`$Q^{\mathrm T}Q=E$ ⇔ ==列向量两两正交且都是单位向量==（定理3.7 p105）⇔ 行向量也是如此；只「两两正交」不够，还要长度为 1。` },
        { q: R`正交变换为什么保持长度？`, a: R`$\|Qx\|^2=(Qx)^{\mathrm T}(Qx)=x^{\mathrm T}Q^{\mathrm T}Qx=x^{\mathrm T}x=\|x\|^2$（定理3.8 p105）；同理 $[Qx,Qy]=[x,y]$。` },
        { q: R`实对称矩阵有哪三条特殊性质？`, a: R`特征值都是实数（性质3.9）；==不同特征值的特征向量正交==（性质3.10）；一定存在正交矩阵 $Q$ 使 $Q^{\mathrm T}AQ=\Lambda$（定理3.9）（教材 p105–106；李永乐讲义 第5章 定理5.9–5.11 p134）。` },
        { q: R`正交对角化的步骤是什么？`, a: R`求特征值 → 求特征向量 → ==重根的特征向量施密特正交化==、全部单位化 → 按特征值的顺序排成 $Q$，$Q^{\mathrm T}AQ=\Lambda$（例3.24 p106–108；李永乐讲义 例5.26 评注 p156）。` }
      ]
    },

    points: [
      {
        group: "一、内积、范数和夹角",
        items: [
          {
            id: "p1", kind: "定义", name: "向量的内积", page: "教材 p102",
            body: R`$\alpha=(a_1,\cdots,a_n)^{\mathrm T}$，$\beta=(b_1,\cdots,b_n)^{\mathrm T}$，==$[\alpha,\beta]=a_1b_1+a_2b_2+\cdots+a_nb_n=\alpha^{\mathrm T}\beta$==，结果是一个数。性质：$[\alpha,\beta]=[\beta,\alpha]$；$[k\alpha,\beta]=k[\alpha,\beta]$；$[\alpha+\gamma,\beta]=[\alpha,\beta]+[\gamma,\beta]$；==$[\alpha,\alpha]\geqslant0$，且 $[\alpha,\alpha]=0\Leftrightarrow\alpha=0$==。`,
            notes: [
              R`$\alpha^{\mathrm T}\beta$ 是 $1\times1$，是数；$\alpha\beta^{\mathrm T}$ 是 $n\times n$ 矩阵，两者不要混（李永乐讲义 第3章 p68 也记作 $(\alpha,\beta)$）`,
              R`$\alpha^{\mathrm T}\alpha=a_1^2+\cdots+a_n^2$：实向量的这个数等于 0 只能是零向量，后面证 $A^{\mathrm T}A=O\Rightarrow A=O$、实对称 $A^2=O\Rightarrow A=O$ 都靠它`
            ],
            quiz: R`$\alpha=(1,-2,3)^{\mathrm T}$，$\beta=(2,1,0)^{\mathrm T}$，$[\alpha,\beta]$ 是多少？两向量是什么关系？`
          },
          {
            id: "p2", kind: "定义", name: "范数（长度）和单位向量", page: "教材 p102",
            body: R`==$\|\alpha\|=\sqrt{[\alpha,\alpha]}=\sqrt{a_1^2+\cdots+a_n^2}$==，叫 $\alpha$ 的范数或模；$\|\alpha\|=1$ 叫==单位向量==。性质：正定性 $\|\alpha\|\geqslant0$；齐次性 $\|k\alpha\|=|k|\,\|\alpha\|$；三角不等式 $\|\alpha+\beta\|\leqslant\|\alpha\|+\|\beta\|$；施瓦茨不等式 ==$|[\alpha,\beta]|\leqslant\|\alpha\|\cdot\|\beta\|$==，等号当且仅当 $\beta=k\alpha$。`,
            notes: [
              R`单位化：$\alpha\neq0$ 时 $\frac{\alpha}{\|\alpha\|}$ 是单位向量，方向不变`,
              R`齐次性里是 $|k|$：$\|-2\alpha\|=2\|\alpha\|$`
            ],
            quiz: R`把 $(1,2,2)^{\mathrm T}$ 单位化。`
          },
          {
            id: "p3", kind: "定义", name: "夹角和正交", page: "教材 p102",
            body: R`$\alpha,\beta\neq0$ 时，夹角 ==$\theta=\arccos\frac{[\alpha,\beta]}{\|\alpha\|\cdot\|\beta\|}$==；==$[\alpha,\beta]=0$ 时称 $\alpha,\beta$ 正交==，记 $\alpha\perp\beta$。`,
            notes: [
              R`施瓦茨不等式保证 $\left|\frac{[\alpha,\beta]}{\|\alpha\|\|\beta\|}\right|\leqslant1$，所以 $\arccos$ 有意义`,
              R`零向量和任何向量都正交（内积为 0）`
            ],
            quiz: R`$(1,1,0)^{\mathrm T}$ 和 $(1,0,1)^{\mathrm T}$ 的夹角是多少？`
          },
          {
            id: "p4", kind: "定理", name: "正交向量组线性无关", page: "教材 定理3.6 p102；李永乐讲义 第3章 定理3.13 p90",
            body: R`$\alpha_1,\cdots,\alpha_m$ ==非零且两两正交==，则它们线性无关。证法：设 $k_1\alpha_1+\cdots+k_m\alpha_m=0$，==两边和 $\alpha_i$ 作内积==，得 $k_i[\alpha_i,\alpha_i]=0$，而 $[\alpha_i,\alpha_i]=\|\alpha_i\|^2\neq0$，所以 $k_i=0$。`,
            notes: [
              R`「非零」不能少：含零向量的组一定相关`,
              R`反过来不对：线性无关的组不一定正交，如 $(1,0)^{\mathrm T},(1,1)^{\mathrm T}$`,
              R`「作内积」就是左乘 $\alpha_i^{\mathrm T}$，复习题3 第4(2)题、严选题 第3章 自测第10题都用这一招`
            ],
            quiz: R`$n$ 维空间里最多能有几个非零且两两正交的向量？为什么？`
          },
          {
            id: "p5", kind: "定义", name: "规范正交基", page: "教材 定义3.9 p102",
            body: R`向量空间 $V$ 的一组基 $\alpha_1,\cdots,\alpha_n$ ==两两正交且都是单位向量==，叫 $V$ 的规范正交基，即 $[\alpha_i,\alpha_j]=\begin{cases}1,&i=j\\0,&i\neq j\end{cases}$。`,
            notes: [
              R`$\mathbb R^n$ 的标准基 $e_1,\cdots,e_n$ 就是规范正交基`,
              R`在规范正交基下求坐标最省事：$\beta=x_1\alpha_1+\cdots+x_n\alpha_n$ 时 $x_i=[\beta,\alpha_i]$（两边和 $\alpha_i$ 作内积）`
            ],
            quiz: R`$\frac1{\sqrt2}(1,1)^{\mathrm T}$、$\frac1{\sqrt2}(1,-1)^{\mathrm T}$ 是 $\mathbb R^2$ 的规范正交基吗？$(3,1)^{\mathrm T}$ 在这组基下的坐标是什么？`
          }
        ]
      },
      {
        group: "二、施密特正交化",
        items: [
          {
            id: "p6", kind: "方法", name: "格拉姆-施密特规范正交化", page: "教材 3.5.2 p103；李永乐讲义 第5章 p134",
            body: R`$\alpha_1,\alpha_2,\alpha_3$ 线性无关。==正交化==：$\beta_1=\alpha_1$，$\beta_2=\alpha_2-\frac{[\alpha_2,\beta_1]}{[\beta_1,\beta_1]}\beta_1$，$\beta_3=\alpha_3-\frac{[\alpha_3,\beta_1]}{[\beta_1,\beta_1]}\beta_1-\frac{[\alpha_3,\beta_2]}{[\beta_2,\beta_2]}\beta_2$；==单位化==：$\gamma_i=\frac{\beta_i}{\|\beta_i\|}$。得到的 $\gamma_1,\gamma_2,\gamma_3$ 是规范正交组，且 ==$\mathrm{span}(\gamma_1,\cdots,\gamma_k)=\mathrm{span}(\alpha_1,\cdots,\alpha_k)$==。`,
            notes: [
              R`几何意义：从 $\alpha_2$ 里减掉它在 $\beta_1$ 方向上的投影 $\frac{[\alpha_2,\beta_1]}{[\beta_1,\beta_1]}\beta_1$，剩下的部分就和 $\beta_1$ 垂直（教材 p103 先单位化再投影，写法不同、结果相同）`,
              R`减投影时==一定用已经正交化的 $\beta_1,\beta_2$==，不能用原来的 $\alpha_1,\alpha_2$`,
              R`为了少算分数，$\beta_i$ 可以先乘一个非零数再往下算（如 $\frac12(-1,-1,2)^{\mathrm T}$ 换成 $(-1,-1,2)^{\mathrm T}$），正交性不变`,
              R`例：$\alpha_1=(0,1,2)^{\mathrm T},\alpha_2=(1,0,1)^{\mathrm T},\alpha_3=(1,1,0)^{\mathrm T}$ 得 $\gamma_1=\frac1{\sqrt5}(0,1,2)^{\mathrm T}$，$\gamma_2=\frac1{\sqrt{30}}(5,-2,1)^{\mathrm T}$，$\gamma_3=\frac1{\sqrt6}(1,2,-1)^{\mathrm T}$（李永乐讲义 第5章 p134）`
            ],
            quiz: R`$\alpha_1=(1,1)^{\mathrm T}$，$\alpha_2=(2,1)^{\mathrm T}$，正交化后的 $\beta_2$ 是什么？`
          }
        ]
      },
      {
        group: "三、正交矩阵和正交变换",
        items: [
          {
            id: "p7", kind: "定义", name: "正交矩阵", page: "教材 定义3.10 p104",
            body: R`$n$ 阶矩阵 $A$ 满足 ==$A^{\mathrm T}A=E$==，叫正交矩阵。于是 $A$ 可逆，且 ==$A^{-1}=A^{\mathrm T}$==，也有 $AA^{\mathrm T}=E$。`,
            notes: [
              R`求正交矩阵的逆不用算，直接转置；$Q^{\mathrm T}AQ$ 和 $Q^{-1}AQ$ 是一回事`,
              R`例：旋转矩阵 $\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$ 是正交矩阵，逆是 $\begin{pmatrix}\cos\theta&\sin\theta\\-\sin\theta&\cos\theta\end{pmatrix}$（例3.23 p105、复习题3 第2(3)题）`
            ],
            quiz: R`$A$ 是正交矩阵，$(A^{\mathrm T})^{-1}$ 等于什么？`
          },
          {
            id: "p8", kind: "定理", name: "正交矩阵 ⇔ 列（行）向量组规范正交", page: "教材 定理3.7 p105",
            body: R`$A=(A_1,\cdots,A_n)$ 是正交矩阵 ⇔ ==列向量组 $A_1,\cdots,A_n$ 是 $\mathbb R^n$ 的规范正交基==，即 $A_i^{\mathrm T}A_i=1$，$A_i^{\mathrm T}A_j=0\ (i\neq j)$。由 $AA^{\mathrm T}=E$，==行向量组也是规范正交的==。`,
            notes: [
              R`证明：$A^{\mathrm T}A$ 的第 $(i,j)$ 元就是 $A_i^{\mathrm T}A_j$，令它等于 $E$ 的对应元`,
              R`判断时两件事都要查：==两两正交 + 每列长度为 1==；$\begin{pmatrix}1&-1\\1&1\end{pmatrix}$ 列正交但长度是 $\sqrt2$，不是正交矩阵（复习题3 第1(5)题）`
            ],
            quiz: R`$\begin{pmatrix}\frac35&a\\b&\frac35\end{pmatrix}$ 是正交矩阵，$a,b$ 可以取什么？`
          },
          {
            id: "p9", kind: "结论", name: "正交矩阵的性质", page: "教材 练习题3.5 第4–6题 p108；李永乐讲义 第3章 定理3.14 p90",
            body: R`$A,B$ 是 $n$ 阶正交矩阵，则 ==$|A|=\pm1$==；$A^{\mathrm T}=A^{-1}$、$A^*$、==$AB$ 都是正交矩阵==；==$A$ 的实特征值只能是 $\pm1$==，且 $\lambda$ 是特征值时 $\lambda^{-1}$ 也是。`,
            notes: [
              R`$|A|^2=|A^{\mathrm T}||A|=|E|=1$，所以 $|A|=\pm1$，不一定是 1（复习题3 第1(4)题）`,
              R`$(AB)^{\mathrm T}(AB)=B^{\mathrm T}A^{\mathrm T}AB=E$（练习题3.5 第4题）；但 $A+B$ 一般不是正交矩阵`,
              R`$Ax=\lambda x$ 两边取长度：$\|x\|=\|Ax\|=|\lambda|\|x\|$，所以实特征值 $|\lambda|=1$；旋转矩阵可以没有实特征值`,
              R`规范正交基之间的过渡矩阵是正交矩阵（李永乐讲义 第3章 定理3.14 p90）`
            ],
            quiz: R`$A$ 是 3 阶正交矩阵，$|A|=-1$，$|A+E|$ 等于多少？`
          },
          {
            id: "p10", kind: "定理", name: "正交变换保持长度和内积", page: "教材 定义3.11、定理3.8 p105",
            body: R`$P$ 是正交矩阵时，线性变换 $y=Px$ 叫==正交变换==。它==保持长度==：$\|y\|^2=(Px)^{\mathrm T}(Px)=x^{\mathrm T}P^{\mathrm T}Px=x^{\mathrm T}x=\|x\|^2$；同理==保持内积==：$[Px,Py]=[x,y]$，所以夹角也不变。`,
            notes: [
              R`求 $\|Qx\|$ 不用乘出来：$Q$ 正交就有 $\|Qx\|=\|x\|$（复习题3 第2(2)题）`,
              R`推广：$A^{\mathrm T}A=kE$（$k>0$）时 $\|Ax\|=\sqrt k\,\|x\|$，于是 $\|A^n\alpha\|=(\sqrt k)^n\|\alpha\|$；期末填空常考 $A=\begin{pmatrix}3&-4\\4&3\end{pmatrix}$，$A^{\mathrm T}A=25E$`,
              R`正交变换在几何上是旋转或反射，图形形状不变——下一章用它化二次型，曲面形状不会变形`
            ],
            quiz: R`$A=\begin{pmatrix}3&-4\\4&3\end{pmatrix}$，$\alpha=(3,4)^{\mathrm T}$，$\|A^2\alpha\|$ 是多少？`
          }
        ]
      },
      {
        group: "四、实对称矩阵的正交对角化",
        items: [
          {
            id: "p11", kind: "定理", name: "实对称矩阵的特征值是实数", page: "教材 性质3.9 p105；李永乐讲义 第5章 定理5.10 p134",
            body: R`实对称矩阵 $A$ 的特征值都是实数。证法：设 $Ax=\lambda x$，取共轭得 $A\bar x=\bar\lambda\bar x$；算两遍 $\bar x^{\mathrm T}Ax$：一边 $=\lambda\bar x^{\mathrm T}x=\lambda\|x\|^2$，另一边 $=(A\bar x)^{\mathrm T}x=\bar\lambda\|x\|^2$，所以 ==$\lambda=\bar\lambda$==。`,
            notes: [
              R`这里 $\|x\|^2=\bar x^{\mathrm T}x=\sum|x_i|^2>0$；用到了 $A$ 实（$\bar A=A$）和对称（$A^{\mathrm T}=A$）两个条件`,
              R`不对称的实矩阵可以有复特征值，如 $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ 的特征值是 $\pm\mathrm i$`
            ],
            quiz: R`证明里哪一步用了「对称」？哪一步用了「实」？`
          },
          {
            id: "p12", kind: "定理", name: "不同特征值的特征向量正交", page: "教材 性质3.10 p105–106；李永乐讲义 第5章 定理5.9 p134",
            body: R`$\lambda\neq\mu$ 是实对称矩阵 $A$ 的特征值，$Ap=\lambda p$，$Aq=\mu q$，则 ==$p\perp q$==。证法：==$\lambda p^{\mathrm T}q=(Ap)^{\mathrm T}q=p^{\mathrm T}Aq=\mu p^{\mathrm T}q$==，所以 $(\lambda-\mu)p^{\mathrm T}q=0$，$p^{\mathrm T}q=0$。`,
            notes: [
              R`一般矩阵只有「不同特征值的特征向量线性无关」；实对称矩阵加强成「正交」`,
              R`做题用法：已知一个特征值的特征向量，另一个特征值的特征向量就是和它正交的向量，==解 $\alpha^{\mathrm T}x=0$== 就行（李永乐讲义 例5.27 评注 p157）`,
              R`同一个特征值的几个特征向量不一定正交，要用施密特处理`
            ],
            quiz: R`3 阶实对称矩阵的特征值是 $1,1,-2$，$\lambda=-2$ 的特征向量是 $(1,0,1)^{\mathrm T}$。$\lambda=1$ 的特征向量满足什么方程？`
          },
          {
            id: "p13", kind: "定理", name: "实对称矩阵可以正交相似对角化", page: "教材 定理3.9 p106；李永乐讲义 第5章 定理5.11 p134",
            body: R`$A$ 是 $n$ 阶实对称矩阵，则==存在正交矩阵 $Q$==，使 ==$Q^{\mathrm T}AQ=Q^{-1}AQ=\mathrm{diag}(\lambda_1,\cdots,\lambda_n)$==，其中 $\lambda_i$ 是 $A$ 的特征值，$Q$ 的列是对应的==规范正交特征向量==。`,
            notes: [
              R`推论：实对称矩阵==一定能对角化==；$k$ 重特征值一定有 $k$ 个线性无关的特征向量，即 $r(\lambda E-A)=n-k$（李永乐讲义 第5章 p134 填空）`,
              R`于是实对称矩阵的秩 = 非零特征值的个数；$A\sim\Lambda$ 时 $A$ 由特征值和特征向量完全确定：$A=Q\Lambda Q^{\mathrm T}$`,
              R`教材证明略；期末只要求会用`
            ],
            quiz: R`3 阶实对称矩阵满足 $A^2=A$，$r(A)=2$，它的特征值是什么？`
          },
          {
            id: "p14", kind: "方法", name: "正交对角化的步骤", page: "教材 例3.24 p106–108；李永乐讲义 例5.26 评注 p156",
            body: R`① 解 $|A-\lambda E|=0$ 求全部特征值；② 对每个 $\lambda_i$ 解 $(A-\lambda_iE)x=0$ 得基础解系；③ ==重根的几个特征向量用施密特正交化==，单根的不用；④ ==全部单位化==；⑤ 按特征值的顺序排成 $Q$，则 $Q^{\mathrm T}AQ=\Lambda$，==$Q$ 的列和 $\Lambda$ 的对角元一一对应==。`,
            notes: [
              R`第③步的省力办法：求重根的特征向量时==直接挑正交的一组==（例3.24 的 $q_1=(-2,1,1)^{\mathrm T},q_2=(0,1,-1)^{\mathrm T}$），只需单位化（教材 p107）`,
              R`不同特征值之间的特征向量已经正交，不用再施密特`,
              R`检查：$Q$ 的每列长度为 1、两两正交；抽一列验证 $Aq=\lambda q$`
            ],
            quiz: R`$A=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}$ 的特征值是 $1,1,4$。$\lambda=1$ 的特征向量取 $(-1,1,0)^{\mathrm T}$ 后，另一个怎样直接取成和它正交的？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", name: "施密特正交化：把一组向量化成规范正交组",
        signal: R`题目说「用施密特方法规范正交化」，或要把同一特征值的几个特征向量==变成正交的==`,
        example: { q: R`将 $p_1=\begin{pmatrix}-1\\1\\0\end{pmatrix}$，$p_2=\begin{pmatrix}-1\\0\\1\end{pmatrix}$，$p_3=\begin{pmatrix}1\\1\\1\end{pmatrix}$ 化成规范正交基。`, src: "教材 例3.22（p104）" },
        idea: {
          key: R`==先正交化、后单位化==：每个新向量减去它在前面各个 $\beta$ 上的投影，最后各自除以长度。`,
          how: [
            R`++令 $\beta_1=\alpha_1$++`,
            R`++算 $\beta_2=\alpha_2-\frac{[\alpha_2,\beta_1]}{[\beta_1,\beta_1]}\beta_1$，可乘一个数去分母++`,
            R`++算 $\beta_3$：减去在 $\beta_1$、$\beta_2$ 上的两个投影++`,
            R`++验证两两内积为 0，再各自单位化++`
          ],
          refs: [
            { src: "教材 p103", text: R`我们可以通过一些处理将一组线性无关向量 $\alpha_1,\alpha_2,\cdots,\alpha_n$ 转化成一组规范正交向量 $u_1,u_2,\cdots,u_n$，使得 $\mathrm{span}(u_1,\cdots,u_n)=\mathrm{span}(\alpha_1,\cdots,\alpha_n)$` },
            { src: "李永乐讲义 第5章 p134", text: R`那么 $\beta_1,\beta_2,\beta_3$ 两两正交，称为正交向量组。将其单位化……则 $\alpha_1,\alpha_2,\alpha_3$ 到 $\gamma_1,\gamma_2,\gamma_3$ 这一过程称为 Schmidt 正交规范化` }
          ]
        },
        think: R`先看有没有已经正交的：$[p_1,p_3]=0$，$[p_2,p_3]=0$，所以 $p_3$ 和前两个都正交，只有 $p_1,p_2$ 需要处理，最后 $p_3$ 直接单位化`,
        first: R`$\beta_1=p_1=(-1,1,0)^{\mathrm T}$，$[\beta_1,\beta_1]=2$`,
        steps: [
          R`++正交化 $p_2$++：$[p_2,\beta_1]=1$，$\beta_2=p_2-\frac12\beta_1=\left(-\frac12,-\frac12,1\right)^{\mathrm T}$，乘 2 记作 $(-1,-1,2)^{\mathrm T}$`,
          R`++处理 $p_3$++：$[p_3,\beta_1]=0$，$[p_3,\beta_2]=0$，投影都是 0，$\beta_3=p_3=(1,1,1)^{\mathrm T}$`,
          R`++单位化++：$u_1=\frac1{\sqrt2}(-1,1,0)^{\mathrm T}$，$u_2=\frac1{\sqrt6}(-1,-1,2)^{\mathrm T}$，$u_3=\frac1{\sqrt3}(1,1,1)^{\mathrm T}$（已用代码验算）`
        ],
        pitfall: R`!!减投影时用原来的 $\alpha_1$ 而不是 $\beta_1$!!（只有 $\beta_1=\alpha_1$ 这一项碰巧一样）；!!只单位化不正交化!!`,
        practice: R`教材 例3.21（p103–104）、练习题3.5 第1题（p108，答案：(1) $\frac1{\sqrt2}(1,1)^{\mathrm T},\frac1{\sqrt2}(1,-1)^{\mathrm T}$；(2) $\frac1{\sqrt3}(1,1,1)^{\mathrm T},\frac1{\sqrt2}(-1,0,1)^{\mathrm T},\frac1{\sqrt6}(1,-2,1)^{\mathrm T}$；(3) $\frac1{\sqrt3}(1,0,-1,1)^{\mathrm T},\frac1{\sqrt{15}}(1,-3,2,1)^{\mathrm T},\frac1{\sqrt{35}}(-1,3,3,4)^{\mathrm T}$）；严选题 第3章 例22（p28）`
      },
      {
        id: "t2", name: "判断正交矩阵、求正交矩阵里的未知元素", exam: "3/10", examNote: "正交矩阵小题和证明，与题型 4 合计",
        signal: R`问「下列哪个是（不是）正交矩阵」，或给出含字母的矩阵、已知它正交，求字母`,
        example: { q: R`下列矩阵中==不是==正交矩阵的是（　）　A. $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$　B. $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$　C. $\begin{pmatrix}0&1\\1&0\end{pmatrix}$　D. $\begin{pmatrix}1&-1\\1&1\end{pmatrix}$`, src: "教材 复习题3 第1(5)题（p112）" },
        idea: {
          key: R`==逐列查两件事：长度是不是 1、两两内积是不是 0==；求未知元素时就把这两件事列成方程。`,
          how: [
            R`++算每列（或每行）的长度，不是 1 的直接排除++`,
            R`++算列与列的内积，不为 0 的排除++`,
            R`++含字母时：先用已知完整的行或列定出长度条件，再用正交条件解出其余字母++`,
            R`++题目给了符号条件（如 $f>0$）时，用它从 $\pm$ 两个解里挑一个++`
          ],
          refs: [
            { src: "教材 定理3.7 p105", text: R`$n$ 阶方阵 $A$ 为正交矩阵当且仅当 $A$ 的列向量组 $A_1,A_2,\cdots,A_n$ 构成 $\mathbb R^n$ 的一组规范正交基` }
          ]
        },
        think: R`四个都是 2 阶，列正交好看；关键是长度。D 的第一列 $(1,1)^{\mathrm T}$ 长度是 $\sqrt2$`,
        first: R`逐个算列长度：A、B、C 的列都是 $\pm e_1,\pm e_2$，长度为 1`,
        steps: [
          R`++查 A、B、C++：列都是单位向量且两列内积为 0，都是正交矩阵`,
          R`++查 D++：两列内积 $1\cdot(-1)+1\cdot1=0$，正交；但长度 $\sqrt2\neq1$`,
          R`++结论++：选 D；$\frac1{\sqrt2}\begin{pmatrix}1&-1\\1&1\end{pmatrix}$ 才是正交矩阵`
        ],
        pitfall: R`!!只查两两正交、忘了查长度!!；!!行列式 $=\pm1$ 就以为是正交矩阵!!（$\begin{pmatrix}1&1\\0&1\end{pmatrix}$ 行列式为 1 但不正交）`,
        practice: R`教材 例3.23（p105）、复习题3 第1(5)题（p112）；2020 秋 A 卷 第7题：$\begin{pmatrix}\frac1{\sqrt2}&\frac1{\sqrt2}&a\\d&e&f\\b&\frac1{\sqrt2}&c\end{pmatrix}$ 正交且 $f>0$，求各元素（答案 $a=c=d=e=0$，$b=-\frac1{\sqrt2}$，$f=1$）`
      },
      {
        id: "t3", name: "正交变换保长度：求 ‖Qx‖、‖Aⁿα‖", exam: "5/10", examNote: "5–6 分填空，A 是正交矩阵的倍数",
        signal: R`求向量的范数，向量前面乘了一个==正交矩阵或 $A^{\mathrm T}A=kE$ 的矩阵==（如 $\begin{pmatrix}3&-4\\4&3\end{pmatrix}$）`,
        example: { q: R`设 $Q=\begin{pmatrix}-\frac1{\sqrt2}&-\frac1{\sqrt6}&\frac1{\sqrt3}\\\frac1{\sqrt2}&-\frac1{\sqrt6}&\frac1{\sqrt3}\\0&\frac2{\sqrt6}&\frac1{\sqrt3}\end{pmatrix}$，$x=\begin{pmatrix}1\\2\\2\end{pmatrix}$，则 $\|Qx\|=$ ____。`, src: "教材 复习题3 第2(2)题（p112）" },
        idea: {
          key: R`==先算 $A^{\mathrm T}A$==：等于 $E$ 时 $\|Ax\|=\|x\|$；等于 $kE$ 时 $\|Ax\|=\sqrt k\|x\|$，$\|A^n\alpha\|=(\sqrt k)^n\|\alpha\|$，不用把 $A^n\alpha$ 乘出来。`,
          how: [
            R`++算 $A^{\mathrm T}A$（2 阶时一眼看出列正交、列长相等）++`,
            R`++写出 $\|Ax\|^2=x^{\mathrm T}A^{\mathrm T}Ax=k\|x\|^2$++`,
            R`++有幂时逐次用：$\|A^n\alpha\|=(\sqrt k)^n\|\alpha\|$++`,
            R`++最后算 $\|\alpha\|$++`
          ],
          refs: [
            { src: "教材 定理3.8 p105", text: R`正交变换保持向量的长度不变……$\|y\|^2=y^{\mathrm T}y=(Px)^{\mathrm T}(Px)=x^{\mathrm T}P^{\mathrm T}Px=x^{\mathrm T}Ex=x^{\mathrm T}x=\|x\|^2$` }
          ]
        },
        think: R`$Q$ 的三列就是例3.24 的规范正交特征向量，$Q$ 是正交矩阵，长度不变，只要算 $\|x\|$`,
        first: R`确认 $Q^{\mathrm T}Q=E$（三列长度为 1、两两正交）`,
        steps: [
          R`++用保长度++：$\|Qx\|=\|x\|$`,
          R`++算长度++：$\|x\|=\sqrt{1+4+4}=3$`,
          R`++变式（期末常考）++：$A=\begin{pmatrix}3&-4\\4&3\end{pmatrix}$，$A^{\mathrm T}A=25E$，$\alpha=(3,4)^{\mathrm T}$，则 $\|A^3\alpha\|=5^3\cdot5=625$（已用代码验算）`
        ],
        pitfall: R`!!$A^{\mathrm T}A=25E$ 时写 $\|A\alpha\|=25\|\alpha\|$!!（应是 $\sqrt{25}=5$ 倍）；!!$\|A^3\alpha\|$ 只乘一次 5!!`,
        practice: R`复习题3 第2(2)题（p112）；期末原题：2023 春 A 第6题 $\|A^3x\|$（答 625）、2023 秋 A 第9题 $\|A^2\alpha\|$（答 125）、2025 秋 A 第4题（答 625）、2025 秋 B 第3题 $Q=\begin{pmatrix}5&-12\\12&5\end{pmatrix}$，$\alpha=(1,-1)^{\mathrm T}$，$\|Q^2\alpha\|$（答 $169\sqrt2$）`
      },
      {
        id: "t4", name: "证明正交矩阵的性质（|A+E| = 0、乘积正交、λ⁻¹ 也是特征值）", exam: "3/10", examNote: "6–8 分证明或小题",
        signal: R`条件里有「$A$ 是正交矩阵」，要证一个行列式为 0、某矩阵正交、或关于特征值的结论`,
        example: { q: R`设 $A$ 为 $n$ 阶正交阵，$E$ 是 $n$ 阶单位矩阵，证明：若行列式 $|A|=-1$，则行列式 $|A+E|=0$。`, src: "教材 练习题3.5 第5题（p108）" },
        idea: {
          key: R`==把 $E$ 换成 $A^{\mathrm T}A$（或 $AA^{\mathrm T}$）==，提出公因子后取行列式，用 $|A^{\mathrm T}|=|A|$、$|B^{\mathrm T}|=|B|$ 得到「$x=-x$」。`,
          how: [
            R`++写 $A+E=A+AA^{\mathrm T}$（或 $A^{\mathrm T}A+A$）++`,
            R`++提公因子：$A+AA^{\mathrm T}=A(E+A^{\mathrm T})=A(E+A)^{\mathrm T}$++`,
            R`++取行列式：$|A+E|=|A|\cdot|E+A|$++`,
            R`++代入 $|A|$ 的值，移项得结论++`
          ],
          refs: [
            { src: "教材 定义3.10 p104", text: R`由定义 3.10 可知，正交矩阵可逆，其逆矩阵就是它的转置，即：若 $A$ 正交，则 $A^{-1}=A^{\mathrm T}$` }
          ]
        },
        think: R`要证行列式为 0，常用手法是证 $D=-D$。正交矩阵的关键等式是 $AA^{\mathrm T}=E$，把 $E$ 换掉就能提出 $A$`,
        first: R`$|A+E|=|A+AA^{\mathrm T}|=|A(E+A^{\mathrm T})|$`,
        steps: [
          R`++提公因子++：$|A+E|=|A|\cdot|(E+A)^{\mathrm T}|=|A|\cdot|A+E|$`,
          R`++代入 $|A|=-1$++：$|A+E|=-|A+E|$`,
          R`++得结论++：$2|A+E|=0$，所以 $|A+E|=0$；等价于 $-1$ 是 $A$ 的特征值`
        ],
        pitfall: R`!!$|A+E|=|A|+|E|$!!（行列式没有加法公式）；!!$(E+A^{\mathrm T})$ 的行列式不会转!!（$|B^{\mathrm T}|=|B|$）`,
        practice: R`教材 练习题3.5 第4题（$AB$ 正交）、第6题（$\lambda^{-1}$ 也是特征值：$A^{-1}=A^{\mathrm T}$ 与 $A$ 特征值相同）（p108）；期末原题：2021 秋 A 第14题（3 阶正交阵 $|A|=1$，证 $|A-E|=0$）、2022.5 补考 第11题（正交阵保内积）`
      },
      {
        id: "t5", name: "用正交矩阵把实对称矩阵对角化", exam: "7/10", examNote: "12 分大题，对角化 / 求 Aⁿ / 正交对角化三选一；要求正交的 2/10",
        signal: R`给出==实对称矩阵==，要求「求正交矩阵 $Q$ 使 $Q^{\mathrm T}AQ$（或 $Q^{-1}AQ$）为对角矩阵」`,
        example: { q: R`用正交矩阵将对称矩阵 $A=\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}$ 相似对角化。`, src: "教材 例3.24（p106–108）" },
        idea: {
          key: R`==特征值 → 特征向量 → 重根的特征向量正交化 → 全部单位化 → 排成 $Q$==，$Q$ 的列顺序和 $\Lambda$ 的对角元顺序一致。`,
          how: [
            R`++解 $|A-\lambda E|=0$；行和相等时先把各列加到第一列提公因子++`,
            R`++每个特征值解 $(A-\lambda E)x=0$，写基础解系++`,
            R`++重根的特征向量施密特正交化（或直接挑正交的一组）++`,
            R`++全部单位化，排成 $Q$，写出 $Q^{\mathrm T}AQ=\Lambda$++`
          ],
          refs: [
            { src: "教材 p107", text: "考虑到格拉姆-施密特规范正交化法找规范正交基主要有两步：正交化和规范化，比较烦琐，因此在求特征向量时可有意选择正交的特征向量" },
            { src: "李永乐讲义 例5.26 评注 p156", text: R`(1) 求矩阵 A 的特征值. (2) 求矩阵 A 的特征向量. (3) 单位化，当特征值有重根时，可能还要 Schmidt 正交化. (4) 构造正交矩阵 P，得 $P^{-1}AP=\Lambda$（P 与 $\Lambda$ 次序要协调一致）` }
          ]
        },
        think: R`每行元素和都是 2，所以 $(1,1,1)^{\mathrm T}$ 是 $\lambda=2$ 的特征向量；迹为 0，另两个特征值和为 $-2$。$\lambda=-1$ 是二重根，它的两个特征向量要正交化`,
        first: R`$|A-\lambda E|$ 各列加到第一列，提出 $(2-\lambda)$，得 $|A-\lambda E|=(2-\lambda)(\lambda+1)^2$`,
        steps: [
          R`++求特征值++：$\lambda_1=\lambda_2=-1$，$\lambda_3=2$`,
          R`++求 $\lambda=-1$ 的特征向量++：$A+E$ 三行都是 $(1,1,1)$，解 $x_1+x_2+x_3=0$；==直接挑正交的两个==：$q_1=(-2,1,1)^{\mathrm T}$，$q_2=(0,1,-1)^{\mathrm T}$`,
          R`++求 $\lambda=2$ 的特征向量++：$q_3=(1,1,1)^{\mathrm T}$，和 $q_1,q_2$ 自动正交`,
          R`++单位化并排成 $Q$++：$Q=\begin{pmatrix}-\frac2{\sqrt6}&0&\frac1{\sqrt3}\\\frac1{\sqrt6}&\frac1{\sqrt2}&\frac1{\sqrt3}\\\frac1{\sqrt6}&-\frac1{\sqrt2}&\frac1{\sqrt3}\end{pmatrix}$，$Q^{\mathrm T}AQ=\mathrm{diag}(-1,-1,2)$（已用代码验算）`
        ],
        pitfall: R`!!重根的两个特征向量 $(-1,1,0)^{\mathrm T},(-1,0,1)^{\mathrm T}$ 只单位化不正交化!!，排出来的 $Q$ 不是正交矩阵；!!$Q$ 的列顺序和 $\Lambda$ 的对角元顺序不对应!!`,
        practice: R`教材 练习题3.5 第2题（p108，答案特征值 $1,1,4$，$A^5=\begin{pmatrix}342&341&341\\341&342&341\\341&341&342\end{pmatrix}$）；严选题 第5章 自测第12题（p57）；期末原题：2023 秋 A 第14题 $\begin{pmatrix}4&2&2\\2&4&-2\\2&-2&4\end{pmatrix}$（特征值 $6,6,0$）、2025 秋 B 第14题`
      },
      {
        id: "t6", name: "已知 Q 的一列（一个特征向量），求参数和正交矩阵",
        signal: R`实对称矩阵里有参数，题目给出正交矩阵 $Q$ 的==某一列==或某个特征向量`,
        example: { q: R`设 $A=\begin{pmatrix}0&-1&4\\-1&3&a\\4&a&0\end{pmatrix}$，设正交阵 $Q$ 使得 $Q^{\mathrm T}AQ$ 为对角阵，若 $Q$ 的第一列为 $\frac1{\sqrt6}(1,2,1)^{\mathrm T}$，求 $a,Q$。`, src: "教材 复习题3 第3(6)题（p113）" },
        idea: {
          key: R`==$Q$ 的列就是特征向量==：代入 $A\xi=\lambda\xi$ 解出参数和对应的特征值，然后照正交对角化做完。`,
          how: [
            R`++令 $\xi$ 为给出的列（去掉系数），写 $A\xi=\lambda\xi$++`,
            R`++比较三个分量，解出 $\lambda$ 和参数++`,
            R`++求其余特征值（迹、行列式或特征多项式）和特征向量++`,
            R`++单位化，第一列放给出的那列，排成 $Q$++`
          ],
          refs: [
            { src: "教材 定理3.9 p106", text: R`矩阵 $Q$ 的列向量组是 $A$ 的分别对应于 $\lambda_1,\cdots,\lambda_n$ 的规范正交特征向量组` }
          ]
        },
        think: R`$Q$ 的第一列是特征向量，所以 $A(1,2,1)^{\mathrm T}$ 必须是 $(1,2,1)^{\mathrm T}$ 的倍数，第一个分量就能定出特征值`,
        first: R`$A(1,2,1)^{\mathrm T}=(2,\ 5+a,\ 4+2a)^{\mathrm T}=\lambda(1,2,1)^{\mathrm T}$`,
        steps: [
          R`++定参数++：第一个分量 $\lambda=2$；第二个 $5+a=4\Rightarrow a=-1$；第三个 $4+2a=2$ 一致`,
          R`++求其余特征值++：$|A-\lambda E|=-(\lambda-2)(\lambda-5)(\lambda+4)$，特征值 $2,5,-4$`,
          R`++求特征向量++：$\lambda=5$ 得 $(1,-1,1)^{\mathrm T}$，$\lambda=-4$ 得 $(-1,0,1)^{\mathrm T}$，三个特征值不同，自动正交`,
          R`++写 $Q$++：$Q=\begin{pmatrix}\frac1{\sqrt6}&\frac1{\sqrt3}&-\frac1{\sqrt2}\\\frac2{\sqrt6}&-\frac1{\sqrt3}&0\\\frac1{\sqrt6}&\frac1{\sqrt3}&\frac1{\sqrt2}\end{pmatrix}$，$Q^{\mathrm T}AQ=\mathrm{diag}(2,5,-4)$（已用代码验算）`
        ],
        pitfall: R`!!把第一列直接当成 $\lambda$ 已知去解 $|A-\lambda E|=0$!!（参数还没定）；!!写 $Q$ 时第一列换了位置!!（题目指定了第一列）`,
        practice: R`复习题3 第3(6)题（p113）；严选题 第5章 例20（p54，先由 $r(A)=2$ 定参数再正交对角化）`
      },
      {
        id: "t7", name: "实对称矩阵 A² = O（或 A³ + A = O），证 A = O",
        signal: R`条件是==实对称矩阵==满足一个多项式等式，结论是 $A=O$ 或求 $A$`,
        example: { q: R`设 $A$ 是实对称矩阵，证明：若 $A^2=O$，则 $A=O$。`, src: "教材 练习题3.5 第3题（p108）" },
        idea: {
          key: R`两条路：==$A^2=A^{\mathrm T}A$，看对角元==（$\mathrm{tr}(A^{\mathrm T}A)=\sum a_{ij}^2$）；或==正交对角化==，特征值满足多项式，实根只能是 0，$A=Q\cdot O\cdot Q^{\mathrm T}=O$。`,
          how: [
            R`++用对称性把 $A^2$ 写成 $A^{\mathrm T}A$++`,
            R`++看 $A^{\mathrm T}A$ 的第 $(i,i)$ 元：$\sum_k a_{ki}^2=0$++`,
            R`++实数平方和为 0，每个 $a_{ki}=0$，得 $A=O$++`,
            R`++（另一法）$A=Q\Lambda Q^{\mathrm T}$，由 $\lambda^2=0$ 得 $\Lambda=O$++`
          ],
          refs: [
            { src: "教材 定理3.9 p106", text: R`若 $A$ 为 $n$ 阶实对称矩阵，则存在正交矩阵 $Q$ 使得 $Q^{\mathrm T}AQ=Q^{-1}AQ=\mathrm{diag}(\lambda_1,\cdots,\lambda_n)$` },
            { src: "李永乐讲义 例5.25 p155", text: R`因为 A 是实对称矩阵，知 $A\sim\Lambda$，且 $\Lambda$ 由 A 的特征值所构成，根据秩 $r(A)=r(\Lambda)$……` }
          ]
        },
        think: R`不对称时结论不成立（$\begin{pmatrix}0&1\\0&0\end{pmatrix}^2=O$），所以证明一定要用「实」和「对称」`,
        first: R`$A^{\mathrm T}=A$，所以 $O=A^2=A^{\mathrm T}A$`,
        steps: [
          R`++看对角元++：$A^{\mathrm T}A$ 的第 $(i,i)$ 元是 $a_{1i}^2+a_{2i}^2+\cdots+a_{ni}^2=0$`,
          R`++用实数++：每个 $a_{ki}$ 都是实数，平方和为 0 只能全为 0`,
          R`++得结论++：$A$ 的每一列都是零向量，$A=O$`
        ],
        pitfall: R`!!由 $A^2=O$ 直接说 $A=O$!!（一般矩阵不成立，要用实对称）；!!只证出特征值全为 0 就停!!（还要用「能对角化」才得 $A=O$）`,
        practice: R`教材 练习题3.5 第3题（p108）；李永乐讲义 例5.25（p155）；期末原题：2025 秋 B 第16题（实对称 $A^3+A=O$，证 $A=O$）`
      },
      {
        id: "t8", name: "研 · 实对称矩阵：用正交性求其余特征向量，反求 A",
        signal: R`实对称矩阵只给了==特征值和部分特征向量==，求其余特征向量、求 $A$ 或 $A^n$`,
        example: { q: R`设三阶实对称矩阵 $A$ 的特征值是 $1,2,3$；矩阵 $A$ 的属于特征值 $1,2$ 的特征向量分别是 $\alpha_1=(-1,-1,1)^{\mathrm T}$，$\alpha_2=(1,-2,-1)^{\mathrm T}$。(1) 求 $A$ 的属于特征值 3 的特征向量；(2) 求矩阵 $A$。`, src: "严选题 第5章 自测练习 第31题（p62）" },
        idea: {
          key: R`==缺的特征向量和已知的特征向量正交==：解 $\alpha_1^{\mathrm T}x=0,\alpha_2^{\mathrm T}x=0$；再用 ==$A=P\Lambda P^{-1}$==（或单位化后 $A=Q\Lambda Q^{\mathrm T}$）。`,
          how: [
            R`++列方程：未知特征向量和已知的各特征向量内积为 0++`,
            R`++解出基础解系（3 阶时也可用叉乘直接写）++`,
            R`++令 $P=(\alpha_1,\alpha_2,\alpha_3)$，$A=P\Lambda P^{-1}$++`,
            R`++单位化成 $Q$ 时可免去求逆：$A=Q\Lambda Q^{\mathrm T}$++`
          ],
          refs: [
            { src: "李永乐讲义 例5.27 评注 p157", text: "要会用正交来求特征向量. 如果实对称矩阵 A 有 3 个不同的特征值，若知道两个特征向量，就可求出第三个特征向量. 若特征值有重根，那么知道那个单根的特征向量就可求出重根的所有特征向量" }
          ]
        },
        think: R`三个特征值不同，$\alpha_3$ 必须同时和 $\alpha_1$、$\alpha_2$ 正交，两个方程三个未知数，正好一维`,
        first: R`设 $\alpha_3=(x_1,x_2,x_3)^{\mathrm T}$，$-x_1-x_2+x_3=0$，$x_1-2x_2-x_3=0$`,
        steps: [
          R`++解方程组++：相加得 $-3x_2=0$，$x_2=0$，$x_3=x_1$；取 $\alpha_3=(1,0,1)^{\mathrm T}$，全部特征向量 $k(1,0,1)^{\mathrm T}$，$k\neq0$`,
          R`++写 $P$ 和 $\Lambda$++：$P=(\alpha_1,\alpha_2,\alpha_3)$，$\Lambda=\mathrm{diag}(1,2,3)$`,
          R`++求 $A$++：$A=P\Lambda P^{-1}=\frac16\begin{pmatrix}13&-2&5\\-2&10&2\\5&2&13\end{pmatrix}$（已用代码验算）`
        ],
        pitfall: R`!!特征值有重根时，只解出一个正交向量就停!!（重根要两个线性无关的）；!!$A=P^{-1}\Lambda P$!!（顺序反了）`,
        practice: R`严选题 第5章 例18（p54）、自测第11题（p57）；李永乐讲义 例5.27（p156–157）、练习题严选 解答第(1)题（p158，求 $A^3$，答案 p160：$\begin{pmatrix}-\frac72&0&-\frac92\\0&1&0\\-\frac92&0&-\frac72\end{pmatrix}$）`
      },
      {
        id: "t9", name: "研 · 含参实对称矩阵：先定参数，再正交对角化",
        signal: R`实对称矩阵含参数，附加条件是「特征值有重根」「$r(A)=2$」「$Ax=\beta$ 有无穷多解」等`,
        example: { q: R`设 $A=\begin{pmatrix}3&-2&-4\\-2&a&-2\\-4&-2&3\end{pmatrix}$ 的特征值有重根。(1) 求 $a$ 的值；(2) 求正交矩阵 $Q$，使 $Q^{\mathrm T}AQ=\Lambda$。`, src: "李永乐讲义 第5章 例5.26（p155–156）" },
        idea: {
          key: R`==先用附加条件定参数==（重根：分别设已知因子是重根、另一个二次因子是重根两种情况），再照正交对角化的步骤做；重根的特征向量要正交化。`,
          how: [
            R`++化简特征多项式，先提出一个不含参数的因子++`,
            R`++分「该因子是重根」「剩下二次式有重根」两种情况解参数，舍去无实解的++`,
            R`++参数代回，求特征值和特征向量++`,
            R`++重根的特征向量施密特正交化，全部单位化，排成 $Q$++`
          ],
          refs: [
            { src: "李永乐讲义 例5.26 评注 p156", text: "这一类题目在考场上往往要先处理一些未知的参数" }
          ]
        },
        think: R`第一行减第三行能消出 $(\lambda-7)$ 这个公因子，剩下的二次式含 $a$`,
        first: R`$|\lambda E-A|=(\lambda-7)[\lambda^2+(1-a)\lambda-a-8]$`,
        steps: [
          R`++分情况定 $a$++：$\lambda=7$ 是重根时 $49+7(1-a)-a-8=0$，$a=6$；二次式有重根时 $(1-a)^2+4(a+8)=0$ 无实根。所以 $a=6$`,
          R`++求特征值++：$(\lambda-7)^2(\lambda+2)$，$\lambda_1=\lambda_2=7$，$\lambda_3=-2$`,
          R`++求特征向量++：$\lambda=7$：$\alpha_1=(-1,2,0)^{\mathrm T}$，$\alpha_2=(-1,0,1)^{\mathrm T}$；$\lambda=-2$：$\alpha_3=(2,1,2)^{\mathrm T}$`,
          R`++正交化 $\alpha_1,\alpha_2$++：$\beta_2=\alpha_2-\frac15\alpha_1=\frac15(-4,-2,5)^{\mathrm T}$`,
          R`++单位化排成 $Q$++：$Q=\begin{pmatrix}-\frac1{\sqrt5}&-\frac4{3\sqrt5}&\frac23\\\frac2{\sqrt5}&-\frac2{3\sqrt5}&\frac13\\0&\frac{\sqrt5}3&\frac23\end{pmatrix}$，$Q^{\mathrm T}AQ=\mathrm{diag}(7,7,-2)$（已用代码验算）`
        ],
        pitfall: R`!!只考虑「已知因子是重根」一种情况!!；!!$\lambda=7$ 的两个特征向量没正交化!!`,
        practice: R`李永乐讲义 练习题严选 解答第(3)题（p158，答案 p161：$a=2$，$Q^{-1}AQ=\mathrm{diag}(2,2,8)$）；严选题 第5章 自测第32题（p62）`
      }
    ],

    pitfalls: [
      { id: "e1", wrong: R`重根的几个特征向量只单位化，就排成 $Q$`, why: R`同一特征值的特征向量不一定正交，单位化不会让它们变正交，$Q^{\mathrm T}Q\neq E$`, right: R`重根的特征向量先施密特正交化（或直接挑正交的一组），再单位化`, test: R`$(-1,1,0)^{\mathrm T}$ 和 $(-1,0,1)^{\mathrm T}$ 单位化后内积是多少？`, ans: R`$\frac1{\sqrt2}\cdot\frac1{\sqrt2}\cdot1=\frac12\neq0$，不正交`, link: "题型 5" },
      { id: "e2", wrong: R`正交矩阵只要求列向量两两正交`, why: R`定义是 $Q^{\mathrm T}Q=E$，对角元要求每列长度为 1`, right: R`两两正交 + 每列都是单位向量`, test: R`$\begin{pmatrix}1&-1\\1&1\end{pmatrix}$ 是正交矩阵吗？`, ans: R`不是，$Q^{\mathrm T}Q=2E$；乘 $\frac1{\sqrt2}$ 后才是`, link: "题型 2" },
      { id: "e3", wrong: R`施密特第三步写成 $\beta_3=\alpha_3-\frac{[\alpha_3,\alpha_1]}{\|\alpha_1\|^2}\alpha_1-\frac{[\alpha_3,\alpha_2]}{\|\alpha_2\|^2}\alpha_2$（教材 p103 第 (3) 步后半个等号就是这样印的）`, why: R`投影要投到==已经正交化的== $\beta_1,\beta_2$ 上；$\alpha_1,\alpha_2$ 不正交时，减掉两个投影后的向量和它们不垂直`, right: R`$\beta_3=\alpha_3-\frac{[\alpha_3,\beta_1]}{[\beta_1,\beta_1]}\beta_1-\frac{[\alpha_3,\beta_2]}{[\beta_2,\beta_2]}\beta_2$`, test: R`$\alpha_1=(1,0,0)^{\mathrm T}$，$\alpha_2=(1,1,0)^{\mathrm T}$，$\alpha_3=(1,1,1)^{\mathrm T}$，按错误公式算出的 $\beta_3$ 和 $\alpha_1$ 正交吗？`, ans: R`错误公式得 $\alpha_3-\alpha_1-\alpha_2=(-1,0,1)^{\mathrm T}$，和 $\alpha_1$ 的内积是 $-1$，不正交；正确结果是 $(0,0,1)^{\mathrm T}$（例3.21）`, link: "知识点 格拉姆-施密特规范正交化" },
      { id: "e4", wrong: R`正交矩阵的行列式等于 1`, why: R`只能推出 $|A|^2=1$`, right: R`$|A|=\pm1$；$\begin{pmatrix}1&0\\0&-1\end{pmatrix}$ 是正交矩阵，行列式为 $-1$`, test: R`复习题3 第1(4)题：「$A$ 正交」下列说法不正确的是 A. $|A|=1$　B. $A$ 可逆　C. 列向量相互正交　D. 行向量相互正交`, ans: R`A`, link: "知识点 正交矩阵的性质" },
      { id: "e5", wrong: R`$A^{\mathrm T}A=25E$，所以 $\|A\alpha\|=25\|\alpha\|$`, why: R`$\|A\alpha\|^2=\alpha^{\mathrm T}A^{\mathrm T}A\alpha=25\|\alpha\|^2$，开方才是长度`, right: R`$\|A\alpha\|=5\|\alpha\|$，$\|A^n\alpha\|=5^n\|\alpha\|$`, test: R`$A=\begin{pmatrix}3&-4\\4&3\end{pmatrix}$，$\alpha=(3,4)^{\mathrm T}$，$\|A^2\alpha\|=$？`, ans: R`$25\cdot5=125$（2023 秋 A 卷第9题）`, link: "题型 3" },
      { id: "e6", wrong: R`$Q$ 按 $(\lambda=2$ 的特征向量, $\lambda=-1$ 的, $\lambda=-1$ 的$)$ 排，却写 $Q^{\mathrm T}AQ=\mathrm{diag}(-1,-1,2)$`, why: R`$AQ=Q\Lambda$ 逐列比较：$Q$ 的第 $i$ 列对应 $\Lambda$ 的第 $i$ 个对角元`, right: R`$Q$ 的列顺序是什么，$\Lambda$ 的对角元就按同样顺序写`, test: R`$Q=(q_3,q_1,q_2)$，其中 $Aq_3=2q_3$，$Aq_1=-q_1$，$Aq_2=-q_2$，$Q^{\mathrm T}AQ=$？`, ans: R`$\mathrm{diag}(2,-1,-1)$`, link: "知识点 正交对角化的步骤" },
      { id: "e7", wrong: R`内积 $[\alpha,\beta]$ 写成 $\alpha\beta^{\mathrm T}$`, why: R`$\alpha\beta^{\mathrm T}$ 是 $n\times n$ 矩阵；内积是数 $\alpha^{\mathrm T}\beta$`, right: R`$[\alpha,\beta]=\alpha^{\mathrm T}\beta=\beta^{\mathrm T}\alpha$`, test: R`$\alpha=(1,2)^{\mathrm T}$，$\beta=(3,4)^{\mathrm T}$，$\alpha^{\mathrm T}\beta$ 和 $\alpha\beta^{\mathrm T}$ 各是什么？`, ans: R`$\alpha^{\mathrm T}\beta=11$；$\alpha\beta^{\mathrm T}=\begin{pmatrix}3&4\\6&8\end{pmatrix}$`, link: "知识点 向量的内积" },
      { id: "e8", wrong: R`不对称的矩阵也能用施密特把特征向量正交化，得到正交矩阵 $Q$ 使 $Q^{-1}AQ=\Lambda$`, why: R`施密特把不同特征值的特征向量混在一起后，新向量一般不再是特征向量；能正交对角化的实矩阵恰好是实对称矩阵（$A=Q\Lambda Q^{\mathrm T}$ 必对称）`, right: R`只有实对称矩阵才谈正交对角化；一般矩阵只求可逆矩阵 $P$`, test: R`$A=\begin{pmatrix}1&1\\0&2\end{pmatrix}$ 的特征向量 $(1,0)^{\mathrm T},(1,1)^{\mathrm T}$ 正交化后，$(0,1)^{\mathrm T}$ 还是特征向量吗？`, ans: R`$A(0,1)^{\mathrm T}=(1,2)^{\mathrm T}$，不是 $(0,1)^{\mathrm T}$ 的倍数，不是特征向量`, link: "知识点 实对称矩阵可以正交相似对角化" },
      { id: "e9", wrong: R`正交矩阵的特征值都是 $\pm1$`, why: R`只是==实==特征值满足 $|\lambda|=1$；旋转矩阵 $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ 的特征值是 $\pm\mathrm i$`, right: R`实特征值只能是 $\pm1$；$\lambda$ 是特征值时 $\frac1\lambda$ 也是（练习题3.5 第6题）`, test: R`$\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$（$0<\theta<\pi$）有实特征值吗？`, ans: R`没有：特征方程 $\lambda^2-2\cos\theta\,\lambda+1=0$ 的判别式 $4\cos^2\theta-4<0$`, link: "知识点 正交矩阵的性质" }
    ]
  });
})();
