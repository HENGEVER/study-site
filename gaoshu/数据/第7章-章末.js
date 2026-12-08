/*
类型: 章末
标题: 高等数学 第7章 微分方程 —— 章末考研提升
科目: 高等数学
写入者: 高等数学科目项目
创建日期: 2026-12-08
更新日期: 2026-12-08
状态: 完成

页码一律是印刷页（转换稿标记在页末）。
武忠祥 = 武忠祥高等数学辅导讲义（强化）第4章 常微分方程（方程类型 p154–157；题型二 综合题：例1 p162，例2、例3 p163，例4、例5 p164，例5 注、例6 p165；
题型三 应用题：例1 p165–166，例2、例3 p166，例4 p167）。
严选题 = 武忠祥基础篇严选题 第7章（选择1 p53，解答5 p58，解答13、14 p60，解答15–17 p61，答案 p62）。
所有结果都用 sympy 验算过。
*/
(function () {
  const R = String.raw;
  KB.addChapterEnd({
    chapter: 7,
    pages: "武忠祥 第4章 p154–167；严选题 第7章 p53–62",
    sources: [
      "武忠祥 第4章 题型二 综合题 例2–例6（p163–165），题型三 应用题 例1–例3（p165–166）",
      "严选题 第7章 选择1，解答5、13–17（p53–61，答案 p62）"
    ],
    updated: "2026-12-08",

    mindmap: {
      title: "全章思维导图",
      main: R`一条主线：==先认方程类型，再套对应解法==。一阶（7.2–7.4）看能否==分离变量、化成 $y/x$、写成线性==；二阶先看==能否降阶==（7.5），线性方程按==解的结构==（7.6）拆成齐次通解加特解，常系数用==特征方程和待定系数==（7.7–7.8）。期末不考本章，考研常考的是==积分方程、函数方程和几何应用==，难点都在==列方程==。`,
      root: "第七章 微分方程",
      go: "7.1",
      branches: [
        { label: "基本概念", go: "7.1", kids: [
          { label: "7.1 阶、解、通解、特解", go: "7.1", kids: [
            { label: "通解与特解", go: "7.1:p2" },
            { label: "初值问题", go: "7.1:p3" }
          ] }
        ] },
        { label: "一阶方程", go: "7.2", kids: [
          { label: "7.2 可分离变量", go: "7.2:p1" },
          { label: "7.3 齐次方程", go: "7.3:p2" },
          { label: "7.4 一阶线性", go: "7.4:p4", kids: [
            { label: "通解公式", go: "7.4:p4" },
            { label: "x 当未知函数", go: "7.4:p5" },
            { label: "伯努利方程", go: "7.4:p6" }
          ] }
        ] },
        { label: "高阶方程", go: "7.5", kids: [
          { label: "7.5 可降阶", go: "7.5", kids: [
            { label: "缺 y", go: "7.5:p2" },
            { label: "缺 x", go: "7.5:p3" }
          ] },
          { label: "7.6 解的结构", go: "7.6:p5" },
          { label: "7.7 常系数齐次", go: "7.7:p1" },
          { label: "7.8 常系数非齐次", go: "7.8:p2" },
          { label: "7.9 欧拉方程", go: "7.9:p2" },
          { label: "7.10 方程组", go: "7.10:p2" }
        ] },
        { label: "考研提升（本页）", go: "b1", kids: [
          { label: "① 积分方程与函数方程", go: "b1" },
          { label: "② 变量代换", go: "b2" },
          { label: "③ 不解方程求积分", go: "b3" },
          { label: "④ 几何应用题", go: "b4" }
        ] }
      ]
    },

    sectionLinks: {
      "7.1": ["t6", "t7", "t8"],
      "7.4": ["t3", "t6"],
      "7.5": ["t7", "t8"],
      "7.7": ["t2", "t5"],
      "7.8": ["t1", "t4"]
    },

    blocks: [
      { id: "b1", name: "① 积分方程与函数方程" },
      { id: "b2", name: "② 变量代换" },
      { id: "b3", name: "③ 不解方程求积分" },
      { id: "b4", name: "④ 几何应用题" }
    ],

    framework: {
      title: "考研题型板块",
      main: R`四个板块：①未知函数藏在==变限积分或函数方程==里，==求导化成微分方程==，同时从原式里==挖出初值==；②题目给了代换（反函数、$x=\ln t$），按==链式法则==把导数换掉；③要求 $\int_0^{+\infty}y\,\mathrm dx$ 时，==用方程本身把 $y$ 写成导数==，不必解出 $y$；④几何题把切线、面积、截距==翻译成等式==，再求导。`,
      nodes: [
        { id: "B1", go: "b1", col: 0, row: 0, kind: "map", label: "① 积分方程与函数方程", sub: "求导 · 挖初值" },
        { id: "B2", go: "b2", col: 1, row: 0, kind: "func", label: "② 变量代换", sub: "反函数 · 链式法则" },
        { id: "B3", go: "b3", col: 2, row: 0, kind: "func", label: "③ 不解方程求积分", sub: "用方程换掉 y" },
        { id: "B4", go: "b4", col: 3, row: 0, kind: "func", label: "④ 几何应用题", sub: "切线 · 面积 · 列等式" }
      ],
      edges: [
        { from: "B1", to: "B2", label: "化成方程" },
        { from: "B2", to: "B3", label: "解的性质" },
        { from: "B3", to: "B4", label: "列方程" }
      ],
      keys: [
        { q: R`积分方程里有 $\int_0^x(x-t)f(t)\,\mathrm dt$ 怎么办？`, a: R`先==把 $x$ 提到积分号外==：$x\int_0^xf\,\mathrm dt-\int_0^xtf\,\mathrm dt$，再求导；==在原式和每次求导后的式子里令 $x=0$==，得到初值（武忠祥 题型二 例2 p163）。` },
        { q: R`积分里是 $f(t-x)$ 或 $f(xt)$ 怎么办？`, a: R`==先换元==把 $x$ 从 $f$ 里移到积分限上，再求导（武忠祥 题型二 例1 p162、例3 p163）。` },
        { q: R`几何应用题的切线截距、面积怎么写？`, a: R`切线 $Y-y=y'(X-x)$：令 $X=0$ 得 ==$y$ 轴截距 $y-xy'$==，令 $Y=0$ 得 ==$x$ 轴交点 $x-\frac y{y'}$==；曲边梯形面积写成 $\int_0^xf(t)\,\mathrm dt$，然后==两边求导==（武忠祥 题型三 p165–166）。` }
      ]
    },

    points: [
      {
        group: "〇 全章主干",
        items: [
          {
            id: "p1", kind: "方法", name: "认方程类型的顺序", page: "武忠祥 p154–157",
            body: R`一阶：①能否==分离变量==；②能否写成 ==$y'=\varphi(y/x)$==；③对 $y$（或对 $x$）是不是==线性==；④是不是==伯努利方程==。二阶：先看==缺 $y$ 还是缺 $x$==（可降阶），再看是不是==常系数线性==（特征方程 + 待定系数），变系数的看是不是==欧拉方程==。`,
            notes: [R`一阶对 $y$ 不线性时，试==把 $x$ 当未知函数==（严选题 解答3、5）`, R`$y''=f(y,y')$ 令 $y'=p(y)$，$y''=p\frac{\mathrm dp}{\mathrm dy}$；$y''=f(x,y')$ 令 $y'=p(x)$`],
            quiz: R`$2x\,\mathrm dy-y\,\mathrm dx=2y^2\,\mathrm dy$ 是哪一类？`
          },
          {
            id: "p2", kind: "结论", name: "通解结构和特解形式总表", page: "教材 p321–345；武忠祥 p156–157",
            body: R`非齐次通解 = ==齐次通解 + 一个特解==。常系数二阶齐次：两不等实根 $C_1\mathrm e^{r_1x}+C_2\mathrm e^{r_2x}$；重根 $(C_1+C_2x)\mathrm e^{rx}$；复根 $\mathrm e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$。右端 $\mathrm e^{\lambda x}P_m(x)$：特解 ==$x^k\mathrm e^{\lambda x}Q_m(x)$==，$k$ 是 $\lambda$ 作为特征根的重数；右端 $\mathrm e^{\lambda x}(P\cos\omega x+Q\sin\omega x)$：看 $\lambda\pm\omega\mathrm i$ 是不是特征根。`,
            notes: [R`$\cos$、$\sin$ 两项都要设，即使右端只有一个`, R`右端几项相加时，各自设特解再相加（叠加原理）`],
            quiz: R`$y''+y=\sin x$ 的特解应设成什么？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", block: "b1", tag: "研", name: R`积分方程含 (x − t)f(t)：提出 x，求导两次`,
        signal: R`$f(x)=g(x)\pm\int_0^x(x-t)f(t)\,\mathrm dt$`,
        example: { q: R`设 $f(x)=\sin x-\int_0^x(x-t)f(t)\,\mathrm dt$，其中 $f(x)$ 为连续函数，求 $f(x)$。`, src: "武忠祥 题型二 例2（p163）" },
        idea: {
          key: R`拆成 $x\int_0^xf\,\mathrm dt-\int_0^xtf\,\mathrm dt$，==求导两次==得到二阶常系数方程；==原式和一阶导数式里令 $x=0$== 得两个初值。`,
          how: [R`++拆开++ 把 $x$ 提出`, R`++求导两次++`, R`++挖初值++ $f(0)$、$f'(0)$`, R`++解方程++ 定常数`],
          refs: [{ src: "武忠祥 p163", text: R`由 ① 式知 $f(0) = 0$ ，由 ② 式知 $f'(0) = 1$ .` }]
        },
        think: R`$f'(x)=\cos x-\int_0^xf(t)\,\mathrm dt$，$f''(x)=-\sin x-f(x)$。`,
        first: R`$f''+f=-\sin x$，$f(0)=0$，$f'(0)=1$`,
        steps: [
          R`++齐次++：$r=\pm\mathrm i$；$\pm\mathrm i$ 是特征根，++设特解++ $x(a\cos x+b\sin x)$，代入得 $a=\frac12$，$b=0$`,
          R`++通解++：$f=C_1\cos x+C_2\sin x+\frac x2\cos x$，代初值 $C_1=0$，$C_2=\frac12$`,
          R`**++下结论++** $f(x)=\dfrac12\sin x+\dfrac x2\cos x$`
        ],
        pitfall: R`!!$x$ 没提出来就直接对积分求导!!，得 $(x-x)f(x)=0$ 而漏掉一项`,
        practice: "严选题 解答11（p60）；武忠祥 题型二 例1（p162）"
      },
      {
        id: "t2", block: "b1", tag: "研", name: R`积分里是 f(t − x)：先换元再求导`,
        signal: R`被积函数里 $f$ 的自变量含 $x$，如 $f(t-x)$、$f(xt)$`,
        example: { q: R`设 $f(x)$ 可导，且满足 $x=\int_0^xf(t)\,\mathrm dt+\int_0^xtf(t-x)\,\mathrm dt$，求 $f(x)$。`, src: "武忠祥 题型二 例3（p163–164）" },
        idea: {
          key: R`令 ==$u=t-x$==，把 $x$ 移到积分限和被积函数外面；求导后出现 ==$f'(x)=-f(-x)$==，再求导并消去 $f'(-x)$。`,
          how: [R`++换元++ $u=t-x$`, R`++求导++ 两次`, R`++用 $f'(-x)=-f(x)$++ 消元`, R`++挖初值++`],
          refs: [{ src: "武忠祥 p164", text: R`注意到 $f(0)=1, f'(0)=-1$ 得 $f(x)=\cos x-\sin x.$` }]
        },
        think: R`第二个积分 $=\int_{-x}^0(u+x)f(u)\,\mathrm du$，求导后得 $\int_{-x}^0f(u)\,\mathrm du$。`,
        first: R`求导：$1=f(x)+\int_{-x}^0f(u)\,\mathrm du$，即 $f(x)=1+\int_0^{-x}f(u)\,\mathrm du$`,
        steps: [
          R`++再求导++：$f'(x)=-f(-x)$，于是 $f''(x)=f'(-x)=-f(x)$`,
          R`++解++：$f=C_1\cos x+C_2\sin x$；由上式 $f(0)=1$，$f'(0)=-f(0)=-1$`,
          R`**++下结论++** $f(x)=\cos x-\sin x$`
        ],
        pitfall: R`!!换元后忘了积分限跟着变!!：$t$ 从 0 到 $x$，$u$ 从 $-x$ 到 0`,
        practice: "严选题 解答9（p59）"
      },
      {
        id: "t3", block: "b1", tag: "研", name: "函数方程：用导数定义造出微分方程",
        signal: R`$f(x+y)$ 用 $f(x)$、$f(y)$ 表示，只给 $f'(0)$`,
        example: { q: R`设 $f(x)$ 在 $(-\infty,+\infty)$ 上有定义，$f'(0)=2$，对任意的 $x,y$，有 $f(x+y)=\mathrm e^xf(y)+\mathrm e^yf(x)$，求 $f(x)$。`, src: "武忠祥 题型二 例4（p164）" },
        idea: {
          key: R`==令 $x=y=0$ 得 $f(0)=0$==；按定义写 $f'(x)=\lim\frac{f(x+\Delta x)-f(x)}{\Delta x}$，用函数方程拆开，得到一阶线性方程。`,
          how: [R`++特殊值++ 求 $f(0)$`, R`++导数定义++ 化出 $f'(x)=2\mathrm e^x+f(x)$`, R`++解一阶线性方程++`],
          refs: [{ src: "武忠祥 p164", text: R`解得 $f(x)=2x\mathrm e^{x}$ .` }]
        },
        think: R`$\frac{\mathrm e^xf(\Delta x)+\mathrm e^{\Delta x}f(x)-f(x)}{\Delta x}\to\mathrm e^xf'(0)+f(x)$。`,
        first: R`$f(0)=2f(0)\Rightarrow f(0)=0$`,
        steps: [
          R`++导数定义++：$f'(x)=\mathrm e^xf'(0)+f(x)=2\mathrm e^x+f(x)$`,
          R`++解++：$f=\mathrm e^x(2x+C)$，由 $f(0)=0$ 得 $C=0$`,
          R`**++下结论++** $f(x)=2x\mathrm e^x$`
        ],
        pitfall: R`题目没说 $f$ 处处可导，!!不能直接对 $x$ 求导!!，只能用导数定义`,
        practice: "严选题 选择1（p53）"
      },
      {
        id: "t4", block: "b2", tag: "研", name: "反函数的方程：换成 y 对 x 的导数",
        signal: R`方程里是 $\frac{\mathrm dx}{\mathrm dy}$、$\frac{\mathrm d^2x}{\mathrm dy^2}$，要求变成 $y=y(x)$ 的方程`,
        example: { q: R`设函数 $y=y(x)$ 在 $(-\infty,+\infty)$ 内具有二阶导数，且 $y'\neq0$，$x=x(y)$ 是 $y=y(x)$ 的反函数。(1) 试将 $x=x(y)$ 所满足的微分方程 $\frac{\mathrm d^2x}{\mathrm dy^2}+(y+\sin x)\left(\frac{\mathrm dx}{\mathrm dy}\right)^3=0$ 变换为 $y=y(x)$ 满足的微分方程；(2) 求变换后的微分方程满足初始条件 $y(0)=0$，$y'(0)=\frac32$ 的解。`, src: "武忠祥 题型二 例5（p164）" },
        idea: {
          key: R`==$\frac{\mathrm dx}{\mathrm dy}=\frac1{y'}$，$\frac{\mathrm d^2x}{\mathrm dy^2}=-\frac{y''}{y'^3}$==，代入后得常系数非齐次方程。`,
          how: [R`++一阶++ 倒数`, R`++二阶++ 对 $x$ 求导再乘 $\frac{\mathrm dx}{\mathrm dy}$`, R`++代入++ 化简`, R`++解方程++`],
          refs: [{ src: "武忠祥 p164", text: R`将以上两式代入原方程得 $y'' - y = \sin x$ .` }]
        },
        think: R`$\frac{\mathrm d}{\mathrm dy}\left(\frac1{y'}\right)=\frac{\mathrm d}{\mathrm dx}\left(\frac1{y'}\right)\cdot\frac{\mathrm dx}{\mathrm dy}$。`,
        first: R`$-\dfrac{y''}{y'^3}+(y+\sin x)\dfrac1{y'^3}=0\Rightarrow y''-y=\sin x$`,
        steps: [
          R`++齐次++：$r=\pm1$；++特解++ $A\cos x+B\sin x$，得 $A=0$，$B=-\frac12$`,
          R`++代初值++：$C_1=1$，$C_2=-1$`,
          R`**++下结论++** $y=\mathrm e^x-\mathrm e^{-x}-\dfrac12\sin x$`
        ],
        pitfall: R`!!写成 $\frac{\mathrm d^2x}{\mathrm dy^2}=\frac1{y''}$!!；二阶导数不是简单取倒数`,
        practice: "武忠祥 题型二 例5 注：令 x = ln t（p165）"
      },
      {
        id: "t5", block: "b3", tag: "研", name: R`求 ∫₀^{+∞} y dx：用方程把 y 换成导数`,
        signal: R`常系数齐次方程，给了 $y(0)$、$y'(0)$，问反常积分`,
        example: { q: R`设函数 $y(x)$ 满足方程 $y''+2y'+ky=0$，其中 $0<k<1$。(1) 证明：反常积分 $\int_0^{+\infty}y(x)\,\mathrm dx$ 收敛；(2) 若 $y(0)=1$，$y'(0)=1$，求 $\int_0^{+\infty}y(x)\,\mathrm dx$ 的值。`, src: "武忠祥 题型二 例6（p165）" },
        idea: {
          key: R`(1) 两个特征根==都是负实数==，通解每项都收敛；(2) ==$y=-\frac1k(y''+2y')$==，直接积出来，$y$、$y'$ 在 $+\infty$ 处趋于 0。`,
          how: [R`++特征根++ 判号`, R`++换掉 y++ 用方程`, R`++牛顿-莱布尼茨++`],
          refs: [{ src: "武忠祥 p165", text: R`若函数 $f(x)$ 满足 $f''(x) + af'(x) + f(x) = 0 (a > 0)$ ，且 $f(0) = m, f'(0) = n$ ，则 $\int_{0}^{+\infty} f(x) \mathrm{d}x = \underline{\quad}$ .` }]
        },
        think: R`$r_{1,2}=-1\pm\sqrt{1-k}$，$0<k<1$ 时都小于 0。`,
        first: R`$\int_0^{+\infty}y\,\mathrm dx=-\dfrac1k\int_0^{+\infty}(y''+2y')\,\mathrm dx=-\dfrac1k\Big[y'+2y\Big]_0^{+\infty}$`,
        steps: [
          R`++极限++：$x\to+\infty$ 时 $y\to0$，$y'\to0$`,
          R`**++下结论++** $\int_0^{+\infty}y\,\mathrm dx=\dfrac1k(1+2)=\dfrac3k$`
        ],
        pitfall: R`!!硬去解出 $C_1$、$C_2$ 再积分!!，根号多、容易算错`,
        practice: "武忠祥 题型二 例6 注（p165）"
      },
      {
        id: "t6", block: "b4", tag: "研", name: "面积条件：写成变限积分再求导",
        signal: R`"弦与曲线围成的面积为 $x^3$" 这类，面积随 $x$ 变`,
        example: { q: R`设连续曲线 $y=f(x)$ 为连接 $A(1,0)$ 与 $B(0,1)$ 的弧段且位于弦 $AB$ 的上方，$P(x,y)$ 为其上任意一点，弦 $BP$ 与该曲线围成的面积为 $x^3$，试求该曲线方程。`, src: "武忠祥 题型三 例1（p165–166）" },
        idea: {
          key: R`面积 ==$=\int_0^xf(t)\,\mathrm dt-$ 梯形面积 $\frac x2[1+f(x)]$==，求导得一阶线性方程，用 $f(1)=0$ 定常数。`,
          how: [R`++列等式++`, R`++求导++`, R`++解一阶线性方程++`, R`++定常数++`],
          refs: [{ src: "武忠祥 p166", text: R`由题设可知 $x^{3} = \int_{0}^{x}f(t)\mathrm{d}t - \frac{x}{2}[1 + f(x)]$` }]
        },
        think: R`弦 $BP$ 下方是以 $1$ 和 $f(x)$ 为两底、高 $x$ 的梯形。`,
        first: R`求导：$3x^2=f(x)-\dfrac12[1+f(x)]-\dfrac x2f'(x)$，即 $f'-\dfrac1xf=-6x-\dfrac1x$`,
        steps: [
          R`++通解++：$f(x)=Cx-6x^2+1$`,
          R`++定常数++：$f(1)=0$，$C=5$`,
          R`**++下结论++** $f(x)=5x-6x^2+1$`
        ],
        pitfall: R`!!忘了减去梯形!!，把曲边梯形面积当成弦与曲线所围面积`,
        practice: "严选题 解答14、17（p60–61）"
      },
      {
        id: "t7", block: "b4", tag: "研", name: R`切线三角形与曲边梯形：化成 yy″ = y′²`,
        signal: R`切线、垂线与 $x$ 轴围成三角形，和曲边梯形面积有关系`,
        example: { q: R`设 $y(x)$（$x\geqslant0$）二阶可导，且 $y'(x)>0$，$y(0)=1$。过 $y=y(x)$ 上任意点 $P(x,y)$ 作该曲线的切线及 $x$ 轴的垂线，上述两直线与 $x$ 轴所围三角形面积记为 $S_1$，区间 $[0,x]$ 上以 $y=y(x)$ 为曲边的曲边梯形面积记为 $S_2$，且 $2S_1-S_2=1$，求 $y(x)$。`, src: "武忠祥 题型三 例3（p166–167）" },
        idea: {
          key: R`切线与 $x$ 轴交于 $x-\frac y{y'}$，==$S_1=\frac{y^2}{2y'}$==；求导后得 ==$yy''=(y')^2$==（缺 $x$ 的可降阶方程），原式令 $x=0$ 得 $y'(0)=1$。`,
          how: [R`++写 $S_1$、$S_2$++`, R`++列等式求导++`, R`++降阶++ 令 $y'=p(y)$`, R`++挖初值++`],
          refs: [{ src: "武忠祥 p166", text: R`由 $2S_{1} - S_{2} = 1 \Rightarrow \frac{y^{2}}{y'} - \int_{0}^{x} y(t) \mathrm{d}t = 1 \Rightarrow yy'' = (y')^{2}$ .` }]
        },
        think: R`$\frac{yy''-y'^2}{y^2}=\left(\frac{y'}y\right)'$，也可以一眼看出 $\frac{y'}y$ 是常数。`,
        first: R`$\dfrac{y^2}{y'}-\int_0^xy(t)\,\mathrm dt=1$，令 $x=0$：$y'(0)=1$`,
        steps: [
          R`++求导化简++：$yy''=(y')^2$，即 $\left(\dfrac{y'}y\right)'=0$，$\dfrac{y'}y=C_1=1$`,
          R`++再积分++：$y=C_2\mathrm e^x$，$y(0)=1$ 得 $C_2=1$`,
          R`**++下结论++** $y=\mathrm e^x$`
        ],
        pitfall: R`!!只用 $y(0)=1$ 一个条件!!，二阶方程还要从原式挖出 $y'(0)$`,
        practice: "严选题 解答15（p61）"
      },
      {
        id: "t8", block: "b4", tag: "研", name: "切线截距：y 轴截距是 y − xy′",
        signal: R`"切线在 $y$ 轴上的截距等于……"`,
        example: { q: R`设对任意 $x>0$，曲线 $y=f(x)$ 上点 $(x,f(x))$ 处的切线在 $y$ 轴上的截距等于 $\frac1x\int_0^xf(t)\,\mathrm dt$，求 $f(x)$。`, src: "武忠祥 题型三 例2（p166）" },
        idea: {
          key: R`截距 ==$f(x)-xf'(x)$==；两边乘 $x$ 后求导，得 $xf''+f'=0$，即 $(xf')'=0$。`,
          how: [R`++写截距++`, R`++乘 x 求导++`, R`++两次积分++`],
          refs: [{ src: "武忠祥 p166", text: R`令 $X = 0$ 得 $Y = f(x) - xf'(x)$ ，于是` }]
        },
        think: R`$xf-x^2f'=\int_0^xf\,\mathrm dt$，求导：$f+xf'-2xf'-x^2f''=f$。`,
        first: R`$xf''(x)+f'(x)=0$，即 $(xf'(x))'=0$`,
        steps: [
          R`++积分++：$xf'=C_1$，$f'=\dfrac{C_1}x$`,
          R`**++下结论++** $f(x)=C_1\ln x+C_2$`
        ],
        pitfall: R`!!把 $y$ 轴截距写成 $x-\frac y{y'}$!!（那是 $x$ 轴交点）`,
        practice: "严选题 解答16（p61）"
      }
    ],

    pitfalls: [
      { id: "e1", wrong: R`$\frac{\mathrm d}{\mathrm dx}\int_0^x(x-t)f(t)\,\mathrm dt=(x-x)f(x)=0$`, why: R`被积函数含 $x$，不能直接用变限积分求导公式`, right: R`先拆成 $x\int_0^xf\,\mathrm dt-\int_0^xtf\,\mathrm dt$，导数是 $\int_0^xf(t)\,\mathrm dt$（武忠祥 例2 p163）`, test: R`$\frac{\mathrm d}{\mathrm dx}\int_0^x(x-t)\,\mathrm dt$？`, ans: R`$x$（原积分是 $\frac{x^2}2$）`, link: "题型 1" },
      { id: "e2", wrong: R`积分方程求出通解就停，常数留着`, why: R`积分方程本身带初值：在原式里令 $x=0$ 积分为 0`, right: R`原式和每次求导后的式子都令 $x=0$，定出全部常数`, test: R`$f(x)=\int_0^xf(t)\,\mathrm dt+2$，$f(0)$ 是？`, ans: R`2，所以 $f=2\mathrm e^x$（严选题 选择1 选 C）`, link: "题型 1、题型 2" },
      { id: "e3", wrong: R`$\frac{\mathrm d^2x}{\mathrm dy^2}=\frac1{y''}$`, why: R`二阶导数要对 $\frac1{y'}$ 再按链式法则求导`, right: R`$\frac{\mathrm d^2x}{\mathrm dy^2}=-\frac{y''}{y'^3}$（武忠祥 例5 p164）`, test: R`$y=\mathrm e^x$ 时 $\frac{\mathrm d^2x}{\mathrm dy^2}$ 用 $x$ 表示是？`, ans: R`$-\mathrm e^{-2x}$（$x=\ln y$，$x''=-\frac1{y^2}$）`, link: "题型 4" }
    ],

    mixed: [
      { id: "m1", block: "b1", level: "选择", q: R`设连续函数 $f(x)$ 满足 $f(x)=\int_0^xf(t)\,\mathrm dt+2$，则 $f(x)$ 等于（ ）(A) $\mathrm e^{2x}$；(B) $2\mathrm e^{2x}$；(C) $2\mathrm e^x$；(D) $\frac12\mathrm e^x$`, src: "严选题 第7章 选择1（p53，答案 p62）", hint: R`求导得 $f'=f$；令 $x=0$ 得 $f(0)=2$。`, ans: R`C`, go: "t1" },
      { id: "m2", block: "b2", level: "解答", q: R`求方程 $2x\,\mathrm dy-y\,\mathrm dx=2y^2\,\mathrm dy$ 的通解。`, src: "严选题 第7章 解答5（p58，答案 p62）", hint: R`把 $x$ 当未知函数：$\frac{\mathrm dx}{\mathrm dy}-\frac2yx=-2y$。`, ans: R`$x=Cy^2-2y^2\ln|y|$`, go: "t4" },
      { id: "m3", block: "b3", level: "填空", q: R`若函数 $f(x)$ 满足 $f''(x)+af'(x)+f(x)=0$（$a>0$），且 $f(0)=m$，$f'(0)=n$，则 $\int_0^{+\infty}f(x)\,\mathrm dx=$ ____。`, src: "武忠祥 题型二 例6 注（p165）", hint: R`$f=-(f''+af')$，且 $f$、$f'$ 在 $+\infty$ 处趋于 0。`, ans: R`$am+n$`, go: "t5" },
      { id: "m4", block: "b4", level: "解答", q: R`设有一曲线通过点 $(0,1)$，且其上任一点的切线垂直于此点与原点的连线，试求该曲线的方程。`, src: "严选题 第7章 解答13（p60，答案 p62）", hint: R`$y'\cdot\frac yx=-1$，可分离变量。`, ans: R`$x^2+y^2=1$`, go: "t8" },
      { id: "m5", block: "b4", level: "解答", q: R`一曲边梯形的曲边方程为 $y=f(x)$（$f(x)\geqslant0$），底边位于区间 $[0,x]$ 上，其面积与 $f(x)$ 的 $(n+1)$ 次幂成正比（$n>0$），又 $f(0)=0$，$f(1)=1$，求 $f(x)$。`, src: "严选题 第7章 解答14（p60，答案 p62）", hint: R`$\int_0^xf\,\mathrm dt=kf^{n+1}$，求导得 $f=(n+1)kf^nf'$。`, ans: R`$f(x)=x^{\frac1n}$`, go: "t6" },
      { id: "m6", block: "b4", level: "解答", q: R`已知曲线的切线在纵坐标轴上的截距等于切点处的横坐标 $x$，求此曲线的方程。`, src: "严选题 第7章 解答16（p61，答案 p62）", hint: R`$y-xy'=x$，一阶线性。`, ans: R`$y=Cx-x\ln|x|$`, go: "t8" },
      { id: "m7", block: "b4", level: "解答", q: R`设一曲线 $y=f(x)$ 过点 $(2,5)$，以 $[1,x]$（$x>1$）为底、该曲线为曲边的曲边梯形面积等于以 $[1,x]$ 为底而高为 $f(x)$ 的矩形面积的 $\frac13$，求该曲线方程。`, src: "严选题 第7章 解答17（p61，答案 p62）", hint: R`$\int_1^xf\,\mathrm dt=\frac13(x-1)f(x)$，求导得 $(x-1)f'=2f$。`, ans: R`$f(x)=5(x-1)^2$`, go: "t6" },
      { id: "m8", block: "b4", level: "解答", q: R`设曲线 $l_1$ 及 $l_2$ 都过点 $(1,1)$，且 $l_1$ 上点 $(x,y)$ 处的纵坐标 $y$ 与横坐标 $x$ 之比关于 $x$ 的变化率等于 2，$l_2$ 上点 $(x,y)$ 处的纵坐标 $y$ 与横坐标 $x$ 之积关于 $x$ 的变化率也等于 2，求曲线 $l_1$ 与 $l_2$ 所围图形的面积。`, src: "严选题 第7章 解答15（p61，答案 p62）", hint: R`$\left(\frac yx\right)'=2$，$(xy)'=2$，分别得 $y=2x^2-x$，$y=2-\frac1x$，交于 $x=\frac12$ 和 $x=1$。`, ans: R`$S=\int_{1/2}^1\left[\left(2-\frac1x\right)-(2x^2-x)\right]\mathrm dx=\frac{19}{24}-\ln2$`, go: "t7" }
    ]
  });
})();
