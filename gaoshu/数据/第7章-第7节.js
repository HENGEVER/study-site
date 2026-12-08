/*
类型: 题型
标题: 高等数学 第7章 第7节 常系数齐次线性微分方程 —— 知识点和题型梳理
科目: 高等数学
写入者: 高等数学科目项目
创建日期: 2026-12-08
更新日期: 2026-12-08
状态: 完成

页码一律是印刷页，转换稿页码标记在每页末尾（标记前面的内容属于该页）。
教材 = 同济第八版上册（7.7 在 p331–340：y=e^{rx} 的想法 p331，特征方程、三种情形 p332–333，三步法 p333–334，通解表、例1–例4 p334，
例4 解 p335，例5 阻尼振动 p336–337，n 阶方程与对应表 p338，例6 p338–339，例7、习题7-7 第1–3题 p339，第4–6题 p340）。
武忠祥讲义 = 第4章（常系数齐次 p156–157）。
武忠祥严选题 = 第7章（填空9、10 p56，答案 p62）。
张宇30讲 = 第15讲（二阶常系数齐次 p389–390，例15.15、例15.16 p390；n 阶 p396–397，例15.19 p397）。
吉米 = 第12章 常系数齐次【1284】–【1288】。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "7.7",
    chapter: 7,
    title: "常系数齐次线性微分方程",
    pages: "教材 p331–340",
    sources: [
      "教材 第七章第七节 p331–340",
      "武忠祥讲义 第4章 常系数齐次线性微分方程 p156–157",
      "武忠祥严选题 第7章 填空9、10（p56，答案 p62）",
      "张宇30讲 第15讲 p389–390、p396–397",
      "吉米 第12章【1284】–【1288】"
    ],
    updated: "2026-12-08",

    framework: {
      main: R`$y''+py'+qy=0$（$p$、$q$ 是常数）试 $y=\mathrm e^{rx}$，代入得==特征方程 $r^2+pr+q=0$==，一切归结为解这个二次方程：==两个不等实根 $C_1\mathrm e^{r_1x}+C_2\mathrm e^{r_2x}$；二重根 $(C_1+C_2x)\mathrm e^{rx}$；共轭复根 $\alpha\pm\beta\mathrm i$ 给 $\mathrm e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$==。$n$ 阶同理：每个根对应通解里的一项，$k$ 重根要乘 $1,x,\cdots,x^{k-1}$。`,
      nodes: [
        { id: "EQ", go: "p1", col: 0, row: 0, kind: "func", label: "常系数齐次", sub: R`$y''+py'+qy=0$` },
        { id: "CH", go: "p1", col: 1, row: 0, kind: "build", label: "特征方程", sub: R`$r^2+pr+q=0$` },
        { id: "REAL", go: "p2", col: 2, row: 0, kind: "prop", label: "不等实根", sub: R`$C_1\mathrm e^{r_1x}+C_2\mathrm e^{r_2x}$` },
        { id: "DOUBLE", go: "p3", col: 2, row: 1, kind: "prop", label: "二重根", sub: R`$(C_1+C_2x)\mathrm e^{rx}$` },
        { id: "CPLX", go: "p4", col: 2, row: 2, kind: "prop", label: "共轭复根", sub: R`$\mathrm e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$` },
        { id: "NTH", go: "p5", col: 0, row: 1, kind: "map", label: R`$n$ 阶`, sub: "每个根对应一项" }
      ],
      edges: [
        { from: "EQ", to: "CH", label: "试指数函数" },
        { from: "CH", to: "REAL", label: "Δ>0" },
        { from: "CH", to: "DOUBLE", label: "Δ=0" },
        { from: "CH", to: "CPLX", label: "Δ<0" },
        { from: "EQ", to: "NTH", label: "推广" }
      ],
      keys: [
        { q: R`特征方程怎么写？`, a: R`把 $y''$、$y'$、$y$ 换成 ==$r^2$、$r$、$1$==：$y''+py'+qy=0$ 的特征方程是 $r^2+pr+q=0$（教材 p332）。` },
        { q: R`三种情形的通解？`, a: R`==$r_1\neq r_2$ 实根：$y=C_1\mathrm e^{r_1x}+C_2\mathrm e^{r_2x}$；$r_1=r_2$：$y=(C_1+C_2x)\mathrm e^{r_1x}$；$r=\alpha\pm\beta\mathrm i$：$y=\mathrm e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$==（教材 表 p334）。` },
        { q: R`$n$ 阶方程的特征根怎样对应通解？`, a: R`单实根 $r$：$C\mathrm e^{rx}$；==$k$ 重实根：$\mathrm e^{rx}(C_1+C_2x+\cdots+C_kx^{k-1})$==；单复根 $\alpha\pm\beta\mathrm i$：$\mathrm e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$；$k$ 重复根两个括号里都乘 $x$ 的 $k-1$ 次多项式（教材 p338）。` }
      ]
    },

    points: [
      {
        group: "一、二阶常系数齐次方程",
        items: [
          {
            id: "p1", kind: "定义", name: "特征方程", page: "教材 p331–332",
            body: R`$y''+py'+qy=0$ 中 $p$、$q$ 为常数。试 $y=\mathrm e^{rx}$：$y'=r\mathrm e^{rx}$，$y''=r^2\mathrm e^{rx}$，代入得 $(r^2+pr+q)\mathrm e^{rx}=0$。所以只要 $r$ 满足 $$r^2+pr+q=0,$$$y=\mathrm e^{rx}$ 就是解。这个代数方程叫==特征方程==，它的根叫特征根。`,
            notes: [
              R`特征方程中 $r^2$、$r$ 的系数及常数项恰好依次是 $y''$、$y'$ 及 $y$ 的系数（教材 p332）`,
              R`求解三步：写特征方程 → 求根 → 按根的情形写通解（教材 p333–334）`
            ],
            quiz: R`$3y''-2y'-8y=0$ 的特征方程和特征根？`
          },
          {
            id: "p2", kind: "结论", name: "两个不相等的实根", page: "教材 p332，例1 p334",
            body: R`$p^2-4q>0$，$r_1\neq r_2$：$y_1=\mathrm e^{r_1x}$、$y_2=\mathrm e^{r_2x}$ 之比 $\mathrm e^{(r_1-r_2)x}$ 不是常数，通解 $$y=C_1\mathrm e^{r_1x}+C_2\mathrm e^{r_2x}.$$`,
            notes: [
              R`教材例1：$y''-2y'-3y=0$，$r=-1,3$，$y=C_1\mathrm e^{-x}+C_2\mathrm e^{3x}$`,
              R`有一个根是 0 时对应常数项：$y''+y'=0$，$r=0,-1$，$y=C_1+C_2\mathrm e^{-x}$`
            ],
            quiz: R`$y''-4y=0$ 的通解？`
          },
          {
            id: "p3", kind: "结论", name: "两个相等的实根", page: "教材 p332–333，例2 p334",
            body: R`$p^2-4q=0$，$r_1=r_2=-\frac p2$：只得到一个解 $\mathrm e^{r_1x}$，另一个取 ==$x\mathrm e^{r_1x}$==（令 $y_2=u\mathrm e^{r_1x}$ 可推出 $u''=0$，取 $u=x$），通解 $$y=(C_1+C_2x)\mathrm e^{r_1x}.$$`,
            notes: [
              R`推导用到 $r_1^2+pr_1+q=0$ 且 $2r_1+p=0$（教材 p333）`,
              R`教材例2：$s''+2s'+s=0$，$s|_{t=0}=4$，$s'|_{t=0}=-2$，特解 $s=(4+2t)\mathrm e^{-t}$`
            ],
            quiz: R`$y''+4y'+4y=0$ 的通解？`
          },
          {
            id: "p4", kind: "结论", name: "一对共轭复根", page: "教材 p333，例3 p334",
            body: R`$p^2-4q<0$，$r_{1,2}=\alpha\pm\beta\mathrm i$（$\beta\neq0$）：用欧拉公式把 $\mathrm e^{(\alpha\pm\beta\mathrm i)x}$ 组合成实值解 $\mathrm e^{\alpha x}\cos\beta x$、$\mathrm e^{\alpha x}\sin\beta x$，通解 $$y=\mathrm e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x).$$`,
            notes: [
              R`$\alpha=-\frac p2$，$\beta=\frac{\sqrt{4q-p^2}}2$；纯虚根 $\pm k\mathrm i$ 时 $y=C_1\cos kx+C_2\sin kx$（简谐振动，教材 例4 p334–335）`,
              R`教材例3：$y''-2y'+5y=0$，$r=1\pm2\mathrm i$，$y=\mathrm e^x(C_1\cos2x+C_2\sin2x)$`,
              R`阻尼振动：小阻尼是复根（衰减振动），大阻尼、临界阻尼是实根（不振动）（教材 例5 p336–337）`
            ],
            quiz: R`$y''+2y'+5y=0$ 的通解？`
          }
        ]
      },
      {
        group: "二、n 阶常系数齐次方程",
        items: [
          {
            id: "p5", kind: "结论", name: "n 阶方程的根与通解对应", page: "教材 p338，例6 p338–339，例7 p339",
            body: R`$y^{(n)}+p_1y^{(n-1)}+\cdots+p_ny=0$ 的特征方程 $r^n+p_1r^{n-1}+\cdots+p_n=0$。==每个根对应通解中的一项==：单实根 $r$ → $C\mathrm e^{rx}$；$k$ 重实根 → $\mathrm e^{rx}(C_1+C_2x+\cdots+C_kx^{k-1})$；一对单复根 → $\mathrm e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$；一对 $k$ 重复根 → $\mathrm e^{\alpha x}[(C_1+\cdots+C_kx^{k-1})\cos\beta x+(D_1+\cdots+D_kx^{k-1})\sin\beta x]$。`,
            notes: [
              R`教材例6：$y^{(4)}-2y'''+5y''=0$，$r^2(r^2-2r+5)=0$，$y=C_1+C_2x+\mathrm e^x(C_3\cos2x+C_4\sin2x)$`,
              R`$r=0$ 是 $k$ 重根就对应多项式 $C_1+C_2x+\cdots+C_kx^{k-1}$`,
              R`教材例7：$r^4+\beta^4=0$ 要配方因式分解，根是 $\pm\frac\beta{\sqrt2}(1\pm\mathrm i)$`
            ],
            quiz: R`$y'''-y'=0$ 的通解？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", name: "实根：写通解", level: "期末",
        signal: R`常系数齐次，特征方程判别式 $>0$`,
        example: { q: R`求微分方程 $y''-2y'-3y=0$ 的通解。`, src: "教材 例1 p334" },
        idea: {
          key: R`==三步==：写特征方程、求根、按表写通解。`,
          how: [R`++特征方程++ $r^2-2r-3=0$`, R`++求根++`, R`++写通解++`],
          refs: [{ src: "教材 p333", text: R`第一步 写出微分方程(7-2)的特征方程 $r^2+pr+q=0$；第二步 求出特征方程(7-3)的两个根 $r_1,r_2$.` }]
        },
        think: R`$r^2-2r-3=(r+1)(r-3)$。`,
        first: R`$r_1=-1$，$r_2=3$`,
        steps: [R`**++下结论++** $y=C_1\mathrm e^{-x}+C_2\mathrm e^{3x}$`],
        pitfall: R`特征方程!!把 $y$ 的系数写成 $r$ 的系数!!：$y$ 对应常数项，不对应 $r$`,
        practice: "教材 习题7-7 第2题（p339）；武忠祥严选题 填空9（p56）；吉米【1284】–【1288】"
      },
      {
        id: "t2", name: "重根：求特解", level: "期末",
        signal: R`特征方程是完全平方，附初值条件`,
        example: { q: R`求方程 $\dfrac{\mathrm d^2s}{\mathrm dt^2}+2\dfrac{\mathrm ds}{\mathrm dt}+s=0$ 满足初值条件 $s|_{t=0}=4$，$s'|_{t=0}=-2$ 的特解。`, src: "教材 例2 p334" },
        idea: {
          key: R`二重根 $r=-1$，通解 $(C_1+C_2t)\mathrm e^{-t}$；==先代 $s(0)$ 定 $C_1$，再求导代 $s'(0)$==。`,
          how: [R`++特征根++`, R`++写通解++`, R`++代初值++`],
          refs: [{ src: "教材 p334", text: R`其根 $r_1=r_2=-1$ 是两个相等的实根，因此所求微分方程的通解为 $s=(C_1+C_2t)\mathrm e^{-t}$.` }]
        },
        think: R`$s'=(C_2-C_1-C_2t)\mathrm e^{-t}$。`,
        first: R`$s(0)=C_1=4$，$s=(4+C_2t)\mathrm e^{-t}$`,
        steps: [
          R`++求导++：$s'=(C_2-4-C_2t)\mathrm e^{-t}$，$s'(0)=C_2-4=-2$，$C_2=2$`,
          R`**++下结论++** $s=(4+2t)\mathrm e^{-t}$`
        ],
        pitfall: R`!!二重根写成 $C_1\mathrm e^{-t}+C_2\mathrm e^{-t}$!!，两个常数并成一个`,
        practice: "教材 习题7-7 第3题（p339）；张宇30讲 例15.15（p390）"
      },
      {
        id: "t3", name: "复根：写通解", level: "期末",
        signal: R`特征方程判别式 $<0$`,
        example: { q: R`求微分方程 $y''-2y'+5y=0$ 的通解。`, src: "教材 例3 p334" },
        idea: {
          key: R`$r=\alpha\pm\beta\mathrm i$，==实部放指数、虚部放三角函数==。`,
          how: [R`++求根++ 配方或公式`, R`++读出++ $\alpha$、$\beta$`, R`++写通解++`],
          refs: [{ src: "教材 p334", text: R`$y=\mathrm e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$` }]
        },
        think: R`$r^2-2r+5=(r-1)^2+4$。`,
        first: R`$r=1\pm2\mathrm i$，$\alpha=1$，$\beta=2$`,
        steps: [R`**++下结论++** $y=\mathrm e^x(C_1\cos2x+C_2\sin2x)$`],
        pitfall: R`!!把虚部放进指数!!写成 $\mathrm e^{2x}(C_1\cos x+C_2\sin x)$`,
        practice: "教材 例4（p334–335）、习题7-7 第2、3题（p339）；张宇30讲 例15.16（p390）"
      },
      {
        id: "t4", name: "高阶：因式分解特征方程", level: "期末",
        signal: R`三阶、四阶常系数齐次方程`,
        example: { q: R`求方程 $y^{(4)}-2y'''+5y''=0$ 的通解。`, src: "教材 例6 p338–339" },
        idea: {
          key: R`特征方程==先提公因式再分解==；$r=0$ 的重数决定多项式部分的次数。`,
          how: [R`++特征方程++ $r^4-2r^3+5r^2=0$`, R`++分解++ $r^2(r^2-2r+5)=0$`, R`++逐根写项++`],
          refs: [{ src: "教材 p338", text: R`特征方程的每一个根都对应着通解中的一项，且每项各含一个任意常数` }]
        },
        think: R`$r=0$ 是二重根，$r=1\pm2\mathrm i$ 是一对单复根。`,
        first: R`$r_1=r_2=0$，$r_{3,4}=1\pm2\mathrm i$`,
        steps: [R`**++下结论++** $y=C_1+C_2x+\mathrm e^x(C_3\cos2x+C_4\sin2x)$`],
        pitfall: R`二重根 0 !!只写一个常数 $C_1$!!，漏掉 $C_2x$；四阶方程要有 4 个常数`,
        practice: "教材 例7（p339）、习题7-7 第2题（p339）；武忠祥严选题 填空10（p56）"
      },
      {
        id: "t5", name: "由特解反推常系数齐次方程", level: "拔高",
        signal: R`已知常系数齐次方程的几个解，求方程`,
        example: { q: R`已知某四阶常系数齐次线性微分方程有特解 $y_1(x)=\mathrm e^x\cos2x$，$y_2(x)=x$，且方程中 $y^{(4)}$ 前的系数为 1，该方程为 ____。`, src: "张宇30讲 例15.19 p397" },
        idea: {
          key: R`==由解读出特征根==：$\mathrm e^x\cos2x$ → $1\pm2\mathrm i$；$x$ → $r=0$ 至少二重。四个根正好凑满四阶。`,
          how: [R`++读根++`, R`++写特征方程++ $\prod(r-r_i)=0$`, R`++换回导数++`],
          refs: [{ src: "张宇30讲 p397", text: R`可知对应的特征根为 $1\pm2\mathrm i$；该方程有解 $y_2(x)=x$，必有另一解 $y_4(x)=C$（$C$ 为常数），可知 $r=0$ 为二重根.` }]
        },
        think: R`$[r-(1+2\mathrm i)][r-(1-2\mathrm i)]=r^2-2r+5$。`,
        first: R`特征方程 $r^2(r^2-2r+5)=0$，即 $r^4-2r^3+5r^2=0$`,
        steps: [R`**++下结论++** $y^{(4)}-2y'''+5y''=0$（正是教材例6 的方程）`],
        pitfall: R`!!只取 $1+2\mathrm i$ 不取共轭!!，实系数方程的复根成对出现`,
        practice: "武忠祥讲义 题型一 例3(5)（p161）"
      }
    ],

    pitfalls: [
      { id: "e1", wrong: R`$y''+4y'+4y=0$ 的通解 $y=C_1\mathrm e^{-2x}+C_2\mathrm e^{-2x}$`, why: R`两项可以合并，只有一个独立常数`, right: R`二重根第二个解乘 $x$：$y=(C_1+C_2x)\mathrm e^{-2x}$（教材 p333）`, test: R`$y''=0$ 的通解用特征根怎么写？`, ans: R`$r=0$ 二重，$y=C_1+C_2x$`, link: "题型 2、知识点 3" },
      { id: "e2", wrong: R`$r=1\pm2\mathrm i$，$y=C_1\mathrm e^{(1+2\mathrm i)x}+C_2\mathrm e^{(1-2\mathrm i)x}$ 交卷`, why: R`这是复值形式，题目要实值通解`, right: R`$y=\mathrm e^x(C_1\cos2x+C_2\sin2x)$（教材 p333）`, test: R`$y''+9y=0$ 的实值通解？`, ans: R`$C_1\cos3x+C_2\sin3x$`, link: "题型 3、知识点 4" },
      { id: "e3", wrong: R`$y''+y'=0$ 的特征方程写成 $r^2+r+1=0$`, why: R`方程里没有 $y$ 项，常数项是 0`, right: R`$r^2+r=0$，$r=0,-1$，$y=C_1+C_2\mathrm e^{-x}$`, test: R`$y'''-y'=0$ 的特征根？`, ans: R`$0,1,-1$，$y=C_1+C_2\mathrm e^x+C_3\mathrm e^{-x}$`, link: "题型 1、知识点 2" }
    ]
  });
})();
