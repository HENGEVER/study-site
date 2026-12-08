/*
类型: 题型
标题: 高等数学 第7章 第9节 欧拉方程 —— 知识点和题型梳理
科目: 高等数学
写入者: 高等数学科目项目
创建日期: 2026-12-08
更新日期: 2026-12-08
状态: 完成

页码一律是印刷页，转换稿页码标记在每页末尾（标记前面的内容属于该页）。
教材 = 同济第八版上册（*7.9 在 p347–349：定义 p347，变换 x=e^t 与 D 算子、例题 p348，例题结果、习题7-9 p349）。
武忠祥讲义 = 第4章（欧拉方程 p157，仅数学一）。
张宇30讲 = 第15讲（欧拉方程 p397–398，例15.20 p398）。
吉米 = 第12章 欧拉【1309】–【1311】。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "7.9",
    chapter: 7,
    title: "欧拉方程",
    pages: "教材 p347–349",
    sources: [
      "教材 第七章第九节 p347–349（教材标 *）",
      "武忠祥讲义 第4章 欧拉方程 p157",
      "张宇30讲 第15讲 p397–398",
      "吉米 第12章【1309】–【1311】"
    ],
    updated: "2026-12-08",

    framework: {
      main: R`==$x^ky^{(k)}$ 的系数都是常数==的变系数方程叫欧拉方程。==令 $x=\mathrm e^t$（$t=\ln x$）==，用记号 $\mathrm D=\frac{\mathrm d}{\mathrm dt}$，有 ==$xy'=\mathrm Dy$，$x^2y''=\mathrm D(\mathrm D-1)y$，$x^3y'''=\mathrm D(\mathrm D-1)(\mathrm D-2)y$==，代入后变成以 $t$ 为自变量的常系数线性方程，解完把 $t$ 换回 $\ln x$。`,
      nodes: [
        { id: "EU", go: "p1", col: 0, row: 0, kind: "func", label: "欧拉方程", sub: R`$x^2y''+pxy'+qy=f(x)$` },
        { id: "SUB", go: "p2", col: 1, row: 0, kind: "build", label: R`令 $x=\mathrm e^t$`, sub: R`$x^ky^{(k)}=\mathrm D(\mathrm D-1)\cdots(\mathrm D-k+1)y$` },
        { id: "CONST", go: "p3", col: 2, row: 0, kind: "build", label: "常系数方程", sub: R`以 $t$ 为自变量` },
        { id: "BACK", go: "p3", col: 2, row: 1, kind: "prop", label: "换回", sub: R`$t=\ln x$，$\mathrm e^{rt}=x^r$` }
      ],
      edges: [
        { from: "EU", to: "SUB", label: "换自变量" },
        { from: "SUB", to: "CONST", label: "代入" },
        { from: "CONST", to: "BACK", label: "解出后" }
      ],
      keys: [
        { q: R`欧拉方程用什么变换？`, a: R`==$x=\mathrm e^t$ 或 $t=\ln x$==（$x>0$），记 $\mathrm D=\frac{\mathrm d}{\mathrm dt}$，则 ==$x^ky^{(k)}=\mathrm D(\mathrm D-1)\cdots(\mathrm D-k+1)y$==（教材 p348）。` },
        { q: R`怎样快速写出 $t$ 的特征方程？`, a: R`把 $x^2y''$ 换成 $r(r-1)$、$xy'$ 换成 $r$、$y$ 换成 1：$x^2y''+pxy'+qy=0$ 的特征方程是 ==$r(r-1)+pr+q=0$==。` }
      ]
    },

    points: [
      {
        group: "一、欧拉方程及解法",
        items: [
          {
            id: "p1", kind: "定义", name: "欧拉方程", page: "教材 p347",
            body: R`形如 $$x^ny^{(n)}+p_1x^{n-1}y^{(n-1)}+\cdots+p_{n-1}xy'+p_ny=f(x)$$的方程（$p_1,\cdots,p_n$ 为常数）叫做==欧拉方程==。特点：==$y^{(k)}$ 前面恰好乘 $x^k$==。`,
            notes: [
              R`变系数线性方程一般难解，欧拉方程能通过换自变量化为常系数方程（教材 p347）`,
              R`$x^2y''+xy'+y=0$ 是；$x^2y''+y'+y=0$ 不是（$y'$ 前应是 $x$）`
            ],
            quiz: R`$x^2y''-2xy'+2y=x^3$ 是欧拉方程吗？`
          },
          {
            id: "p2", kind: "公式", name: R`变换 x = e^t 与 D 算子`, page: "教材 p348",
            body: R`令 $x=\mathrm e^t$，则 $\dfrac{\mathrm dy}{\mathrm dx}=\dfrac1x\dfrac{\mathrm dy}{\mathrm dt}$，$\dfrac{\mathrm d^2y}{\mathrm dx^2}=\dfrac1{x^2}\left(\dfrac{\mathrm d^2y}{\mathrm dt^2}-\dfrac{\mathrm dy}{\mathrm dt}\right)$。记 $\mathrm D=\frac{\mathrm d}{\mathrm dt}$：$$xy'=\mathrm Dy,\quad x^2y''=\mathrm D(\mathrm D-1)y,\quad x^ky^{(k)}=\mathrm D(\mathrm D-1)\cdots(\mathrm D-k+1)y.$$`,
            notes: [
              R`这里只在 $x>0$ 内求解；$x<0$ 时令 $x=-\mathrm e^t$，结果类似（教材 p348 脚注）`,
              R`!!$x^2y''$ 不是 $\mathrm D^2y$!!，要减去 $\mathrm Dy$`
            ],
            quiz: R`$x^3y'''$ 等于 D 的什么式子作用在 $y$ 上？`
          },
          {
            id: "p3", kind: "方法", name: R`解完换回 x`, page: "教材 p348–349",
            body: R`化成常系数方程后按 7.7、7.8 求解，最后 ==$t=\ln x$，$\mathrm e^{rt}=x^r$==。右端 $f(x)=x^m$ 变成 $\mathrm e^{mt}$，可用待定系数法。`,
            notes: [
              R`常用对照：$\mathrm e^{rt}\to x^r$，$t\mathrm e^{rt}\to x^r\ln x$，$\mathrm e^{\alpha t}\cos\beta t\to x^\alpha\cos(\beta\ln x)$`,
              R`教材例：$x^3y'''+x^2y''-4xy'=3x^2$，通解 $y=C_1+\frac{C_2}x+C_3x^3-\frac12x^2$`
            ],
            quiz: R`$t$ 的方程通解是 $C_1\mathrm e^{-t}+C_2\mathrm e^{-2t}$，换回 $x$ 是什么？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", name: "欧拉方程求通解", level: "期末",
        signal: R`每一项 $y^{(k)}$ 前恰好是 $x^k$ 乘常数`,
        example: { q: R`求欧拉方程 $x^3y'''+x^2y''-4xy'=3x^2$ 的通解。`, src: "教材 例 p348–349（教材标 *）" },
        idea: {
          key: R`令 $x=\mathrm e^t$，用 D 算子把每一项换掉，得到 $t$ 的常系数方程；右端 $3x^2=3\mathrm e^{2t}$。`,
          how: [R`++换元++ 写出 D 的方程`, R`++齐次通解++ 特征方程`, R`++特解++ 待定系数`, R`++换回 $x$++`],
          refs: [{ src: "教材 p348", text: R`把它代入欧拉方程(9-1)，便得一个以 $t$ 为自变量的常系数线性微分方程.在求出这个方程的解后，把 $t$ 换成 $\ln x$，即得原方程的解` }]
        },
        think: R`$\mathrm D(\mathrm D-1)(\mathrm D-2)+\mathrm D(\mathrm D-1)-4\mathrm D=\mathrm D^3-2\mathrm D^2-3\mathrm D$。`,
        first: R`$\dfrac{\mathrm d^3y}{\mathrm dt^3}-2\dfrac{\mathrm d^2y}{\mathrm dt^2}-3\dfrac{\mathrm dy}{\mathrm dt}=3\mathrm e^{2t}$`,
        steps: [
          R`++齐次++：$r^3-2r^2-3r=0$，$r=0,-1,3$，$Y=C_1+C_2\mathrm e^{-t}+C_3\mathrm e^{3t}=C_1+\dfrac{C_2}x+C_3x^3$`,
          R`++特解++：2 不是特征根，设 $y^*=b\mathrm e^{2t}=bx^2$，代入得 $b=-\dfrac12$`,
          R`**++下结论++** $y=C_1+\dfrac{C_2}x+C_3x^3-\dfrac12x^2$`
        ],
        pitfall: R`!!把 $x^3y'''$ 写成 $\mathrm D^3y$!!；要用 $\mathrm D(\mathrm D-1)(\mathrm D-2)$`,
        practice: "教材 习题7-9（p349）；吉米【1309】–【1311】"
      },
      {
        id: "t2", name: "二阶欧拉方程：直接写特征方程", level: "拔高",
        signal: R`$x^2y''+pxy'+qy=0$ 的填空题`,
        example: { q: R`欧拉方程 $x^2\dfrac{\mathrm d^2y}{\mathrm dx^2}+4x\dfrac{\mathrm dy}{\mathrm dx}+2y=0$（$x>0$）的通解为 ____。`, src: "张宇30讲 例15.20 p398" },
        idea: {
          key: R`特征方程 ==$r(r-1)+4r+2=0$==，求根后 $\mathrm e^{rt}\to x^r$。`,
          how: [R`++写特征方程++ $r(r-1)+pr+q=0$`, R`++求根++`, R`++写通解++ 用 $x^r$`],
          refs: [{ src: "教材 p348", text: R`$x^2y''=\mathrm D(\mathrm D-1)y$` }]
        },
        think: R`$r^2+3r+2=0$，$r=-1,-2$。`,
        first: R`$r(r-1)+4r+2=r^2+3r+2=0$`,
        steps: [R`**++下结论++** $y=\dfrac{C_1}x+\dfrac{C_2}{x^2}$`],
        pitfall: R`!!写成 $r^2+4r+2=0$!!，漏了 $x^2y''$ 对应 $r(r-1)$`,
        practice: "教材 习题7-9（p349）"
      }
    ],

    pitfalls: [
      { id: "e1", wrong: R`$x^2y''=\mathrm D^2y$`, why: R`$\frac{\mathrm d^2y}{\mathrm dx^2}=\frac1{x^2}\left(\frac{\mathrm d^2y}{\mathrm dt^2}-\frac{\mathrm dy}{\mathrm dt}\right)$，多一个 $-\mathrm Dy$`, right: R`$x^2y''=\mathrm D(\mathrm D-1)y$（教材 p348）`, test: R`$x^2y''+xy'+y=0$ 化成 $t$ 的方程是？`, ans: R`$\frac{\mathrm d^2y}{\mathrm dt^2}+y=0$，$y=C_1\cos\ln x+C_2\sin\ln x$`, link: "题型 1、知识点 2" },
      { id: "e2", wrong: R`解出 $y=C_1\mathrm e^{-t}+C_2\mathrm e^{-2t}$ 就交卷`, why: R`题目的自变量是 $x$`, right: R`换回：$y=\frac{C_1}x+\frac{C_2}{x^2}$`, test: R`$y=(C_1+C_2t)\mathrm e^t$ 换回 $x$？`, ans: R`$y=(C_1+C_2\ln x)x$`, link: "知识点 3" }
    ]
  });
})();
