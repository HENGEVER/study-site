/*
类型: 题型
标题: 线性代数 第3章 第1节 基变换和坐标变换 —— 知识点和题型梳理
科目: 线性代数
写入者: 线性代数科目项目
创建日期: 2026-12-15
状态: 完成

页码一律是印刷页。教材 = 学校教材《线性代数》（第2版）第3章 3.1 节 p82–86（2026-12-15 恆拍照，照片为准）；
李永乐讲义 = 李永乐《线性代数辅导讲义》（提高版）第3章「向量空间」部分，页码 = 转换稿页尾标记减 1（纸质书页码）；
期末真题 = 江南大学线性代数 I 期末卷 2020 后 10 份（Drive 知识库/线性代数/江南期末真题/ 的转写稿）。
题型卡主体用教材例题和练习题，李永乐讲义补教材没有的题型（标「研」、level「拔高」）。
期末高频：过渡矩阵小题 8/10（2020秋A、2021秋A、2022.5补考、2022秋补考B、2023春A、2023秋A、2025秋A、2025秋B），求坐标小题 2/10（2020秋A、2022秋补考B）。
所有数字答案已用代码（sympy）验算。教材 p82 正文把 α 在基 v1,v2 下的坐标印成 (3,1)，p84 验证得 (3,−1)，以 (3,−1) 为准。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "3.1",
    chapter: 3,
    title: "基变换和坐标变换",
    pages: "教材 p82–86",
    sources: ["教材 3.1 p82–86（例3.1–3.3、定义3.1、定理3.1、练习题3.1）", "李永乐讲义 第3章 向量空间：定义3.10、定理3.11–3.12（p90）、例3.24–3.27（p90–92）", "江南期末真题 2020 后 10 份：过渡矩阵填空 8/10、求坐标填空 2/10"],
    updated: "2026-12-15",

    framework: {
      main: R`同一个向量换一组基，坐标就跟着变。==过渡矩阵 $P$ 记录「新基用旧基怎么表示」==：$(\beta_1,\cdots,\beta_r)=(\alpha_1,\cdots,\alpha_r)P$，$P$ 的第 $j$ 列是 $\beta_j$ 在旧基下的坐标；坐标反着变：$x=Py$，$y=P^{-1}x$。在 $\mathbf R^n$ 里求 $P$ 就是解矩阵方程 $(\alpha)P=(\beta)$——对 $(\alpha\mid\beta)$ 做初等行变换。期末几乎每年一道 5 分填空。`,
      nodes: [
        { id: "BAS", go: "p1", col: 0, row: 0, kind: "build", label: "基与坐标", sub: "换基，坐标就变" },
        { id: "CRD", go: "p2", col: 1, row: 0, kind: "func", label: "求坐标", sub: R`解 $(\alpha_1,\cdots,\alpha_r)x=\alpha$` },
        { id: "TRN", go: "p3", col: 0, row: 1, kind: "build", label: "过渡矩阵", sub: R`$(\beta)=(\alpha)P$，按列写` },
        { id: "INV", go: "p4", col: 1, row: 1, kind: "prop", label: "P 可逆", sub: R`反向是 $P^{-1}$` },
        { id: "FML", go: "p5", col: 2, row: 1, kind: "func", label: "坐标变换公式", sub: R`$x=Py,\ y=P^{-1}x$` },
        { id: "ROW", go: "p6", col: 0, row: 2, kind: "map", label: "行变换求 P", sub: R`$(\alpha\mid\beta)\to(E\mid P)$` },
        { id: "STD", go: "p7", col: 1, row: 2, kind: "map", label: "经标准基中转", sub: R`$P=P_{e\alpha}^{-1}P_{e\beta}$` },
        { id: "CHN", go: "p8", col: 2, row: 2, kind: "prop", label: "传递与反向", sub: R`$\alpha\to\beta\to\gamma$：$PQ$` }
      ],
      edges: [
        { from: "BAS", to: "CRD", label: "坐标 = 方程组的解" },
        { from: "BAS", to: "TRN", label: "两组基之间" },
        { from: "TRN", to: "INV", label: "两组基互相表示" },
        { from: "TRN", to: "FML", label: "代入向量" },
        { from: "TRN", to: "ROW", label: "解矩阵方程" },
        { from: "ROW", to: "STD", label: "另一种算法" },
        { from: "INV", to: "CHN", label: "推广" }
      ],
      keys: [
        { q: R`从基 $\alpha_1,\cdots,\alpha_r$ 到基 $\beta_1,\cdots,\beta_r$ 的过渡矩阵怎么定义？它的列是什么？`, a: R`$(\beta_1,\cdots,\beta_r)=(\alpha_1,\cdots,\alpha_r)P$；==$P$ 的第 $j$ 列是 $\beta_j$ 在基 $\alpha$ 下的坐标==，旧基写在左边（定义3.1 p83；李永乐讲义 定义3.10 p90）。` },
        { q: R`坐标变换公式是什么？哪边乘 $P$？`, a: R`$x$、$y$ 分别是同一向量在旧基 $\alpha$、新基 $\beta$ 下的坐标，则 ==$x=Py$，$y=P^{-1}x$==：基右乘 $P$ 变新基，坐标却是旧坐标 = $P$ × 新坐标（定理3.1 p83–84；李永乐讲义 定理3.12 p90）。` },
        { q: R`在 $\mathbf R^n$ 中怎么算过渡矩阵？`, a: R`$P=(\alpha_1,\cdots,\alpha_n)^{-1}(\beta_1,\cdots,\beta_n)$：对 $(\alpha_1,\cdots,\alpha_n\mid\beta_1,\cdots,\beta_n)$ 做初等行变换化成 $(E\mid P)$；或经标准基中转 $P=P_{e\alpha}^{-1}P_{e\beta}$（例3.2 p84–85）。` },
        { q: R`向量在一组基下的坐标怎么求？`, a: R`设 $\alpha=x_1\alpha_1+\cdots+x_r\alpha_r$，就是解线性方程组 $(\alpha_1,\cdots,\alpha_r)x=\alpha$：对 $(\alpha_1,\cdots,\alpha_r\mid\alpha)$ 行变换，最后一列就是坐标（例3.1 p82、例3.3 p85–86）。` }
      ]
    },

    points: [
      {
        group: "一、基与坐标",
        items: [
          {
            id: "p1", kind: "定义", name: "向量在一组基下的坐标", page: "教材 p82",
            body: R`设 $\alpha_1,\cdots,\alpha_r$ 是向量空间 $V$ 的一组基，$\alpha\in V$ 写成 $\alpha=x_1\alpha_1+\cdots+x_r\alpha_r$，则 $(x_1,\cdots,x_r)^{\mathrm T}$ 叫 $\alpha$ 在这组基下的==坐标==。基线性无关，所以坐标==唯一==；但==同一个向量在不同基下坐标不同==。`,
            notes: [
              R`例3.1：$\alpha=\begin{pmatrix}2\\3\end{pmatrix}=2e_1+3e_2=2u_1+u_2=3v_1-v_2$，其中 $u_1=\begin{pmatrix}1\\1\end{pmatrix},u_2=\begin{pmatrix}0\\1\end{pmatrix}$，$v_1=\begin{pmatrix}1\\1\end{pmatrix},v_2=\begin{pmatrix}1\\0\end{pmatrix}$，三组基下坐标分别是 $(2,3)$、$(2,1)$、$(3,-1)$（p82 正文印成 $(3,1)$，p84 用公式验证得 $(3,-1)$，以后者为准）`,
              R`基是==有序==的：$v_1,v_2$ 换成 $v_2,v_1$，坐标也要换顺序，过渡矩阵的列跟着换`
            ],
            quiz: R`$\alpha=(2,3)^{\mathrm T}$ 在基 $v_1=(1,1)^{\mathrm T},v_2=(1,0)^{\mathrm T}$ 下的坐标是多少？怎么验算？`
          },
          {
            id: "p2", kind: "方法", name: "求坐标就是解方程组", page: "教材 p82、p85–86",
            body: R`$\alpha=(\alpha_1,\cdots,\alpha_r)x$ 是以 $x$ 为未知量的线性方程组：对增广矩阵 ==$(\alpha_1,\cdots,\alpha_r\mid\alpha)$ 做初等行变换==化成行最简形，最后一列就是坐标。标准基 $e_1,\cdots,e_n$ 下的坐标就是向量自己的分量。`,
            notes: [
              R`$V$ 是 $\mathbf R^4$ 的 3 维子空间时（例3.3），$(\alpha_1,\alpha_2,\alpha_3)$ 是 $4\times3$ 矩阵，没有逆矩阵，只能解方程组；行最简形多出的全零行不影响（p85–86）`
            ],
            quiz: R`$\mathbf R^4$ 的子空间里有 3 个基向量，求坐标时能不能写 $x=(\alpha_1,\alpha_2,\alpha_3)^{-1}\alpha$？为什么？`
          }
        ]
      },
      {
        group: "二、过渡矩阵和坐标变换公式",
        items: [
          {
            id: "p3", kind: "定义", name: "过渡矩阵", page: "教材 p83",
            body: R`$\alpha_1,\cdots,\alpha_r$ 和 $\beta_1,\cdots,\beta_r$ 是 $V$ 的两组基，$\beta_j=p_{1j}\alpha_1+p_{2j}\alpha_2+\cdots+p_{rj}\alpha_r$，即 ==$(\beta_1,\cdots,\beta_r)=(\alpha_1,\cdots,\alpha_r)P$==，称 $P=(p_{ij})$ 为==从基 $\alpha$ 到基 $\beta$ 的过渡矩阵==。$P$ 的==第 $j$ 列是 $\beta_j$ 在基 $\alpha$ 下的坐标==。`,
            notes: [
              R`「从 $\alpha$ 到 $\beta$」：$\alpha$ 是旧基，写在等式右边、$P$ 的左边；$\beta$ 是新基（p83）`,
              R`$\beta_j$ 的系数要竖着排成第 $j$ 列；横着排得到的是 $P^{\mathrm T}$（李永乐讲义 式(3.1)(3.2) p90）`
            ],
            quiz: R`$\beta_1=2\alpha_1-\alpha_2$，$\beta_2=3\alpha_1-2\alpha_2$，从 $\alpha$ 到 $\beta$ 的过渡矩阵是什么？`
          },
          {
            id: "p4", kind: "结论", name: "过渡矩阵可逆", page: "教材 p83",
            body: R`过渡矩阵 $P$ ==一定可逆==。由 $(\beta)=(\alpha)P$ 得 $(\alpha)=(\beta)P^{-1}$，所以==从基 $\beta$ 到基 $\alpha$ 的过渡矩阵是 $P^{-1}$==。`,
            notes: [
              R`可逆的理由：两组基可以互相线性表示，$\beta_1,\cdots,\beta_r$ 线性无关，所以 $P$ 的列线性无关（李永乐讲义 定理3.11 p90）`
            ],
            quiz: R`从基 $\alpha$ 到基 $\beta$ 的过渡矩阵是 $P$，那么从 $\beta$ 到 $\alpha$ 的过渡矩阵是什么？`
          },
          {
            id: "p5", kind: "定理", name: "坐标变换公式", page: "教材 p83–84（定理3.1）",
            body: R`$P$ 是从基 $\alpha$ 到基 $\beta$ 的过渡矩阵，向量 $\alpha$ 在两组基下的坐标分别是 $x$、$y$，则 ==$y=P^{-1}x$==，等价地 ==$x=Py$==。`,
            notes: [
              R`证明一行：$\alpha=(\beta)y=(\alpha)Py$，又 $\alpha=(\alpha)x$，基线性无关，坐标唯一，所以 $x=Py$（p83–84）`,
              R`方向口诀：==基右乘 $P$ 变新基；旧坐标 = $P$ × 新坐标==。基和坐标的变化方向相反（李永乐讲义 定理3.12 p90 写作 $x=Cy$）`
            ],
            quiz: R`已知旧坐标 $x$ 和过渡矩阵 $P$，求新坐标 $y$ 用哪个式子？`
          }
        ]
      },
      {
        group: "三、求过渡矩阵的方法",
        items: [
          {
            id: "p6", kind: "方法", name: "定义法：对 (α|β) 做行变换", page: "教材 p84（例3.2 方法1）",
            body: R`$(\beta)=(\alpha)P\Rightarrow P=(\alpha_1,\cdots,\alpha_n)^{-1}(\beta_1,\cdots,\beta_n)$。不用先求逆：对 ==$(\alpha_1,\cdots,\alpha_n\mid\beta_1,\cdots,\beta_n)$ 做初等行变换化成 $(E\mid P)$==，右半块就是 $P$。`,
            notes: [
              R`子空间情形 $(\alpha)$ 不是方阵：例3.3 对 $(B\mid A)$ 行变换化行最简形，去掉零行后右边就是要求的矩阵（p85）`
            ],
            quiz: R`求从基 $\alpha$ 到基 $\beta$ 的过渡矩阵，增广矩阵左边放哪组基？`
          },
          {
            id: "p7", kind: "方法", name: "经标准基中转", page: "教材 p84–85（例3.2 方法2）",
            body: R`在 $\mathbf R^n$ 中，==从标准基到一组基的过渡矩阵就是把这组基按列排成的矩阵==：$(\alpha)=(e)P_{e\alpha}$，$(\beta)=(e)P_{e\beta}$。于是 $(\beta)=(\alpha)P_{e\alpha}^{-1}P_{e\beta}$，==$P=P_{e\alpha}^{-1}P_{e\beta}$==。`,
            notes: [
              R`例3.1（续）：$P_{eu}=\begin{pmatrix}1&0\\1&1\end{pmatrix}$，$P_{ev}=\begin{pmatrix}1&1\\1&0\end{pmatrix}$，从 $u$ 到 $v$ 的过渡矩阵 $P_{eu}^{-1}P_{ev}=\begin{pmatrix}1&1\\0&-1\end{pmatrix}$（p84–85）`
            ],
            quiz: R`$\mathbf R^2$ 中从标准基到基 $u_1=(1,1)^{\mathrm T},u_2=(0,1)^{\mathrm T}$ 的过渡矩阵是什么？`
          },
          {
            id: "p8", kind: "结论", name: "过渡矩阵的传递与反向", page: "由定义3.1 推出（p83）",
            body: R`从 $\alpha$ 到 $\beta$ 是 $P$，从 $\beta$ 到 $\gamma$ 是 $Q$，则 $(\gamma)=(\beta)Q=(\alpha)PQ$，==从 $\alpha$ 到 $\gamma$ 是 $PQ$==（按「先 $P$ 后 $Q$」从左往右乘）；反向取逆。`,
            notes: [
              R`经标准基中转就是传递的特例：$\alpha\to e$ 是 $P_{e\alpha}^{-1}$，$e\to\beta$ 是 $P_{e\beta}$，相乘得 $P_{e\alpha}^{-1}P_{e\beta}$`
            ],
            quiz: R`从 $\alpha$ 到 $\beta$ 是 $P$，从 $\beta$ 到 $\gamma$ 是 $Q$，从 $\gamma$ 到 $\alpha$ 是什么？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", name: "求两组基之间的过渡矩阵", level: "期末", exam: "8/10", examNote: "5 分填空",
        signal: R`给出 $\mathbf R^2$ 或 $\mathbf R^3$ 的两组具体的基，问「==从基 $\alpha$ 到基 $\beta$ 的过渡矩阵==」`,
        example: { q: R`求从基 $u_1=\begin{pmatrix}1\\1\end{pmatrix},u_2=\begin{pmatrix}0\\1\end{pmatrix}$ 到基 $v_1=\begin{pmatrix}1\\1\end{pmatrix},v_2=\begin{pmatrix}1\\0\end{pmatrix}$ 的过渡矩阵。`, src: "教材 例3.2（p84）" },
        idea: {
          key: R`写出 ==$(\beta)=(\alpha)P$==，$P=(\alpha)^{-1}(\beta)$；对 $(\alpha\mid\beta)$ 做行变换化成 $(E\mid P)$。`,
          how: [
            R`++写定义式：新基 = 旧基 × P++`,
            R`++拼增广矩阵：旧基在左、新基在右++`,
            R`++行变换把左边化成 E，右边就是 P++`,
            R`++验算：旧基 × P 是否等于新基++`
          ],
          refs: [
            { src: "教材 p84", text: R`设过渡矩阵为 $P$，按过渡矩阵的定义有 $(v_1,v_2)=(u_1,u_2)P$，故 $P=(u_1,u_2)^{-1}(v_1,v_2)$。应用初等行变换的方法` },
            { src: "李永乐讲义 第3章 例3.24（p90）", text: R`由式(3.2)有 $[\beta_1,\beta_2]=[\alpha_1,\alpha_2]C$，即 $C=[\alpha_1,\alpha_2]^{-1}[\beta_1,\beta_2]$` }
          ]
        },
        think: R`题目问「从 $u$ 到 $v$」，$u$ 是旧基。$P$ 满足 $(v_1,v_2)=(u_1,u_2)P$，所以 $u$ 放增广矩阵左边`,
        first: R`$(u_1,u_2\mid v_1,v_2)=\begin{pmatrix}1&0&1&1\\1&1&1&0\end{pmatrix}$`,
        steps: [
          R`++写定义式++：$(v_1,v_2)=(u_1,u_2)P$，$P=(u_1,u_2)^{-1}(v_1,v_2)$`,
          R`++行变换++：$r_2-r_1$，$\begin{pmatrix}1&0&1&1\\1&1&1&0\end{pmatrix}\to\begin{pmatrix}1&0&1&1\\0&1&0&-1\end{pmatrix}$`,
          R`++读出 P++：$P=\begin{pmatrix}1&1\\0&-1\end{pmatrix}$`,
          R`++验算++：$(u_1,u_2)P=\begin{pmatrix}1&0\\1&1\end{pmatrix}\begin{pmatrix}1&1\\0&-1\end{pmatrix}=\begin{pmatrix}1&1\\1&0\end{pmatrix}=(v_1,v_2)$（已用代码验算）`
        ],
        pitfall: R`!!把新基放在左边，算成反方向的 $P^{-1}$!!；!!把 $\beta_j$ 的系数横着写成行，得到 $P^{\mathrm T}$!!`,
        practice: R`教材 练习题3.1 第1题（p86，$P=\begin{pmatrix}1&-1\\0&2\end{pmatrix}$）、第2(1)题（$P=\begin{pmatrix}1&0&1\\-1&1&1\\1&-2&-2\end{pmatrix}$）、第3(2)题（$P=(\alpha_1,\alpha_2,\alpha_3)$ 本身）；期末：2025秋A 第3题（往年期末原题，$\begin{pmatrix}2&3\\1&4\end{pmatrix}$）、2025秋B 第4题（往年期末原题，$\begin{pmatrix}2&4\\3&5\end{pmatrix}$）、2023春A 第7题、2021秋A 第6题、2020秋A 第6题；李永乐讲义 例3.24（p90）`
      },
      {
        id: "t2", name: "已知过渡矩阵，用坐标变换公式求新坐标", level: "期末",
        signal: R`已知向量在一组基下的坐标（或在标准基下的分量），求它==在另一组基下的坐标==，两组基的关系已知或好求`,
        example: { q: R`（接例3.1）用坐标变换公式求 $\alpha=\begin{pmatrix}2\\3\end{pmatrix}$ 在基 $u_1=\begin{pmatrix}1\\1\end{pmatrix},u_2=\begin{pmatrix}0\\1\end{pmatrix}$ 和基 $v_1=\begin{pmatrix}1\\1\end{pmatrix},v_2=\begin{pmatrix}1\\0\end{pmatrix}$ 下的坐标。`, src: "教材 例3.1（续）（p84）" },
        idea: {
          key: R`==新坐标 $y=P^{-1}x$==，$x$ 是旧坐标，$P$ 是从旧基到新基的过渡矩阵。`,
          how: [
            R`++确定旧基、新基和旧坐标 x++`,
            R`++求从旧基到新基的过渡矩阵 P++`,
            R`++算 y = P⁻¹x，再代回验算++`
          ],
          refs: [
            { src: "教材 定理3.1（p83）", text: R`若向量 $\alpha$ 对应于基 $\alpha_1,\cdots,\alpha_r$ 和基 $\beta_1,\cdots,\beta_r$ 的坐标分别为 $x$、$y$，则 $y=P^{-1}x$` },
            { src: "李永乐讲义 第3章 定理3.12（p90）", text: R`坐标变换公式为 $x=Cy$，其中 $C$ 是由基底 $\alpha$ 到基底 $\beta$ 的过渡矩阵` }
          ]
        },
        think: R`旧基是标准基 $e_1,e_2$，旧坐标 $x=(2,3)^{\mathrm T}$；从标准基到 $u$、$v$ 的过渡矩阵就是把 $u$、$v$ 按列排`,
        first: R`$P_{eu}=\begin{pmatrix}1&0\\1&1\end{pmatrix}$，$P_{ev}=\begin{pmatrix}1&1\\1&0\end{pmatrix}$`,
        steps: [
          R`++求逆++：$P_{eu}^{-1}=\begin{pmatrix}1&0\\-1&1\end{pmatrix}$，$P_{ev}^{-1}=\begin{pmatrix}0&1\\1&-1\end{pmatrix}$`,
          R`++代公式++：在 $u$ 下 $y=P_{eu}^{-1}x=\begin{pmatrix}1&0\\-1&1\end{pmatrix}\begin{pmatrix}2\\3\end{pmatrix}=\begin{pmatrix}2\\1\end{pmatrix}$`,
          R`++同样++：在 $v$ 下 $y=P_{ev}^{-1}x=\begin{pmatrix}0&1\\1&-1\end{pmatrix}\begin{pmatrix}2\\3\end{pmatrix}=\begin{pmatrix}3\\-1\end{pmatrix}$`,
          R`++代回验算++：$2u_1+u_2=(2,3)^{\mathrm T}$，$3v_1-v_2=(2,3)^{\mathrm T}$（已用代码验算）`
        ],
        pitfall: R`!!写成 $y=Px$!!（基和坐标方向相反）；!!观察得到的坐标不代回验算!!，教材 p82 就把 $(3,-1)$ 印成了 $(3,1)$`,
        practice: R`教材 练习题3.1 第1题（$\gamma$ 在 $\beta$ 下坐标 $(3,2)^{\mathrm T}$）、第2(2)题（$(-5,-6,4)^{\mathrm T}$）；李永乐讲义 例3.26(3)（p91，$x=Cy=(2,-2,10)^{\mathrm T}$）`
      },
      {
        id: "t3", name: "求向量在一组基下的坐标", level: "期末", exam: "2/10", examNote: "填空",
        signal: R`给一组具体的基和一个向量，问==坐标==；或先证明「是一组基」再求坐标`,
        example: { q: R`已知 $\alpha_1=\begin{pmatrix}1\\2\\1\end{pmatrix},\alpha_2=\begin{pmatrix}2\\3\\1\end{pmatrix},\alpha_3=\begin{pmatrix}1\\0\\1\end{pmatrix}$。(1) 证明 $\alpha_1,\alpha_2,\alpha_3$ 是 $\mathbf R^3$ 的一组基；(2) 求 $\eta=\begin{pmatrix}1\\2\\3\end{pmatrix}$ 在这组基下的坐标。`, src: "教材 练习题3.1 第3题(1)(3)（p86）" },
        idea: {
          key: R`3 个 3 维向量是基 ⇔ ==行列式不为 0==；坐标就是 ==$(\alpha_1,\alpha_2,\alpha_3\mid\eta)$ 行变换==后的最后一列。`,
          how: [
            R`++证基：算 |α₁,α₂,α₃| ≠ 0++`,
            R`++拼增广矩阵 (α₁,α₂,α₃ | η) 化行最简形++`,
            R`++读最后一列，代回验算++`
          ],
          refs: [
            { src: "教材 例3.3（p85–86）", text: R`易见 $\alpha=\alpha_1+\alpha_2+\alpha_3=(\alpha_1,\alpha_2,\alpha_3)\begin{pmatrix}1\\1\\1\end{pmatrix}$，即向量 $\alpha$ 在第一组基下的坐标为 $x=(1,1,1)^{\mathrm T}$` }
          ]
        },
        think: R`$\mathbf R^3$ 是 3 维的，3 个向量线性无关就是基；线性无关 ⇔ 拼成的方阵行列式不为 0`,
        first: R`$|\alpha_1,\alpha_2,\alpha_3|=\begin{vmatrix}1&2&1\\2&3&0\\1&1&1\end{vmatrix}=-2\neq0$`,
        steps: [
          R`++证基++：行列式 $=-2\neq0$，$\alpha_1,\alpha_2,\alpha_3$ 线性无关，是 $\mathbf R^3$ 的一组基`,
          R`++拼增广矩阵++：$\left(\begin{matrix}1&2&1\\2&3&0\\1&1&1\end{matrix}\ \middle|\ \begin{matrix}1\\2\\3\end{matrix}\right)$，化行最简形得最后一列 $(4,-2,1)^{\mathrm T}$`,
          R`++代回验算++：$4\alpha_1-2\alpha_2+\alpha_3=(4-4+1,\ 8-6+0,\ 4-2+1)^{\mathrm T}=(1,2,3)^{\mathrm T}$ ✓（已用代码验算）`
        ],
        pitfall: R`!!注意题目给的是行向量还是列向量，拼矩阵时一律按列放!!`,
        practice: R`期末：2020秋A 第5题（往年期末原题，$\alpha=(2,0,0)^{\mathrm T}$ 在 $(1,1,0)^{\mathrm T},(1,0,1)^{\mathrm T},(0,1,1)^{\mathrm T}$ 下坐标 $(1,1,-1)^{\mathrm T}$）、2022秋补考B 第7题（往年期末原题，$(2,2,2)^{\mathrm T}$ 的坐标 $(1,1,1)^{\mathrm T}$）；教材 例3.1（p82）；李永乐讲义 例3.26(2)（p91）`
      },
      {
        id: "t4", name: "子空间中的基变换和坐标变换", level: "期末",
        signal: R`两组基都是 $\mathbf R^n$ 中 ==$r<n$ 个向量==（子空间的基），$(\alpha_1,\cdots,\alpha_r)$ 不是方阵`,
        example: { q: R`设 $V$ 是 $\mathbf R^4$ 的子空间，取它的两组基 $\alpha_1=\begin{pmatrix}0\\1\\2\\2\end{pmatrix},\alpha_2=\begin{pmatrix}1\\3\\1\\2\end{pmatrix},\alpha_3=\begin{pmatrix}0\\4\\0\\1\end{pmatrix}$ 和 $\beta_1=\begin{pmatrix}1\\2\\-1\\0\end{pmatrix},\beta_2=\begin{pmatrix}1\\-1\\1\\1\end{pmatrix},\beta_3=\begin{pmatrix}-1\\2\\1\\1\end{pmatrix}$。(1) 求坐标变换公式；(2) 求 $\alpha=\begin{pmatrix}1\\8\\3\\5\end{pmatrix}$ 在基 $\beta_1,\beta_2,\beta_3$ 下的坐标。`, src: "教材 例3.3（p85–86）" },
        idea: {
          key: R`$(\beta)=(\alpha)P\Leftrightarrow(\beta)P^{-1}=(\alpha)$：==解矩阵方程 $BX=A$==，对 $(B\mid A)$ 行变换得 $X=P^{-1}$，坐标变换公式就是 $y=P^{-1}x$。`,
          how: [
            R`++把 (β)P⁻¹ = (α) 看成矩阵方程 BX = A++`,
            R`++对 (B | A) 行变换化行最简形，去掉零行读出 P⁻¹++`,
            R`++求 α 在旧基下的坐标 x，再算 y = P⁻¹x++`
          ],
          refs: [
            { src: "教材 p85", text: R`为求 $P^{-1}$ 只需解矩阵方程 $BX=A$。根据第 2 章解线性方程组的方法可知，只需对增广矩阵 $(B\mid A)$ 实施初等行变换，化为行最简形，即可求得 $P^{-1}$` }
          ]
        },
        think: R`题目最后要的是 $\beta$ 下的坐标 $y=P^{-1}x$，所以直接求 $P^{-1}$ 比先求 $P$ 再求逆省一步；$B$ 是 $4\times3$，不能写 $B^{-1}$，只能解方程`,
        first: R`$(B\mid A)=\left(\begin{matrix}1&1&-1\\2&-1&2\\-1&1&1\\0&1&1\end{matrix}\ \middle|\ \begin{matrix}0&1&0\\1&3&4\\2&1&0\\2&2&1\end{matrix}\right)$`,
        steps: [
          R`++行变换++：化成行最简形 $\left(\begin{matrix}1&0&0\\0&1&0\\0&0&1\\0&0&0\end{matrix}\ \middle|\ \begin{matrix}0&1&1\\1&1&0\\1&1&1\\0&0&0\end{matrix}\right)$，所以 $P^{-1}=\begin{pmatrix}0&1&1\\1&1&0\\1&1&1\end{pmatrix}$`,
          R`++写公式++：坐标变换公式 $y=P^{-1}x=\begin{pmatrix}0&1&1\\1&1&0\\1&1&1\end{pmatrix}x$`,
          R`++求旧坐标++：$\alpha=\alpha_1+\alpha_2+\alpha_3$，$x=(1,1,1)^{\mathrm T}$`,
          R`++代公式++：$y=P^{-1}x=(2,2,3)^{\mathrm T}$；验算 $2\beta_1+2\beta_2+3\beta_3=(1,8,3,5)^{\mathrm T}$ ✓（已用代码验算）`
        ],
        pitfall: R`!!对非方阵 $(\alpha_1,\alpha_2,\alpha_3)$ 写逆矩阵!!；!!行最简形里的零行忘了去掉，把 $4\times3$ 当成 $P^{-1}$!!`,
        practice: R`期末：2023秋A 第8题（往年期末原题，$\mathbf R^3$ 中两个向量的基，答案 $\begin{pmatrix}2&1\\1&2\end{pmatrix}$）；李永乐讲义 例3.27（p92）`
      },
      {
        id: "t5", name: "研 · 已知过渡矩阵和一组基，反求另一组基", level: "拔高", tag: "研",
        signal: R`给出过渡矩阵 $C$ 和==新基 $\beta$==，要求旧基 $\alpha$`,
        example: { q: R`已知 $\alpha_1,\alpha_2,\alpha_3$ 和 $\beta_1,\beta_2,\beta_3$ 是 $\mathbf R^3$ 的两组基，由基 $\alpha$ 到基 $\beta$ 的过渡矩阵 $C=\begin{pmatrix}0&1&1\\-1&-3&-2\\2&4&4\end{pmatrix}$，$\beta_1=(0,1,1)^{\mathrm T},\beta_2=(-1,1,0)^{\mathrm T},\beta_3=(1,2,1)^{\mathrm T}$。(1) 求基 $\alpha_1,\alpha_2,\alpha_3$；(2) 求 $\gamma=(9,6,5)^{\mathrm T}$ 在基 $\alpha$ 下的坐标。`, src: "李永乐讲义 第3章 例3.26（p91）" },
        idea: {
          key: R`由 $(\beta)=(\alpha)C$ 得 ==$(\alpha)=(\beta)C^{-1}$==。`,
          how: [
            R`++由定义式移项：(α) = (β)C⁻¹++`,
            R`++求 C⁻¹ 并相乘++`,
            R`++再按 t3 求坐标++`
          ],
          refs: [
            { src: "李永乐讲义 第3章 例3.26（p91）", text: R`按定义，$[\beta_1,\beta_2,\beta_3]=[\alpha_1,\alpha_2,\alpha_3]C$，于是 $[\alpha_1,\alpha_2,\alpha_3]=[\beta_1,\beta_2,\beta_3]C^{-1}$` }
          ]
        },
        first: R`$(\alpha_1,\alpha_2,\alpha_3)=(\beta_1,\beta_2,\beta_3)C^{-1}$`,
        steps: [
          R`++相乘++：$(\beta)C^{-1}=\begin{pmatrix}0&-1&1\\1&1&2\\1&0&1\end{pmatrix}\begin{pmatrix}0&1&1\\-1&-3&-2\\2&4&4\end{pmatrix}^{-1}=\begin{pmatrix}1&2&1\\0&1&1\\-1&1&1\end{pmatrix}$，即 $\alpha_1=(1,0,-1)^{\mathrm T},\alpha_2=(2,1,1)^{\mathrm T},\alpha_3=(1,1,1)^{\mathrm T}$`,
          R`++求坐标++：$(\alpha_1,\alpha_2,\alpha_3\mid\gamma)$ 行变换得 $(1,2,4)^{\mathrm T}$（已用代码验算）`
        ],
        pitfall: R`!!写成 $(\alpha)=C^{-1}(\beta)$!!：过渡矩阵乘在基的右边`,
        practice: R`李永乐讲义 例3.26(3)（p91，$\delta$ 在 $\beta$ 下坐标 $(1,-3,5)^{\mathrm T}$，在 $\alpha$ 下 $x=Cy=(2,-2,10)^{\mathrm T}$）`
      },
      {
        id: "t6", name: "研 · 在两组基下坐标相同的向量", level: "拔高", tag: "研",
        signal: R`问「在这两组基下==有相同坐标==的向量」`,
        example: { q: R`已知 $\alpha_1=(1,2,1)^{\mathrm T},\alpha_2=(2,3,3)^{\mathrm T},\alpha_3=(3,7,1)^{\mathrm T}$ 与 $\beta_1=(2,1,1)^{\mathrm T},\beta_2=(5,2,2)^{\mathrm T},\beta_3=(1,3,4)^{\mathrm T}$ 是 $\mathbf R^3$ 的两组基，在这两组基下有相同坐标的向量是 ____。`, src: "李永乐讲义 第3章 例3.25（p91）" },
        idea: {
          key: R`设坐标都是 $x$：$\sum x_i\alpha_i=\sum x_i\beta_i$，即 ==$\sum x_i(\alpha_i-\beta_i)=0$==，解齐次方程组。`,
          how: [
            R`++设公共坐标 x，列等式++`,
            R`++移项成齐次方程组 (α₁−β₁, α₂−β₂, α₃−β₃)x = 0++`,
            R`++求通解，再代回写出向量++`
          ],
          refs: [
            { src: "李永乐讲义 第3章 例3.25（p91）", text: R`设向量 $\gamma$ 在这两组基下有相同的坐标 $(x_1,x_2,x_3)^{\mathrm T}$，即 $\gamma=x_1\alpha_1+x_2\alpha_2+x_3\alpha_3=x_1\beta_1+x_2\beta_2+x_3\beta_3$` }
          ]
        },
        first: R`$x_1(\alpha_1-\beta_1)+x_2(\alpha_2-\beta_2)+x_3(\alpha_3-\beta_3)=0$`,
        steps: [
          R`++列方程组++：$\begin{cases}-x_1-3x_2+2x_3=0\\x_1+x_2+4x_3=0\\x_2-3x_3=0\end{cases}$`,
          R`++求通解++：$x=t(-7,3,1)^{\mathrm T}$`,
          R`++写向量++：$\gamma=-7t\alpha_1+3t\alpha_2+t\alpha_3=(2t,2t,3t)^{\mathrm T}$，$t$ 为任意常数（已用代码验算）`
        ],
        pitfall: R`!!答案写成坐标 $(-7t,3t,t)$ 而不是向量本身!!`,
        practice: R`李永乐讲义 例3.25（p91）`
      }
    ],

    pitfalls: [
      { id: "e1", wrong: R`从基 $\alpha$ 到基 $\beta$ 的过渡矩阵写成满足 $(\alpha)=(\beta)P$ 的 $P$`, why: R`定义是==新基 = 旧基 × $P$==，「从 $\alpha$ 到 $\beta$」的 $\alpha$ 是旧基；反过来算出的是 $P^{-1}$`, right: R`$(\beta)=(\alpha)P$，$P=(\alpha)^{-1}(\beta)$；对 $(\alpha\mid\beta)$ 行变换`, test: R`从基 $\alpha_1=(1,0)^{\mathrm T},\alpha_2=(0,2)^{\mathrm T}$ 到基 $\beta_1=(1,2)^{\mathrm T},\beta_2=(1,0)^{\mathrm T}$ 的过渡矩阵是什么？`, ans: R`$P=\begin{pmatrix}1&1\\1&0\end{pmatrix}$；写反会得到 $P^{-1}=\begin{pmatrix}0&1\\1&-1\end{pmatrix}$（已用代码验算）`, link: "题型 1" },
      { id: "e2", wrong: R`新坐标 $y=Px$`, why: R`$\alpha=(\beta)y=(\alpha)Py$，和 $\alpha=(\alpha)x$ 比较得 $x=Py$；基右乘 $P$，坐标却是反方向`, right: R`$y=P^{-1}x$，或记 ==旧坐标 = $P$ × 新坐标==`, test: R`从 $u_1=(1,1)^{\mathrm T},u_2=(0,1)^{\mathrm T}$ 的标准基过渡矩阵 $P=\begin{pmatrix}1&0\\1&1\end{pmatrix}$，$(2,3)^{\mathrm T}$ 在 $u$ 下的坐标用 $Px$ 和 $P^{-1}x$ 各得多少？哪个对？`, ans: R`$Px=(2,5)^{\mathrm T}$，$P^{-1}x=(2,1)^{\mathrm T}$；验算 $2u_1+u_2=(2,3)^{\mathrm T}$，$P^{-1}x$ 对`, link: "知识点 坐标变换公式" },
      { id: "e3", wrong: R`由 $\beta_1=2\alpha_1-\alpha_2$，$\beta_2=3\alpha_1-2\alpha_2$ 写出 $P=\begin{pmatrix}2&-1\\3&-2\end{pmatrix}$`, why: R`$\beta_j$ 的系数是 $P$ 的==第 $j$ 列==，横着写得到 $P^{\mathrm T}$`, right: R`$P=\begin{pmatrix}2&3\\-1&-2\end{pmatrix}$（李永乐讲义 例3.24 p90）`, test: R`$\beta_1=\alpha_1+\alpha_2$，$\beta_2=2\alpha_2$，过渡矩阵右上角的元素是多少？`, ans: R`$0$：$P=\begin{pmatrix}1&0\\1&2\end{pmatrix}$`, link: "知识点 过渡矩阵" },
      { id: "e4", wrong: R`凭观察写出的坐标不验算`, why: R`凑系数容易漏负号；教材 p82 就把 $\alpha$ 在 $v_1,v_2$ 下的坐标印成 $(3,1)$，按公式算是 $(3,-1)$`, right: R`求出坐标后代回 $x_1\alpha_1+\cdots+x_r\alpha_r$ 看是否等于原向量`, test: R`$3v_1+v_2$ 与 $3v_1-v_2$ 哪个等于 $(2,3)^{\mathrm T}$？（$v_1=(1,1)^{\mathrm T},v_2=(1,0)^{\mathrm T}$）`, ans: R`$3v_1+v_2=(4,3)^{\mathrm T}$，$3v_1-v_2=(2,3)^{\mathrm T}$，坐标是 $(3,-1)$`, link: "知识点 向量在一组基下的坐标" },
      { id: "e5", wrong: R`子空间的基 $(\alpha_1,\alpha_2,\alpha_3)\subset\mathbf R^4$ 也写 $P=(\alpha)^{-1}(\beta)$`, why: R`$4\times3$ 矩阵没有逆矩阵`, right: R`把 $(\alpha)P=(\beta)$ 当矩阵方程，对 $(\alpha\mid\beta)$ 行变换化行最简形，去掉零行`, test: R`$\alpha_1=(1,0,0)^{\mathrm T},\alpha_2=(0,1,0)^{\mathrm T}$，$\beta_1=(1,1,0)^{\mathrm T},\beta_2=(1,-1,0)^{\mathrm T}$，从 $\alpha$ 到 $\beta$ 的过渡矩阵是几阶？是什么？`, ans: R`2 阶，$\begin{pmatrix}1&1\\1&-1\end{pmatrix}$`, link: "题型 4" }
    ]
  });
})();
