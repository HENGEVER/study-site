/*
类型: 题型
标题: 线性代数 第3章 第2节 线性变换 —— 知识点和题型梳理
科目: 线性代数
写入者: 线性代数科目项目
创建日期: 2026-12-15
状态: 完成

页码一律是印刷页。教材 = 学校教材《线性代数》（第2版）第3章 3.2 节 p87–90（2026-12-15 恆拍照，照片为准）。
期末真题 = 江南大学线性代数 I 期末卷 2020 后 10 份：线性变换 0/10，没有一道单独考，所以本节不标期末高频；
但「线性变换在两组基下的矩阵相似」（定理3.3）是 3.3 相似矩阵的来源，要看懂。
李永乐提高版讲义和基础篇严选题都没有线性变换专题，本节全部用教材例题和练习题。
所有数字答案已用代码（sympy）验算。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "3.2",
    chapter: 3,
    title: "线性变换",
    pages: "教材 p87–90",
    sources: ["教材 3.2 p87–90（定义3.2、例3.4–3.9、定理3.2–3.3、练习题3.2）", "江南期末真题 2020 后 10 份：线性变换 0/10"],
    updated: "2026-12-15",

    framework: {
      main: R`线性变换是保持加法和数乘的映射 $T:\mathbf R^n\to\mathbf R^n$。==取定一组基，线性变换就对应一个矩阵==：标准基下 $T(x)=Ax$，$A$ 的第 $j$ 列是 $T(e_j)$；变换的复合对应矩阵乘法，逆变换对应逆矩阵；==同一个线性变换在两组基下的矩阵满足 $B=P^{-1}AP$==，这就是下一节「相似」的来源。期末 10 份卷没有单独考过，本节重在看懂。`,
      nodes: [
        { id: "DEF", go: "p1", col: 0, row: 0, kind: "build", label: "线性变换", sub: R`$T(k\alpha+l\beta)=kT\alpha+lT\beta$` },
        { id: "EXM", go: "p2", col: 1, row: 0, kind: "build", label: "常见例子", sub: "伸缩、旋转、投影、对称" },
        { id: "MAT", go: "p3", col: 0, row: 1, kind: "map", label: "变换的矩阵", sub: R`第 $j$ 列 $=T(e_j)$` },
        { id: "IMG", go: "p4", col: 1, row: 1, kind: "func", label: "像的计算", sub: R`$T(x)=Ax$` },
        { id: "ROT", go: "p5", col: 2, row: 1, kind: "prop", label: "旋转矩阵", sub: R`$\begin{pmatrix}\cos\varphi&-\sin\varphi\\\sin\varphi&\cos\varphi\end{pmatrix}$` },
        { id: "CMP", go: "p6", col: 0, row: 2, kind: "prop", label: "复合与逆", sub: R`$T\circ S\leftrightarrow AB$` },
        { id: "CHG", go: "p7", col: 1, row: 2, kind: "map", label: "换基", sub: R`$B=P^{-1}AP$` },
        { id: "SIM", go: "p7", col: 2, row: 2, kind: "func", label: "通向相似", sub: "3.3 节" }
      ],
      edges: [
        { from: "DEF", to: "EXM", label: "具体化" },
        { from: "DEF", to: "MAT", label: "取定基" },
        { from: "MAT", to: "IMG", label: "代入向量" },
        { from: "EXM", to: "ROT", label: "写成矩阵" },
        { from: "MAT", to: "CMP", label: "运算对应" },
        { from: "MAT", to: "CHG", label: "换一组基" },
        { from: "CHG", to: "SIM", label: "定义相似" }
      ],
      keys: [
        { q: R`怎么判断一个映射是不是线性变换？`, a: R`验证 $T(\alpha+\beta)=T\alpha+T\beta$ 和 $T(k\alpha)=kT\alpha$ 对一切向量、一切数都成立（定义3.2 p87）；==只要 $T(0)\ne0$ 就一定不是==，例如平移 $T(x)=x+b$（$b\ne0$）。` },
        { q: R`线性变换在标准基下的矩阵怎么写？`, a: R`==第 $j$ 列是 $T(e_j)$==，即 $a_{ij}=(Te_j)_i$（定理3.2 p88）；写好后 $T(x)=Ax$。` },
        { q: R`两个线性变换先后作用，对应的矩阵是什么？`, a: R`先 $S$ 后 $T$ 是 $T\circ S$，对应 ==$AB$==（$A\leftrightarrow T$，$B\leftrightarrow S$）：后做的写在左边；逆变换对应 $A^{-1}$（例3.8、例3.9 p89）。` },
        { q: R`同一个线性变换在不同基下的矩阵有什么关系？`, a: R`在基 $\alpha$ 下矩阵为 $A$，在基 $\beta$ 下为 $B$，$P$ 是从 $\alpha$ 到 $\beta$ 的过渡矩阵，则 ==$B=P^{-1}AP$==（定理3.3 p90）。` }
      ]
    },

    points: [
      {
        group: "一、线性变换的定义和例子",
        items: [
          {
            id: "p1", kind: "定义", name: "线性变换", page: "教材 p87",
            body: R`映射 $T:\mathbf R^n\to\mathbf R^n$ 如果对任意 $\alpha,\beta\in\mathbf R^n$、任意实数 $k$ 都有 ==$T(\alpha+\beta)=T(\alpha)+T(\beta)$，$T(k\alpha)=kT(\alpha)$==，就叫线性变换。两条合起来等价于 $T(k\alpha+l\beta)=kT(\alpha)+lT(\beta)$。`,
            notes: [
              R`取 $k=0$ 得 ==$T(0)=0$==：线性变换一定把零向量变成零向量，这是排除非线性变换最快的办法`,
              R`平移 $T(x)=x+b$（$b\ne0$）、$T(x_1,x_2)=(x_1^2,x_2)$ 都不是线性变换：前者 $T(0)=b\ne0$，后者 $T(2\alpha)\ne2T(\alpha)$`
            ],
            quiz: R`$T(x_1,x_2)=(x_1+1,x_2)$ 是线性变换吗？用哪一条最快判断？`
          },
          {
            id: "p2", kind: "结论", name: "常见的线性变换", page: "教材 p87–88",
            body: R`例3.4：任取 $n$ 阶矩阵 $A$，$T(x)=Ax$ 是线性变换；==伸缩变换== $T(x)=\lambda x$；平面上==旋转变换==（绕原点逆时针转 $\varphi$）。例3.5：恒等变换 $T(x)=x$、零变换 $T(x)=0$ 也是线性变换。`,
            notes: [
              R`投影 $T(x,y)=(x,0)$、关于 $x$ 轴对称 $T(x,y)=(x,-y)$ 都是线性变换（练习题3.2 第2、3题 p90）`
            ],
            quiz: R`把平面向量投影到 $x$ 轴上的变换是线性变换吗？它把 $(3,4)$ 变成什么？`
          }
        ]
      },
      {
        group: "二、线性变换的矩阵",
        items: [
          {
            id: "p3", kind: "定理", name: "线性变换在标准基下的矩阵（定理3.2）", page: "教材 p88",
            body: R`$\mathbf R^n$ 上的每个线性变换 $T$ 都可以写成 $T(x)=Ax$，其中 ==$A=(T(e_1),T(e_2),\cdots,T(e_n))$==，即 $a_{ij}$ 是 $T(e_j)$ 的第 $i$ 个分量；$A$ 叫 $T$ 在标准基下的矩阵，由 $T$ 唯一确定。`,
            notes: [
              R`理由：$x=x_1e_1+\cdots+x_ne_n$，由线性得 $T(x)=x_1T(e_1)+\cdots+x_nT(e_n)=(T(e_1),\cdots,T(e_n))x$`,
              R`例3.6：伸缩变换 $T(x)=\lambda x$ 的矩阵是 $\lambda E$`
            ],
            quiz: R`$T(x,y)=(x+y,\,2y)$ 在标准基下的矩阵是什么？第一列是哪个向量的像？`
          },
          {
            id: "p4", kind: "方法", name: "求像：矩阵乘坐标", page: "教材 p88",
            body: R`写出矩阵 $A$ 后，==任一向量的像 $T(x)=Ax$==；反过来，已知 $T(e_1),\cdots,T(e_n)$ 就能算出所有向量的像，线性变换由它在一组基上的作用完全决定。`,
            notes: [
              R`只知道 $T$ 在一组基 $\alpha_1,\cdots,\alpha_n$ 上的像时，标准基下的矩阵 $A=(T\alpha_1,\cdots,T\alpha_n)(\alpha_1,\cdots,\alpha_n)^{-1}$（教材没写这一步，由 $A(\alpha_1,\cdots,\alpha_n)=(T\alpha_1,\cdots,T\alpha_n)$ 得到）`
            ],
            quiz: R`$A=\begin{pmatrix}1&1\\0&2\end{pmatrix}$ 对应的线性变换把 $(1,1)^{\mathrm T}$ 变成什么？`
          },
          {
            id: "p5", kind: "公式", name: "旋转变换的矩阵（例3.7）", page: "教材 p88–89",
            body: R`平面上绕原点逆时针旋转 $\varphi$ 角：$T(e_1)=(\cos\varphi,\sin\varphi)^{\mathrm T}$，$T(e_2)=(-\sin\varphi,\cos\varphi)^{\mathrm T}$，所以矩阵是 ==$\begin{pmatrix}\cos\varphi&-\sin\varphi\\\sin\varphi&\cos\varphi\end{pmatrix}$==。`,
            notes: [
              R`$\varphi=\pi$ 时矩阵是 $-E$；$\varphi=\dfrac{\pi}{2}$ 时是 $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$`
            ],
            quiz: R`逆时针旋转 $\dfrac{\pi}{2}$ 的矩阵是什么？负号在右上角还是左下角？`
          },
          {
            id: "p6", kind: "性质", name: "复合变换与逆变换（例3.8、例3.9）", page: "教材 p89",
            body: R`$T\leftrightarrow A$，$S\leftrightarrow B$，则==先 $S$ 后 $T$ 的复合 $T\circ S\leftrightarrow AB$==（$T(S(x))=A(Bx)=(AB)x$）；$T$ 可逆时，逆变换 $T^{-1}\leftrightarrow A^{-1}$。`,
            notes: [
              R`矩阵乘法不交换，所以==变换的先后不能换==：先做的那个矩阵写在右边，紧挨着 $x$`
            ],
            quiz: R`先关于 $x$ 轴对称、再关于 $y$ 轴对称，对应矩阵写成哪两个矩阵的乘积？顺序是什么？`
          },
          {
            id: "p7", kind: "定理", name: "线性变换在不同基下的矩阵（定理3.3）", page: "教材 p89–90",
            body: R`线性变换 $T$ 在基 $\alpha_1,\cdots,\alpha_n$ 下的矩阵为 $A$（即 $T(\alpha_1,\cdots,\alpha_n)=(\alpha_1,\cdots,\alpha_n)A$），在基 $\beta_1,\cdots,\beta_n$ 下的矩阵为 $B$，从 $\alpha$ 到 $\beta$ 的过渡矩阵为 $P$，则 ==$B=P^{-1}AP$==。`,
            notes: [
              R`推导：$T(\beta)=T(\alpha)P=(\alpha)AP=(\beta)P^{-1}AP$，所以 $B=P^{-1}AP$；这正是下一节「$A$ 与 $B$ 相似」的定义`,
              R`换一组合适的基，矩阵可以变得很简单（对角矩阵），这就是后面「相似对角化」要做的事`
            ],
            quiz: R`$T$ 在标准基下矩阵为 $\begin{pmatrix}2&1\\1&2\end{pmatrix}$，在基 $\beta_1=(1,1)^{\mathrm T},\beta_2=(1,-1)^{\mathrm T}$ 下矩阵是什么？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", name: "判断一个映射是不是线性变换", level: "期末",
        signal: R`给出 $T$ 的表达式（分量写法），问「是否为线性变换」`,
        example: { q: R`判断下列变换是否为 $\mathbf R^2$ 上的线性变换：(1) $T(x,y)=(x,0)$；(2) $T(x,y)=(x+1,y)$。`, src: "教材 练习题3.2 第2题（p90）改编" },
        idea: {
          key: R`先看 ==$T(0)$ 是否为 $0$==，不是就直接否定；是的话再验证 $T(k\alpha+l\beta)=kT\alpha+lT\beta$，或直接写成 $T(x)=Ax$。`,
          how: [
            R`++算 T(0)，不为零就不是++`,
            R`++看每个分量是否是 x、y 的一次齐次式++`,
            R`++是的话写成 Ax，由例3.4 即为线性变换++`
          ],
          refs: [
            { src: "教材 定义3.2（p87）", text: R`对任意 $\alpha,\beta\in\mathbf R^n$ 和任意实数 $k$，都有 $T(\alpha+\beta)=T(\alpha)+T(\beta)$，$T(k\alpha)=kT(\alpha)$` }
          ]
        },
        think: R`两个分量都是 $x,y$ 的一次式，但 (2) 有常数项 $1$`,
        first: R`(2)：$T(0,0)=(1,0)\ne0$`,
        steps: [
          R`++(1) 写成矩阵++：$T\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}1&0\\0&0\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}$，形如 $Ax$，是线性变换（例3.4）`,
          R`++(2) 看零向量++：$T(0,0)=(1,0)\ne0$，而线性变换必有 $T(0)=0$，所以不是`
        ],
        pitfall: R`!!只验证 $T(\alpha+\beta)=T\alpha+T\beta$ 的一个具体例子就下结论!!：要对一切向量成立；否定只需一个反例`,
        practice: R`教材 练习题3.2 第1–3题（p90）；自查：$T(x,y)=(xy,y)$ 是不是线性变换（不是：$T(2,2)=(4,2)\ne2T(1,1)=(2,2)$）`
      },
      {
        id: "t2", name: "求线性变换在标准基下的矩阵", level: "期末",
        signal: R`给出几何描述（伸缩、旋转、投影、对称）或分量表达式，问「在标准基下的矩阵」`,
        example: { q: R`求平面上关于 $x$ 轴的对称变换在标准基下的矩阵。`, src: "教材 练习题3.2 第3题（p90）" },
        idea: {
          key: R`==算 $T(e_1),\cdots,T(e_n)$，按列排==成矩阵。`,
          how: [
            R`++分别求 T(e₁)、T(e₂)…++`,
            R`++把它们按列排成 A++`,
            R`++取一个向量验算 T(x) = Ax++`
          ],
          refs: [
            { src: "教材 定理3.2（p88）", text: R`$A=(T(e_1),T(e_2),\cdots,T(e_n))$，即 $a_{ij}$ 为 $T(e_j)$ 的第 $i$ 个分量` }
          ]
        },
        think: R`关于 $x$ 轴对称：$(x,y)\mapsto(x,-y)$`,
        first: R`$T(e_1)=(1,0)^{\mathrm T}$，$T(e_2)=(0,-1)^{\mathrm T}$`,
        steps: [
          R`++按列排++：$A=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$`,
          R`++验算++：$A\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}x\\-y\end{pmatrix}$，正是关于 $x$ 轴对称`
        ],
        pitfall: R`!!按行写!!：$T(x,y)=(x+y,2y)$ 的矩阵是 $\begin{pmatrix}1&1\\0&2\end{pmatrix}$，写成 $\begin{pmatrix}1&0\\1&2\end{pmatrix}$ 就错成 $A^{\mathrm T}$`,
        practice: R`教材 练习题3.2 第1题（$T(x)=2x$，矩阵 $2E$）、第2题（投影，$\begin{pmatrix}1&0\\0&0\end{pmatrix}$）；例3.6、例3.7（p88–89）`
      },
      {
        id: "t3", name: "复合变换的矩阵", level: "期末",
        signal: R`「先……再……」两个变换接连作用，求合成后的矩阵或判断它是什么变换`,
        example: { q: R`求平面上先关于 $x$ 轴对称、再关于 $y$ 轴对称的变换在标准基下的矩阵，并说明它是什么变换。`, src: "教材 练习题3.2 第4题（p90）" },
        idea: {
          key: R`先 $S$ 后 $T$ 是 $T\circ S$，矩阵 ==$AB$，后做的写左边==。`,
          how: [
            R`++分别写出两个变换的矩阵++`,
            R`++后做的矩阵乘在左边++`,
            R`++看乘积认出是哪种变换++`
          ],
          refs: [
            { src: "教材 例3.8（p89）", text: R`$T\circ S$ 对应的矩阵为 $AB$` }
          ]
        },
        think: R`关于 $x$ 轴对称 $X=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$，关于 $y$ 轴对称 $Y=\begin{pmatrix}-1&0\\0&1\end{pmatrix}$；先 $X$ 后 $Y$`,
        first: R`合成矩阵 $=YX$`,
        steps: [
          R`++相乘++：$YX=\begin{pmatrix}-1&0\\0&1\end{pmatrix}\begin{pmatrix}1&0\\0&-1\end{pmatrix}=\begin{pmatrix}-1&0\\0&-1\end{pmatrix}=-E$`,
          R`++认出变换++：$-E$ 就是旋转矩阵取 $\varphi=\pi$，即==绕原点旋转 $\pi$==（关于原点对称）`
        ],
        pitfall: R`!!把先做的矩阵写在左边!!：这道题两个矩阵可交换看不出来，但旋转 $\dfrac{\pi}{2}$（$R$）和 $x$ 轴对称（$X$）就不行：$XR=\begin{pmatrix}0&-1\\-1&0\end{pmatrix}$，$RX=\begin{pmatrix}0&1\\1&0\end{pmatrix}$`,
        practice: R`教材 例3.8、例3.9（p89）；自查：先逆时针旋转 $\dfrac{\pi}{2}$ 再关于 $x$ 轴对称，矩阵是 $XR=\begin{pmatrix}0&-1\\-1&0\end{pmatrix}$`
      },
      {
        id: "t4", name: "换一组基求线性变换的矩阵", level: "期末",
        signal: R`已知 $T$ 在一组基下的矩阵，求它==在另一组基下的矩阵==`,
        example: { q: R`$\mathbf R^2$ 上线性变换 $T$ 在标准基下的矩阵为 $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$，求 $T$ 在基 $\beta_1=\begin{pmatrix}1\\1\end{pmatrix},\beta_2=\begin{pmatrix}1\\-1\end{pmatrix}$ 下的矩阵。`, src: "教材 定理3.3（p89–90）配套自编题" },
        idea: {
          key: R`求从旧基到新基的过渡矩阵 $P$，==$B=P^{-1}AP$==。`,
          how: [
            R`++求从旧基到新基的过渡矩阵 P++`,
            R`++算 B = P⁻¹AP++`,
            R`++验算：T(βⱼ) 用 β 表示的系数就是 B 的第 j 列++`
          ],
          refs: [
            { src: "教材 定理3.3（p90）", text: R`设 $\mathbf R^n$ 中的线性变换 $T$ 在两组基下的矩阵分别为 $A$ 和 $B$，从第一组基到第二组基的过渡矩阵为 $P$，则 $B=P^{-1}AP$` }
          ]
        },
        think: R`旧基是标准基，过渡矩阵就是把 $\beta_1,\beta_2$ 按列排`,
        first: R`$P=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$`,
        steps: [
          R`++套公式++：$B=P^{-1}AP=\begin{pmatrix}3&0\\0&1\end{pmatrix}$`,
          R`++验算++：$A\beta_1=(3,3)^{\mathrm T}=3\beta_1$，$A\beta_2=(1,-1)^{\mathrm T}=\beta_2$，系数正是 $B$ 的两列（已用代码验算）`,
          R`++看意义++：新基下矩阵成了对角矩阵——$\beta_1,\beta_2$ 正是 3.4 节的==特征向量==`
        ],
        pitfall: R`!!写成 $B=PAP^{-1}$!!：$A=\begin{pmatrix}1&2\\0&3\end{pmatrix}$，$P=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ 时 $P^{-1}AP=\begin{pmatrix}1&0\\0&3\end{pmatrix}$，$PAP^{-1}=\begin{pmatrix}1&4\\0&3\end{pmatrix}$，完全不同`,
        practice: R`教材 定理3.3 证明（p89–90）；3.3 节「用定义证相似」`
      }
    ],

    pitfalls: [
      { id: "e1", wrong: R`$T(x,y)=(x+y,2y)$ 的矩阵写成 $\begin{pmatrix}1&0\\1&2\end{pmatrix}$`, why: R`把每个分量的系数按==行==写了，但定理3.2 是 $T(e_j)$ 按==列==排；按分量写系数时，第 $i$ 个分量的系数是第 $i$ 行`, right: R`$T(e_1)=(1,0)^{\mathrm T}$，$T(e_2)=(1,2)^{\mathrm T}$，$A=\begin{pmatrix}1&1\\0&2\end{pmatrix}$`, test: R`用 $(1,1)$ 验算：两种写法各把 $(1,1)^{\mathrm T}$ 变成什么？哪个等于 $T(1,1)$？`, ans: R`$T(1,1)=(2,2)$；$\begin{pmatrix}1&1\\0&2\end{pmatrix}$ 得 $(2,2)^{\mathrm T}$ 对，$\begin{pmatrix}1&0\\1&2\end{pmatrix}$ 得 $(1,3)^{\mathrm T}$ 错`, link: "题型 2" },
      { id: "e2", wrong: R`先 $S$ 后 $T$ 的矩阵写成 $BA$（先做的在左）`, why: R`$T(S(x))=A(Bx)=(AB)x$，==离 $x$ 近的先作用==；矩阵乘法一般不交换`, right: R`先 $S$ 后 $T$ $\leftrightarrow AB$`, test: R`先逆时针旋转 $\dfrac{\pi}{2}$（$R=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$）再关于 $x$ 轴对称（$X$），矩阵是 $XR$ 还是 $RX$？结果是多少？`, ans: R`$XR=\begin{pmatrix}0&-1\\-1&0\end{pmatrix}$；$RX=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ 是反过来的顺序（已用代码验算）`, link: "题型 3" },
      { id: "e3", wrong: R`逆时针旋转 $\varphi$ 的矩阵写成 $\begin{pmatrix}\cos\varphi&\sin\varphi\\-\sin\varphi&\cos\varphi\end{pmatrix}$`, why: R`这是顺时针旋转（即旋转 $-\varphi$）的矩阵；$T(e_1)=(\cos\varphi,\sin\varphi)^{\mathrm T}$ 是第一列`, right: R`$\begin{pmatrix}\cos\varphi&-\sin\varphi\\\sin\varphi&\cos\varphi\end{pmatrix}$，==负号在右上角==`, test: R`逆时针转 $\dfrac{\pi}{2}$，$e_1=(1,0)^{\mathrm T}$ 应该变到哪？用两个矩阵分别算`, ans: R`应到 $(0,1)^{\mathrm T}$；正确矩阵 $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ 给 $(0,1)^{\mathrm T}$，错的给 $(0,-1)^{\mathrm T}$`, link: "知识点 旋转变换的矩阵（例3.7）" },
      { id: "e4", wrong: R`换基后的矩阵写成 $B=PAP^{-1}$`, why: R`由 $T(\beta)=T(\alpha)P=(\alpha)AP=(\beta)P^{-1}AP$ 推出，$P^{-1}$ 在左`, right: R`$B=P^{-1}AP$，$P$ 是从旧基到新基的过渡矩阵`, test: R`$A=\begin{pmatrix}1&2\\0&3\end{pmatrix}$，$P=\begin{pmatrix}1&1\\0&1\end{pmatrix}$，$P^{-1}AP$ 和 $PAP^{-1}$ 分别是什么？`, ans: R`$P^{-1}AP=\begin{pmatrix}1&0\\0&3\end{pmatrix}$，$PAP^{-1}=\begin{pmatrix}1&4\\0&3\end{pmatrix}$（已用代码验算）`, link: "题型 4" },
      { id: "e5", wrong: R`平移 $T(x)=x+b$ 也是线性变换，因为它「保持直线」`, why: R`线性变换的定义是保持加法和数乘，不是保持直线；$T(0)=b\ne0$ 就不满足`, right: R`先算 $T(0)$；不为零必不是线性变换`, test: R`$T(x,y)=(x,\,y+1)$ 满足 $T(2\alpha)=2T(\alpha)$ 吗？取 $\alpha=(0,1)$`, ans: R`$T(0,2)=(0,3)$，$2T(0,1)=(0,4)$，不相等，不是线性变换`, link: "题型 1" }
    ]
  });
})();
