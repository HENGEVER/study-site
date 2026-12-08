/*
类型: 题型
标题: 高等数学 第7章 第5节 可降阶的高阶微分方程 —— 知识点和题型梳理
科目: 高等数学
写入者: 高等数学科目项目
创建日期: 2026-12-08
更新日期: 2026-12-08
状态: 完成

页码一律是印刷页，转换稿页码标记在每页末尾（标记前面的内容属于该页）。
教材 = 同济第八版上册（7.5 在 p314–322：y^(n)=f(x) 型 p314–315，例1、例2 p315–316，y''=f(x,y') 型 p316，例3、例4 p317–318，
y''=f(y,y') 型、例5 p319–320，例6 p320–321，习题7-5 p322）。
武忠祥讲义 = 第4章（可降阶 p155–156，题型一 例2 p160）。
武忠祥严选题 = 第7章（填空11 p56，解答8 p59，答案 p62）。
张宇30讲 = 第15讲（可降阶 p386–388，例15.12 p387，例15.13 p388）。
吉米 = 第12章 可降阶【1255】–【1275】。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "7.5",
    chapter: 7,
    title: "可降阶的高阶微分方程",
    pages: "教材 p314–322",
    sources: [
      "教材 第七章第五节 p314–322",
      "武忠祥讲义 第4章 可降阶的高阶方程 p155–156，题型一 例2 p160",
      "武忠祥严选题 第7章 填空11（p56），解答8（p59），答案 p62",
      "张宇30讲 第15讲 可降阶 p386–388",
      "吉米 第12章【1255】–【1275】"
    ],
    updated: "2026-12-08",

    framework: {
      main: R`三种二阶方程能==降成一阶==：右端只含 $x$ 的 ==$y^{(n)}=f(x)$ 连续积分 $n$ 次==；不含 $y$ 的 ==$y''=f(x,y')$ 令 $y'=p(x)$，$y''=p'$==；不含 $x$ 的 ==$y''=f(y,y')$ 令 $y'=p(y)$，$y''=p\frac{\mathrm dp}{\mathrm dy}$==。关键是==先看缺谁==，再选代换；求特解时==每降一阶就代一次初值定常数==，常能大大简化。`,
      nodes: [
        { id: "N", go: "p1", col: 0, row: 0, kind: "func", label: R`$y^{(n)}=f(x)$`, sub: R`连续积分 $n$ 次` },
        { id: "NOY", go: "p2", col: 1, row: 0, kind: "func", label: R`$y''=f(x,y')$`, sub: R`缺 $y$：$y'=p(x)$` },
        { id: "NOX", go: "p3", col: 2, row: 0, kind: "func", label: R`$y''=f(y,y')$`, sub: R`缺 $x$：$y'=p(y)$` },
        { id: "P1", go: "p2", col: 1, row: 1, kind: "build", label: R`$y''=p'$`, sub: R`关于 $x$、$p$ 的一阶方程` },
        { id: "P2", go: "p3", col: 2, row: 1, kind: "build", label: R`$y''=p\frac{\mathrm dp}{\mathrm dy}$`, sub: R`关于 $y$、$p$ 的一阶方程` },
        { id: "INIT", go: "p4", col: 1, row: 2, kind: "prop", label: "及时定常数", sub: "降一阶代一次初值" }
      ],
      edges: [
        { from: "N", to: "NOY", label: "也可看成" },
        { from: "NOY", to: "P1", label: "代换" },
        { from: "NOX", to: "P2", label: "链式法则" },
        { from: "P1", to: "INIT", label: "求特解时" },
        { from: "P2", to: "INIT", label: "求特解时" }
      ],
      keys: [
        { q: R`三种可降阶方程各用什么代换？`, a: R`$y^{(n)}=f(x)$：==直接积分 $n$ 次==；$y''=f(x,y')$（==不显含 $y$==）：令 $y'=p$，$y''=\frac{\mathrm dp}{\mathrm dx}$；$y''=f(y,y')$（==不显含 $x$==）：令 $y'=p$，==$y''=p\frac{\mathrm dp}{\mathrm dy}$==（教材 p314–319）。` },
        { q: R`为什么缺 $x$ 时 $y''=p\frac{\mathrm dp}{\mathrm dy}$？`, a: R`把 $p$ 看成 $y$ 的函数，由复合函数求导 ==$y''=\frac{\mathrm dp}{\mathrm dx}=\frac{\mathrm dp}{\mathrm dy}\cdot\frac{\mathrm dy}{\mathrm dx}=p\frac{\mathrm dp}{\mathrm dy}$==，方程里就只剩 $y$ 和 $p$（教材 p319）。` },
        { q: R`求特解时有什么技巧？`, a: R`求出 $p=\varphi(x,C_1)$ 或 $p=\varphi(y,C_1)$ 后==立刻用 $y'$ 的初值定 $C_1$==，再积分第二次，常能避免难积的式子（教材 例3 p317；武忠祥讲义 例2(2) p160）。` }
      ]
    },

    points: [
      {
        group: "一、三种类型",
        items: [
          {
            id: "p1", kind: "方法", name: R`y^(n) = f(x) 型`, page: "教材 p314–315，例1 p315",
            body: R`右端只含 $x$，连续积分 $n$ 次：$$y^{(n-1)}=\int f(x)\,\mathrm dx+C_1,\quad y^{(n-2)}=\int\left[\int f(x)\,\mathrm dx+C_1\right]\mathrm dx+C_2,\ \cdots$$得到含 $n$ 个任意常数的通解。`,
            notes: [
              R`教材例1：$y'''=\mathrm e^{2x}-\cos x$，通解 $y=\frac18\mathrm e^{2x}+\sin x+C_1x^2+C_2x+C_3$`,
              R`每积一次就加一个常数，!!别漏!!；常数前的系数（如 $\frac C2$）可以并进新常数`
            ],
            quiz: R`$y''=x$ 的通解？`
          },
          {
            id: "p2", kind: "方法", name: R`y'' = f(x, y') 型（不显含 y）`, page: "教材 p316，例3 p317",
            body: R`设 $y'=p$，则 $y''=\dfrac{\mathrm dp}{\mathrm dx}=p'$，方程化为==关于 $x$、$p$ 的一阶方程== $p'=f(x,p)$。求出 $p=\varphi(x,C_1)$ 后，再积分 $$y=\int\varphi(x,C_1)\,\mathrm dx+C_2.$$`,
            notes: [
              R`降阶后的一阶方程常是可分离或线性：$xy''=y'+x^2$ 令 $p=y'$ 得线性方程 $p'-\frac px=x$（武忠祥严选题 解答8 p59）`,
              R`教材例4（悬链线）：$y''=\frac1a\sqrt{1+y'^2}$ 也是这一型，解得 $y=\frac a2\left(\mathrm e^{\frac xa}+\mathrm e^{-\frac xa}\right)$`
            ],
            quiz: R`$(1+x^2)y''=2xy'$ 令 $p=y'$ 后是什么方程？`
          },
          {
            id: "p3", kind: "方法", name: R`y'' = f(y, y') 型（不显含 x）`, page: "教材 p319，例5 p319–320",
            body: R`设 $y'=p$，==把 $p$ 看成 $y$ 的函数==：$$y''=\frac{\mathrm dp}{\mathrm dx}=\frac{\mathrm dp}{\mathrm dy}\cdot\frac{\mathrm dy}{\mathrm dx}=p\frac{\mathrm dp}{\mathrm dy},$$方程化为 $p\frac{\mathrm dp}{\mathrm dy}=f(y,p)$。求出 $p=\varphi(y,C_1)$ 后分离变量：$\int\frac{\mathrm dy}{\varphi(y,C_1)}=x+C_2$。`,
            notes: [
              R`!!缺 $x$ 时不能写 $y''=p'$!!，那样方程里同时有 $x$、$y$、$p$，降不了阶`,
              R`约去 $p$ 时会丢掉 $p=0$，即 $y=C$ 的解，要检查（教材 例5 p319）`,
              R`教材例5：$yy''-y'^2=0$，通解 $y=C_2\mathrm e^{C_1x}$`
            ],
            quiz: R`$y''=2yy'$ 用哪种代换？`
          },
          {
            id: "p4", kind: "方法", name: "求特解：降一阶定一个常数", page: "教材 例3 p317；武忠祥讲义 例2(2) p160；张宇30讲 例15.12 p387",
            body: R`二阶初值问题 $y(x_0)=y_0$，$y'(x_0)=y_1$：解出 $p=y'$ 的表达式后，==马上用 $y'(x_0)=y_1$ 定 $C_1$==，再积分一次用 $y(x_0)=y_0$ 定 $C_2$。缺 $x$ 型里 $p$ 是 $y$ 的函数，定 $C_1$ 时要用==同一点处的 $y$ 和 $y'$==：$p|_{y=y_0}=y_1$。`,
            notes: [
              R`这样做的好处：$C_1$ 定成具体数后，第二次积分常常变简单（$p^2=y^2+Cy$ 定出 $C=0$ 后 $p=\pm y$）`,
              R`开方时 $\pm$ 号由 $y_1$ 的符号决定`
            ],
            quiz: R`$2yy''=y'^2+y^2$，$y(0)=1$，$y'(0)=-1$，求出 $p^2=y(y+C)$ 后 $C$ 等于几？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", name: "逐次积分", level: "期末",
        signal: R`$y^{(n)}=$ 只含 $x$ 的式子`,
        example: { q: R`求微分方程 $y'''=\mathrm e^{2x}-\cos x$ 的通解。`, src: "教材 例1 p315" },
        idea: {
          key: R`连续积分三次，==每次加一个常数==。`,
          how: [R`++积分一次++ 得 $y''$`, R`++再积分++ 得 $y'$`, R`++再积分++ 得 $y$`],
          refs: [{ src: "教材 p315", text: R`依此法继续进行，接连积分 $n$ 次，便得方程(5-2)的含有 $n$ 个任意常数的通解.` }]
        },
        think: R`$\int\mathrm e^{2x}=\frac12\mathrm e^{2x}$，$\int\cos x=\sin x$。`,
        first: R`$y''=\dfrac12\mathrm e^{2x}-\sin x+C$`,
        steps: [
          R`++第二次++：$y'=\dfrac14\mathrm e^{2x}+\cos x+Cx+C_2$`,
          R`**++下结论++** $y=\dfrac18\mathrm e^{2x}+\sin x+C_1x^2+C_2x+C_3$（$C_1=\frac C2$）`
        ],
        pitfall: R`!!$-\cos x$ 积分写成 $\sin x$!!（应为 $-\sin x$），符号来回容易错`,
        practice: "教材 例2（p315–316）、习题7-5 第1(1)–(3)题（p322）"
      },
      {
        id: "t2", name: R`缺 y：令 y' = p(x)`, level: "期末",
        signal: R`方程里有 $x$、$y'$、$y''$，==没有 $y$==`,
        example: { q: R`求微分方程 $(1+x^2)y''=2xy'$ 满足初值条件 $y|_{x=0}=1$，$y'|_{x=0}=3$ 的特解。`, src: "教材 例3 p317" },
        idea: {
          key: R`令 $y'=p$，$y''=p'$，得可分离方程 $\frac{\mathrm dp}p=\frac{2x}{1+x^2}\mathrm dx$；==先用 $y'(0)=3$ 定 $C_1$==。`,
          how: [R`++代换++ $p=y'$`, R`++解一阶方程++ 得 $p$`, R`++定 $C_1$++`, R`++积分++ 定 $C_2$`],
          refs: [{ src: "教材 p316", text: R`如果我们设 $y'=p$，那么 $y''=\frac{\mathrm dp}{\mathrm dx}=p'$，而方程(5-7)就成为 $p'=f(x,p)$.` }]
        },
        think: R`$\int\frac{2x}{1+x^2}\mathrm dx=\ln(1+x^2)$。`,
        first: R`$p=y'=C_1(1+x^2)$，由 $y'(0)=3$ 得 $C_1=3$`,
        steps: [
          R`++积分++：$y=x^3+3x+C_2$`,
          R`++代 $y(0)=1$++：$C_2=1$`,
          R`**++下结论++** $y=x^3+3x+1$`
        ],
        pitfall: R`!!两个常数都留到最后才定!!，这里虽然也能做，但遇到 $p$ 的表达式复杂时会积不出来`,
        practice: "教材 例4（p317–318）、习题7-5 第1(4)–(6)、第3题（p322）；武忠祥严选题 解答8（p59）；武忠祥讲义 例2(1)（p160）"
      },
      {
        id: "t3", name: R`缺 x：令 y' = p(y)，y'' = p dp/dy`, level: "期末",
        signal: R`方程里有 $y$、$y'$、$y''$，==没有 $x$==`,
        example: { q: R`求微分方程 $yy''-y'^2=0$ 的通解。`, src: "教材 例5 p319–320" },
        idea: {
          key: R`令 $y'=p(y)$，==$y''=p\frac{\mathrm dp}{\mathrm dy}$==，方程变成 $y$、$p$ 的可分离方程。`,
          how: [R`++代换++`, R`++解一阶方程++ 得 $p=\varphi(y,C_1)$`, R`++再分离变量++ $\frac{\mathrm dy}{\varphi(y,C_1)}=\mathrm dx$`],
          refs: [{ src: "教材 p319", text: R`我们令 $y'=p$，并利用复合函数的求导法则把 $y''$ 化为对 $y$ 的导数，即 $y''=\frac{\mathrm dp}{\mathrm dx}=\frac{\mathrm dp}{\mathrm dy}\cdot\frac{\mathrm dy}{\mathrm dx}=p\frac{\mathrm dp}{\mathrm dy}$.` }]
        },
        think: R`代入得 $yp\frac{\mathrm dp}{\mathrm dy}-p^2=0$，$y\neq0$，$p\neq0$ 时约去 $p$。`,
        first: R`$\dfrac{\mathrm dp}p=\dfrac{\mathrm dy}y$，$p=C_1y$`,
        steps: [
          R`++再分离++：$\dfrac{\mathrm dy}y=C_1\,\mathrm dx$，$\ln|y|=C_1x+C_2'$`,
          R`**++下结论++** $y=C_2\mathrm e^{C_1x}$（$C_1=0$ 时含 $p=0$ 的解 $y=C$）`
        ],
        pitfall: R`!!写成 $y''=\frac{\mathrm dp}{\mathrm dx}$!!，方程里 $x$、$y$、$p$ 三个变量都有，降不了阶`,
        practice: "教材 例6（p320–321）、习题7-5 第1(7)–(10)题（p322）；武忠祥严选题 填空11（p56）；张宇30讲 例15.13（p388）；吉米【1255】–【1275】"
      },
      {
        id: "t4", name: "缺 x 型的特解：用同一点的 y 和 y′ 定常数", level: "拔高",
        signal: R`缺 $x$ 的二阶方程，给 $y(0)$、$y'(0)$`,
        example: { q: R`求方程 $2yy''=y'^2+y^2$ 满足 $y(0)=1$，$y'(0)=-1$ 的特解。`, src: "武忠祥讲义 题型一 例2(2) p160" },
        idea: {
          key: R`令 $y'=p(y)$，再令 $w=p^2$ 变成线性方程；==$x=0$ 时 $y=1$、$p=-1$==，马上定常数。`,
          how: [R`++代换++ $y''=p\frac{\mathrm dp}{\mathrm dy}$`, R`++令 $w=p^2$++：$y\frac{\mathrm dw}{\mathrm dy}=w+y^2$`, R`++定 $C_1$++ 再积分`],
          refs: [{ src: "武忠祥讲义 p160", text: R`令 $y'=p$，$y''=\frac{\mathrm dp}{\mathrm dy}p$` }]
        },
        think: R`$2yp\frac{\mathrm dp}{\mathrm dy}=p^2+y^2$，$2p\frac{\mathrm dp}{\mathrm dy}=\frac{\mathrm dw}{\mathrm dy}$。`,
        first: R`$\dfrac{\mathrm dw}{\mathrm dy}-\dfrac wy=y$，解得 $w=p^2=y(y+C_1)$`,
        steps: [
          R`++定 $C_1$++：$y=1$ 时 $p^2=1$，$1=1+C_1$，$C_1=0$，$p^2=y^2$`,
          R`++取符号++：$p(1)=-1<0$，所以 $y'=-y$`,
          R`**++下结论++** $y=\mathrm e^{-x}$`
        ],
        pitfall: R`!!开方时两个符号都保留!!，得到 $y=\mathrm e^{x}$ 这样不满足 $y'(0)=-1$ 的解`,
        practice: "张宇30讲 例15.12、例15.13（p387–388）"
      }
    ],

    pitfalls: [
      { id: "e1", wrong: R`$yy''-y'^2=0$：令 $y'=p$，$y''=p'$，得 $yp'-p^2=0$`, why: R`方程不显含 $x$，$p'=\frac{\mathrm dp}{\mathrm dx}$ 里仍含 $x$，与 $y$、$p$ 三个变量混在一起`, right: R`缺 $x$ 时把 $p$ 看成 $y$ 的函数：$y''=p\frac{\mathrm dp}{\mathrm dy}$（教材 p319）`, test: R`$y''=f(x,y')$ 型能不能也用 $y''=p\frac{\mathrm dp}{\mathrm dy}$？`, ans: R`不能，方程含 $x$；要用 $y''=p'$`, link: "题型 3、知识点 3" },
      { id: "e2", wrong: R`$y'''=\mathrm e^{2x}$ 的通解 $y=\frac18\mathrm e^{2x}+C$`, why: R`三阶方程要三个独立常数，每积分一次都要加`, right: R`$y=\frac18\mathrm e^{2x}+C_1x^2+C_2x+C_3$`, test: R`$y''=\sin x$ 的通解？`, ans: R`$y=-\sin x+C_1x+C_2$`, link: "题型 1、知识点 1" },
      { id: "e3", wrong: R`$yy''-y'^2=0$ 约去 $p$ 后，漏掉 $p=0$`, why: R`$p=0$ 即 $y=C$ 也满足方程`, right: R`检查：$y=C$ 已包含在 $y=C_2\mathrm e^{C_1x}$（$C_1=0$）中；不包含时要单独写出`, test: R`$y''=y'^2$ 有没有常数解？`, ans: R`有，$y=C$`, link: "知识点 3" }
    ]
  });
})();
