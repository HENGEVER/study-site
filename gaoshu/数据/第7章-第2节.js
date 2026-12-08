/*
类型: 题型
标题: 高等数学 第7章 第2节 可分离变量的微分方程 —— 知识点和题型梳理
科目: 高等数学
写入者: 高等数学科目项目
创建日期: 2026-12-08
更新日期: 2026-12-08
状态: 完成

页码一律是印刷页，转换稿页码标记在每页末尾（标记前面的内容属于该页）。
教材 = 同济第八版上册（7.2 在 p295–301：对称形式、引例 p295，分离变量的推导 p296，隐式通解、例1、例2 p297，例3 p298，例4 p299–300，习题7-2 p301）。
武忠祥讲义 = 第4章（可分离变量 p154，题型一 例1 p158–159）。
武忠祥严选题 = 第7章（填空1–4 p54，答案 p62，只有答案）。
张宇30讲 = 第15讲（可分离变量 p381–382，例15.4、例15.5 p382）。
吉米 = 第12章 分离变量【1194】–【1207】。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "7.2",
    chapter: 7,
    title: "可分离变量的微分方程",
    pages: "教材 p295–301",
    sources: [
      "教材 第七章第二节 p295–301",
      "武忠祥讲义 第4章 可分离变量的方程 p154，题型一 例1(4) p158–159",
      "武忠祥严选题 第7章 填空1–3（p54，答案 p62）",
      "张宇30讲 第15讲 p381–382",
      "吉米 第12章【1194】–【1207】"
    ],
    updated: "2026-12-08",

    framework: {
      main: R`能写成 ==$g(y)\,\mathrm dy=f(x)\,\mathrm dx$== 的一阶方程叫可分离变量的方程：==把 $y$ 全搬到一边、$x$ 全搬到另一边，两边积分==，得到的隐式关系 $G(y)=F(x)+C$ 就是通解。两个细节：==除以含 $y$ 的式子时可能丢解==；==$\ln|y|=\ldots+C_1$ 可以直接写成 $y=C\mathrm e^{\ldots}$==。形如 $y'=f(ax+by+c)$ 的方程==令 $u=ax+by+c$== 就能化成可分离的。`,
      nodes: [
        { id: "FORM", go: "p1", col: 0, row: 0, kind: "func", label: "可分离形式", sub: R`$\frac{\mathrm dy}{\mathrm dx}=f(x)\varphi(y)$` },
        { id: "SEP", go: "p1", col: 1, row: 0, kind: "build", label: "分离变量", sub: R`$\frac{\mathrm dy}{\varphi(y)}=f(x)\,\mathrm dx$` },
        { id: "INT", go: "p2", col: 2, row: 0, kind: "build", label: "两边积分", sub: R`$G(y)=F(x)+C$（隐式通解）` },
        { id: "LOST", go: "p2", col: 1, row: 1, kind: "prop", label: "丢解", sub: R`$\varphi(y_0)=0$ 时 $y=y_0$ 也是解` },
        { id: "LN", go: "p3", col: 2, row: 1, kind: "prop", label: R`$\ln|y|$ 的常数`, sub: R`写成 $y=C\mathrm e^{F(x)}$` },
        { id: "SUB", go: "p4", col: 0, row: 1, kind: "map", label: R`$y'=f(ax+by+c)$`, sub: R`令 $u=ax+by+c$` }
      ],
      edges: [
        { from: "FORM", to: "SEP", label: "乘除移项" },
        { from: "SEP", to: "INT", label: "积分" },
        { from: "SEP", to: "LOST", label: "除以 φ(y) 时" },
        { from: "INT", to: "LN", label: "去对数" },
        { from: "SUB", to: "FORM", label: "换元化成" }
      ],
      keys: [
        { q: R`可分离变量方程怎么解？`, a: R`化成 ==$g(y)\,\mathrm dy=f(x)\,\mathrm dx$==，两边积分 ==$\int g(y)\,\mathrm dy=\int f(x)\,\mathrm dx$==，得到的 $G(y)=F(x)+C$ 叫==隐式通解==（教材 p296–297）。` },
        { q: R`分离变量时会丢什么？`, a: R`除以 $\varphi(y)$ 时默认 $\varphi(y)\neq0$；==$\varphi(y_0)=0$ 的常数函数 $y=y_0$ 也是解==，常常可以并进通解（如 $y=C\mathrm e^{x^2}$ 里 $C=0$），并不进去的要另外写出（教材 例1 p297）。` },
        { q: R`$y'=f(ax+by+c)$ 怎么办？`, a: R`令 ==$u=ax+by+c$==，则 $u'=a+bf(u)$，是可分离的（教材 7.4 例3 p311 同一思路；武忠祥讲义 例1(4) p159）。` }
      ]
    },

    points: [
      {
        group: "一、解法",
        items: [
          {
            id: "p1", kind: "方法", name: "可分离变量方程与分离变量法", page: "教材 p295–296",
            body: R`若一阶方程能写成 $$g(y)\,\mathrm dy=f(x)\,\mathrm dx,$$即 $\dfrac{\mathrm dy}{\mathrm dx}=f(x)\varphi(y)$ 或 $M_1(x)M_2(y)\,\mathrm dx+N_1(x)N_2(y)\,\mathrm dy=0$ 的形式，就叫==可分离变量的微分方程==。解法：==分离变量==后两端积分。`,
            notes: [
              R`判断方法：右端能拆成"只含 $x$ 的因子 × 只含 $y$ 的因子"。$y'=1+x+y^2+xy^2=(1+x)(1+y^2)$ 是可分离的（武忠祥严选题 填空2 p54）`,
              R`对称形式 $P\,\mathrm dx+Q\,\mathrm dy=0$ 里 $x$、$y$ 地位相同，也可以把 $x$ 当未知函数（教材 p295）`
            ],
            quiz: R`$y'=\mathrm e^{x-y}$ 可分离吗？分离后是什么？`
          },
          {
            id: "p2", kind: "定理", name: "隐式通解与丢失的解", page: "教材 p296–297",
            body: R`$g(y)$、$f(x)$ 连续时，$\int g(y)\,\mathrm dy=\int f(x)\,\mathrm dx$ 得到的 $$G(y)=F(x)+C$$ 叫方程的==隐式通解==，不必解出 $y$。由 $\frac{\mathrm dy}{\mathrm dx}=f(x)\varphi(y)$ 分离时要求 ==$\varphi(y)\neq0$==；若 $\varphi(y_0)=0$，则 ==$y\equiv y_0$ 也是解==。`,
            notes: [
              R`教材引例 $y'=2xy^2$：通解 $y=-\frac1{x^2+C}$，而 $y=0$ 也是解，但不在通解里（p295–296）`,
              R`初值问题若给 $y(x_0)=y_0$ 且 $\varphi(y_0)=0$，答案就是 $y\equiv y_0$`
            ],
            quiz: R`$y'=y\ln y$ 有哪个常数解？`
          },
          {
            id: "p3", kind: "方法", name: R`ln|y| 的常数怎样处理`, page: "教材 例1 p297",
            body: R`分离后常得到 $\ln|y|=F(x)+C_1$，即 $y=\pm\mathrm e^{C_1}\mathrm e^{F(x)}$。$\pm\mathrm e^{C_1}$ 是任意非零常数，再加上常数解 $y=0$，统一写成 $$y=C\mathrm e^{F(x)}\quad(C\text{ 为任意常数}).$$`,
            notes: [
              R`熟练后可以直接写 $\ln y=F(x)+\ln C$，省去绝对值（武忠祥讲义 p154）`,
              R`教材例1：$\frac{\mathrm dy}{\mathrm dx}=2xy$ 的通解 $y=C\mathrm e^{x^2}$`
            ],
            quiz: R`$\frac{\mathrm dy}{\mathrm dx}=\frac yx$ 的通解是什么？`
          },
          {
            id: "p4", kind: "方法", name: R`y' = f(ax+by+c)：换元化成可分离`, page: "武忠祥讲义 题型一 例1(4) p158–159；张宇30讲 例15.5 p382",
            body: R`令 $u=ax+by+c$，则 $u'=a+by'=a+bf(u)$，即 $$\frac{\mathrm du}{a+bf(u)}=\mathrm dx,$$分离变量求出 $u$，再代回 $u=ax+by+c$。`,
            notes: [
              R`例：$y'=\cos(x+y)$，令 $u=x+y$：$\frac{\mathrm du}{1+\cos u}=\mathrm dx$，$\tan\frac u2=x+C$，即 $\tan\frac{x+y}2=x+C$`,
              R`同样的思路：$y'=\frac1{x+y}$ 令 $u=x+y$（教材 7.4 例3 p311）`
            ],
            quiz: R`$y'=(x+y)^2$ 令什么？化成什么方程？`
          }
        ]
      },
      {
        group: "二、应用",
        items: [
          {
            id: "p5", kind: "方法", name: "按变化率列方程：衰变、冷却、阻力", page: "教材 例2 p297，例3 p298，例4 p299–300",
            body: R`"$M$ 的变化速度与 $M$ 成正比" ⇒ ==$\frac{\mathrm dM}{\mathrm dt}=-\lambda M$==（减少取负号），解得 $M=M_0\mathrm e^{-\lambda t}$。跳伞：$m\frac{\mathrm dv}{\mathrm dt}=mg-kv$，$v=\frac{mg}k\left(1-\mathrm e^{-\frac kmt}\right)$。`,
            notes: [
              R`列方程三步：==设未知函数、按物理定律写导数关系、写初值条件==`,
              R`减少的量要加负号，常数 $\lambda>0$`
            ],
            quiz: R`冷却定律"温度变化率与温差成正比"写成方程是什么？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", name: "分离变量求通解", level: "期末",
        signal: R`方程能整理成 $M_1(x)M_2(y)\,\mathrm dx+N_1(x)N_2(y)\,\mathrm dy=0$`,
        example: { q: R`求方程 $(xy^2+x)\,\mathrm dx+(y-x^2y)\,\mathrm dy=0$ 的通解。`, src: "武忠祥严选题 第7章 填空1 p54（答案 p62）" },
        idea: {
          key: R`==先提公因式==，看出 $x$ 的因子和 $y$ 的因子，再分离、积分；结果用 $\ln$ 合并成乘积形式。`,
          how: [R`++提因式++：$x(y^2+1)\,\mathrm dx=y(x^2-1)\,\mathrm dy$`, R`++分离++：$\frac{y}{y^2+1}\mathrm dy=\frac{x}{x^2-1}\mathrm dx$`, R`++积分并整理++`],
          refs: [{ src: "教材 p297", text: R`那么(2-5)式两端积分后得到的关系式(2-6)，就用隐式给出了方程(2-5)的解` }]
        },
        think: R`两边都是 $\frac{u'}{u}$ 型，积分出 $\frac12\ln$。`,
        first: R`$x(y^2+1)\,\mathrm dx=y(x^2-1)\,\mathrm dy$，分离得 $\dfrac{y\,\mathrm dy}{1+y^2}=\dfrac{x\,\mathrm dx}{x^2-1}$`,
        steps: [
          R`++积分++：$\dfrac12\ln(1+y^2)=\dfrac12\ln|x^2-1|+\dfrac12\ln|C|$`,
          R`**++下结论++** $y^2+1=C(x^2-1)$`
        ],
        pitfall: R`!!移项时符号弄错!!：$(y-x^2y)\,\mathrm dy=-x(y^2+1)\,\mathrm dx$，左边是 $y(1-x^2)$，移成 $y(x^2-1)$ 时右边负号要消掉`,
        practice: "教材 例1（p297）、习题7-2 第1题（p301）；武忠祥严选题 填空2（p54）；吉米【1194】–【1207】"
      },
      {
        id: "t2", name: "分离变量求特解", level: "期末",
        signal: R`可分离方程，附带 $y|_{x=x_0}=y_0$`,
        example: { q: R`求方程 $\dfrac{x}{1+y}\,\mathrm dx-\dfrac{y}{1+x}\,\mathrm dy=0$ 满足 $y|_{x=0}=1$ 的特解。`, src: "武忠祥严选题 第7章 填空3 p54（答案 p62）" },
        idea: {
          key: R`分离、积分得隐式通解，==代初值定常数==；隐式解不必解出 $y$。`,
          how: [R`++分离++：两边同乘 $(1+x)(1+y)$`, R`++积分++`, R`++代初值++`],
          refs: [{ src: "教材 p293", text: R`确定了通解中的任意常数以后，就得到微分方程的特解.` }]
        },
        think: R`乘 $(1+x)(1+y)$ 后变成 $x(1+x)\,\mathrm dx=y(1+y)\,\mathrm dy$。`,
        first: R`$x(1+x)\,\mathrm dx=y(1+y)\,\mathrm dy$`,
        steps: [
          R`++积分++：$\dfrac{x^2}2+\dfrac{x^3}3=\dfrac{y^2}2+\dfrac{y^3}3+C$`,
          R`++代 $x=0$，$y=1$++：$C=-\dfrac56$`,
          R`**++下结论++** $\dfrac12y^2+\dfrac13y^3=\dfrac12x^2+\dfrac13x^3+\dfrac56$`
        ],
        pitfall: R`代初值时!!常数放在哪一边要和积分时一致!!，否则符号会错`,
        practice: "教材 习题7-2 第2题（p301）；张宇30讲 例15.4（p382）"
      },
      {
        id: "t3", name: R`y' = f(x+y) 型：整体换元`, level: "期末",
        signal: R`右端是 ==$x+y$ 或 $ax+by+c$ 的函数==，直接分不开`,
        example: { q: R`求方程 $y'=\cos(x+y)$ 的通解。`, src: "武忠祥讲义 题型一 例1(4) p158–159" },
        idea: {
          key: R`令 ==$u=x+y$==，$u'=1+y'=1+\cos u$，变成可分离的。`,
          how: [R`++换元++：$u=x+y$，$y'=u'-1$`, R`++分离++：$\frac{\mathrm du}{1+\cos u}=\mathrm dx$`, R`++积分回代++`],
          refs: [{ src: "武忠祥讲义 p159", text: R`令 $x+y=u$` }]
        },
        think: R`$1+\cos u=2\cos^2\frac u2$，$\int\frac{\mathrm du}{2\cos^2\frac u2}=\tan\frac u2$。`,
        first: R`$\dfrac{\mathrm du}{1+\cos u}=\mathrm dx$`,
        steps: [
          R`++积分++：$\tan\dfrac u2=x+C$`,
          R`**++下结论++** $\tan\dfrac{x+y}2=x+C$；另有 $x+y=(2k+1)\pi$ 也是解（$1+\cos u=0$）`
        ],
        pitfall: R`换元后!!忘了 $y'=u'-1$!!，写成 $u'=\cos u$`,
        practice: "教材 7.4 例3（p311）；张宇30讲 例15.5（p382）"
      },
      {
        id: "t4", name: "按变化率列方程求解", level: "期末",
        signal: R`"变化速度与……成正比"，衰变、冷却、繁殖、阻力`,
        example: { q: R`铀的衰变速度与当时未衰变的铀原子的含量 $M$ 成正比。已知 $t=0$ 时铀的含量为 $M_0$，求在衰变过程中铀含量 $M(t)$ 随时间 $t$ 变化的规律。`, src: "教材 例2 p297" },
        idea: {
          key: R`衰变速度就是 $\frac{\mathrm dM}{\mathrm dt}$，==减少所以取负号==：$\frac{\mathrm dM}{\mathrm dt}=-\lambda M$（$\lambda>0$）。`,
          how: [R`++列方程++和初值 $M|_{t=0}=M_0$`, R`++分离积分++`, R`++定常数++`],
          refs: [{ src: "教材 p297", text: R`$\lambda$ 前置负号是由于当 $t$ 增加时 $M$ 单调减少，即 $\frac{\mathrm dM}{\mathrm dt}<0$ 的缘故.` }]
        },
        think: R`和 $y'=ky$ 一样，解是指数函数。`,
        first: R`$\dfrac{\mathrm dM}{M}=-\lambda\,\mathrm dt$`,
        steps: [
          R`++积分++：$\ln M=-\lambda t+\ln C$，$M=C\mathrm e^{-\lambda t}$`,
          R`++代初值++：$C=M_0$`,
          R`**++下结论++** $M=M_0\mathrm e^{-\lambda t}$`
        ],
        pitfall: R`!!漏了负号!!，得到含量随时间增长`,
        practice: "教材 例3、例4（p298–300）、习题7-2 第3–7题（p301）；武忠祥讲义 题型三 例4 冷却（p167）"
      }
    ],

    pitfalls: [
      { id: "e1", wrong: R`$y'=2xy^2$ 分离得 $-\frac1y=x^2+C$，"全部解"就是 $y=-\frac1{x^2+C}$`, why: R`分离时除以了 $y^2$，默认 $y\neq0$；而 $y\equiv0$ 显然满足方程`, right: R`通解 $y=-\frac1{x^2+C}$，另有解 $y=0$（教材 p295–296）`, test: R`$y'=y^2$ 满足 $y(0)=0$ 的解是什么？`, ans: R`$y\equiv0$`, link: "知识点 2" },
      { id: "e2", wrong: R`$\frac{\mathrm dy}y=2x\,\mathrm dx$ 积分得 $\ln y=x^2+C$，所以 $y=\mathrm e^{x^2}+C$`, why: R`$\mathrm e^{x^2+C}=\mathrm e^C\mathrm e^{x^2}$，常数是乘在外面，不是加在后面`, right: R`$y=C\mathrm e^{x^2}$（教材 例1 p297）`, test: R`$y'=-y$ 满足 $y(0)=3$ 的解？`, ans: R`$y=3\mathrm e^{-x}$`, link: "题型 1、知识点 3" },
      { id: "e3", wrong: R`$y'=\cos(x+y)$，令 $u=x+y$ 得 $u'=\cos u$`, why: R`$u'=1+y'$，换元时漏了 1`, right: R`$u'=1+\cos u$，再分离（武忠祥讲义 p159）`, test: R`$y'=(x+y)^2$ 令 $u=x+y$ 后方程是？`, ans: R`$u'=1+u^2$，$\arctan(x+y)=x+C$`, link: "题型 3、知识点 4" }
    ]
  });
})();
