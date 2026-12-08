/*
类型: 题型
标题: 高等数学 第6章 第1节 定积分的元素法 —— 知识点和题型梳理
科目: 高等数学
写入者: 高等数学科目项目
创建日期: 2026-12-08
更新日期: 2026-12-08
状态: 完成

页码一律是印刷页，转换稿页码标记在每页末尾（标记前面的内容属于该页）。
教材 = 同济第八版上册（6.1 在 p268–269：四步回顾 p268，元素法三个条件、步骤 p269）。
武忠祥讲义 = 武忠祥高等数学辅导讲义（强化）第3章第四节 定积分应用 p141–148（元素法一句话 p141）。
张宇30讲 = 张宇考研数学基础30讲 高等数学分册 第10讲 几何应用 p264–282、第12讲 物理应用 p295–303（恆 12-08 同意参考张宇讲义）。
吉米 = 吉米多维奇习题精选精解 第6章（只写题号，以纸质书为准）。
计算用 sympy 验算过（/home/user/verify/6.py）。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "6.1",
    chapter: 6,
    title: "定积分的元素法",
    pages: "教材 p268–269",
    sources: [
      "教材 第六章第一节 p268–269",
      "武忠祥讲义 第3章第四节 定积分应用 p141（元素法）",
      "张宇30讲 第10讲 p264–265、第12讲 p295–296（取微元的写法）",
      "教材 总习题六 第3题（p288）"
    ],
    updated: "2026-12-08",

    framework: {
      main: R`元素法是==把定积分定义的四步压缩成一步==：在 $[a,b]$ 里任取一小段 $[x,x+\mathrm dx]$，写出这一小段上所求量的近似值 ==$\mathrm dU=f(x)\,\mathrm dx$==，然后直接写 $U=\int_a^bf(x)\,\mathrm dx$。能这样做要三个条件：==所求量和一个区间有关、对区间可加、部分量能近似成 $f(x)\,\mathrm dx$==。整章的面积、体积、弧长、功、压力都是这一个套路，区别只在 $\mathrm dU$ 怎么写。`,
      nodes: [
        { id: "STEP4", go: "p1", col: 0, row: 0, kind: "build", label: "定义的四步", sub: "分割、近似、求和、取极限" },
        { id: "ELEM", go: "p3", col: 1, row: 0, kind: "func", label: "元素法", sub: R`取 $[x,x+\mathrm dx]$ 写 $\mathrm dU$` },
        { id: "INT", go: "p3", col: 2, row: 0, kind: "map", label: "写出定积分", sub: R`$U=\int_a^bf(x)\,\mathrm dx$` },
        { id: "COND", go: "p2", col: 0, row: 1, kind: "prop", label: "三个条件", sub: "有关区间、可加、可近似" },
        { id: "DU", go: "p4", col: 1, row: 1, kind: "prop", label: R`元素 $\mathrm dU$`, sub: "以直代曲、以常代变" },
        { id: "HIGH", go: "p4", col: 2, row: 1, kind: "prop", label: "误差是高阶无穷小", sub: R`$\Delta U-\mathrm dU=o(\mathrm dx)$` }
      ],
      edges: [
        { from: "STEP4", to: "ELEM", label: "抓住第二步" },
        { from: "COND", to: "ELEM", label: "满足才能用" },
        { from: "ELEM", to: "INT", label: "直接积分" },
        { from: "ELEM", to: "DU", label: "关键" },
        { from: "DU", to: "HIGH", label: "检验" }
      ],
      keys: [
        { q: R`元素法的三步是什么？`, a: R`① ==选积分变量== $x$ 并定出范围 $[a,b]$；② 任取小区间 $[x,x+\mathrm dx]$，==写出部分量的近似值== $\mathrm dU=f(x)\,\mathrm dx$；③ ==在 $[a,b]$ 上积分== $U=\int_a^bf(x)\,\mathrm dx$（教材 p269）。` },
        { q: R`什么样的量能用元素法？`, a: R`所求量 $U$ ==与一个变量的区间 $[a,b]$ 有关==，==对区间具有可加性==（区间分成几段，$U$ 就是各段之和），==部分量 $\Delta U$ 能近似成 $f(\xi_i)\Delta x_i$==（教材 p269）。` },
        { q: R`元素 $\mathrm dU$ 怎么写才对？`, a: R`在小区间上把==变量当常量==（高取 $f(x)$、深度取 $x$、半径取 $y$），把==曲的当直的==，但要求 $\Delta U$ 与 $\mathrm dU$ ==只差比 $\mathrm dx$ 高阶的无穷小==；近似得太粗（比如曲面面积用圆柱面代替斜的圆台面）就会算错。` }
      ]
    },

    points: [
      {
        group: "一、从定义到元素法",
        items: [
          {
            id: "p1", kind: "方法", name: "定积分定义的四步回顾", page: "教材 p268",
            body: R`求曲边梯形面积 $A$：① ==分割== $A=\sum\Delta A_i$；② ==近似== $\Delta A_i\approx f(\xi_i)\Delta x_i$；③ ==求和== $A\approx\sum f(\xi_i)\Delta x_i$；④ ==取极限== $A=\lim_{\lambda\to0}\sum f(\xi_i)\Delta x_i=\int_a^bf(x)\,\mathrm dx$。四步中==最主要的是第二步==，它决定了被积函数是什么。`,
            notes: [
              R`第①步用的是所求量对区间的==可加性==，第④步由定积分定义自动完成`,
              R`元素法就是省掉下标 $i$，只写第②步：$\Delta A\approx f(x)\,\mathrm dx=\mathrm dA$`
            ],
            quiz: R`四步里哪一步决定被积函数？`
          },
          {
            id: "p2", kind: "定理", name: "能用元素法的三个条件", page: "教材 p269",
            body: R`所求量 $U$ 满足：(1) ==$U$ 是与一个变量 $x$ 的变化区间 $[a,b]$ 有关的量==；(2) ==$U$ 对 $[a,b]$ 具有可加性==：把区间分成许多部分区间，$U$ 相应分成许多部分量，$U$ 等于部分量之和；(3) ==部分量 $\Delta U_i$ 的近似值可表示为 $f(\xi_i)\Delta x_i$==。满足时就可以用定积分表达 $U$。`,
            notes: [
              R`面积、体积、弧长、质量、功、压力都满足可加性；!!最大值、平均速度这类量不可加!!，不能直接当元素累加`,
              R`条件 (3) 里的 $f$ 必须是 $[a,b]$ 上的连续函数在 $x$ 处的值`
            ],
            quiz: R`"一段时间内的平均速度"能直接用元素法累加吗？为什么？`
          },
          {
            id: "p3", kind: "方法", name: "元素法的步骤", page: "教材 p269；张宇30讲 第12讲 p296",
            body: R`1）根据问题==选取积分变量==（如 $x$），定出范围 $[a,b]$；2）任取小区间 $[x,x+\mathrm dx]$，==求出部分量 $\Delta U$ 的近似值== $f(x)\,\mathrm dx$，称为==元素== $\mathrm dU=f(x)\,\mathrm dx$；3）==以元素为被积表达式==在 $[a,b]$ 上积分：$$U=\int_a^bf(x)\,\mathrm dx.$$`,
            notes: [
              R`张宇的写法：①建系，②取微元，③积分。==先建坐标系==是物理题的第一步，坐标原点放在哪会影响 $\mathrm dU$ 的写法`,
              R`积分变量选 $x$ 还是 $y$，看哪个方向切下去的小条==形状最简单、不用分段==`
            ],
            quiz: R`线密度 $\mu(x)$ 的细棒占 $[0,l]$，质量元素是什么？`
          },
          {
            id: "p4", kind: "结论", name: "元素与部分量只差高阶无穷小", page: "教材 p269 脚注；武忠祥讲义 p141",
            body: R`元素法要求 ==$\Delta U-f(x)\,\mathrm dx$ 是比 $\mathrm dx$ 高阶的无穷小==，这时 $\mathrm dU=f(x)\,\mathrm dx$ 正是 $U(x)=\int_a^xf(t)\,\mathrm dt$ 的微分，积分才等于 $U$。只差一阶的近似（比如误差和 $\mathrm dx$ 同阶）会让积分结果偏离。`,
            notes: [
              R`面积用矩形代替窄曲边梯形、体积用薄圆柱代替薄片，误差都是 $o(\mathrm dx)$，可以`,
              R`!!旋转曲面的面积不能用圆柱面 $2\pi y\,\mathrm dx$ 代替!!，要用圆台侧面 $2\pi y\,\mathrm ds$；弧长不能用 $\mathrm dx$ 代替，要用 $\mathrm ds=\sqrt{1+y'^2}\,\mathrm dx$`
            ],
            quiz: R`为什么求旋转曲面面积时，元素要用 $\mathrm ds$ 而不是 $\mathrm dx$？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", name: "用元素法建立积分表达式", level: "期末",
        signal: R`题目给出一个==随位置变化的量==（线密度、截面积、深度），问总量或问"取到哪里时达到总量的一半"`,
        example: { q: R`一金属棒长 $3\,\mathrm m$，离左端 $x\,\mathrm m$ 处的线密度为 $\mu(x)=\dfrac1{\sqrt{x+1}}\,\mathrm{kg/m}$。问 $x$ 为何值时，$[0,x]$ 一段的质量为全棒质量的一半？`, src: "教材 总习题六 第3题 p288" },
        idea: {
          key: R`在 $[x,x+\mathrm dx]$ 上==把密度当常数==，写出元素 $\mathrm dm=\mu(x)\,\mathrm dx$，积分得总量；"一半"就是==变上限积分等于总量的一半==，解方程。`,
          how: [
            R`++选变量++：以棒的左端为原点，$x\in[0,3]$`,
            R`++写元素++：$\mathrm dm=\mu(x)\,\mathrm dx$`,
            R`++积分++：总量 $M=\int_0^3\mu(x)\,\mathrm dx$，部分量 $m(x)=\int_0^x\mu(t)\,\mathrm dt$`,
            R`++列方程++：$m(x)=\frac M2$ 解出 $x$`
          ],
          refs: [
            { src: "教材 p269", text: R`以所求量 $U$ 的元素 $f(x)\mathrm{d}x$ 为被积表达式，在区间 $[a,b]$ 上作定积分，得 $U=\int_a^bf(x)\,\mathrm dx$.` }
          ]
        },
        think: R`密度随 $x$ 变，质量不能用"密度×长度"；在一小段上密度近似不变，就能写元素。`,
        first: R`写出质量元素 $\mathrm dm=\dfrac{\mathrm dx}{\sqrt{x+1}}$`,
        steps: [
          R`++总质量++：$M=\int_0^3\dfrac{\mathrm dx}{\sqrt{x+1}}=\left[2\sqrt{x+1}\right]_0^3=2(2-1)=2$`,
          R`++部分质量++：$m(x)=\int_0^x\dfrac{\mathrm dt}{\sqrt{t+1}}=2\sqrt{x+1}-2$`,
          R`++列方程++：$2\sqrt{x+1}-2=1$，$\sqrt{x+1}=\dfrac32$`,
          R`**++下结论++** $x=\dfrac54\,\mathrm m$`
        ],
        pitfall: R`变上限积分里!!积分变量和上限用同一个字母!!写成 $\int_0^x\frac{\mathrm dx}{\sqrt{x+1}}$，容易在求导或代入时混淆；或者把"一半"列成 $\mu(x)=\frac12M$`,
        practice: "教材 习题6-3 第1题（p287）；张宇30讲 例12.1（p296）；吉米 第6章 §2【631】–【635】"
      },
      {
        id: "t2", name: "检验元素：误差必须是高阶无穷小", level: "拔高",
        signal: R`求==曲面面积、弧长==这类"弯曲"的量，元素有两种看起来都合理的写法`,
        example: { q: R`用元素法求半径为 $R$ 的球面面积（把上半圆 $y=\sqrt{R^2-x^2}$ 绕 $x$ 轴旋转）。比较两种元素：(甲) $\mathrm dS=2\pi y\,\mathrm dx$；(乙) $\mathrm dS=2\pi y\,\mathrm ds$。`, src: "自编，依据教材 p269 脚注；武忠祥讲义 旋转体侧面积 p144" },
        idea: {
          key: R`薄片的侧面是==斜着的圆台面==，它的母线长是 $\mathrm ds$ 不是 $\mathrm dx$；用 $\mathrm dx$ 时误差和 $\mathrm dx$ 同阶，==不是高阶无穷小==，积分会错。`,
          how: [
            R`++看形状++：小区间上的那一块是什么几何体，近似成直的（矩形、圆柱、圆台）`,
            R`++比误差++：近似和真实值之差是不是 $o(\mathrm dx)$`,
            R`++再积分++`
          ],
          refs: [
            { src: "武忠祥讲义 p144", text: R`旋转体侧面积 $S=2\pi\int_a^bf(x)\sqrt{1+f'^2(x)}\,\mathrm dx$.` }
          ]
        },
        think: R`两种写法差一个因子 $\sqrt{1+y'^2}$；在球的两极 $y'\to\infty$，倾斜得厉害，差别不可忽略。`,
        first: R`$y=\sqrt{R^2-x^2}$，$y'=-\dfrac{x}{y}$，$\mathrm ds=\sqrt{1+y'^2}\,\mathrm dx=\dfrac{R}{y}\,\mathrm dx$`,
        steps: [
          R`++乙（正确）++：$S=\int_{-R}^R2\pi y\cdot\dfrac Ry\,\mathrm dx=2\pi R\cdot2R=4\pi R^2$`,
          R`++甲（错误）++：$\int_{-R}^R2\pi\sqrt{R^2-x^2}\,\mathrm dx=2\pi\cdot\dfrac{\pi R^2}2=\pi^2R^2\neq4\pi R^2$`,
          R`++原因++：圆柱面和圆台面的面积差 $2\pi y(\mathrm ds-\mathrm dx)$ 与 $\mathrm dx$ 同阶`,
          R`**++下结论++** 球面面积 $4\pi R^2$，元素要用 $2\pi y\,\mathrm ds$`
        ],
        pitfall: R`体积用 $\pi y^2\,\mathrm dx$ 没问题（误差是高阶无穷小），于是!!以为面积也能用 $2\pi y\,\mathrm dx$!!`,
        practice: "张宇30讲 例10.12（p275）；武忠祥讲义 题型一 例5(3)（p146）"
      }
    ],

    pitfalls: [
      { id: "e1", wrong: R`元素法里随便近似都行，反正最后取极限`, why: R`只有当 $\Delta U-\mathrm dU=o(\mathrm dx)$ 时，各段误差加起来才趋于 0；同阶误差累加后不消失`, right: R`写元素时检查近似的形状：面积用矩形、体积用圆柱片可以；曲面面积要用圆台（$2\pi y\,\mathrm ds$），弧长要用 $\mathrm ds$（教材 p269）`, test: R`用 $\mathrm dx$ 代替弧长元素，求 $y=x$ 在 $[0,1]$ 上的"弧长"会得到多少？真值是多少？`, ans: R`得 1；真值 $\sqrt2$`, link: "题型 2、知识点 4" },
      { id: "e2", wrong: R`细棒质量 $=\mu(x)\cdot3$`, why: R`密度随位置变化，"密度×长度"只在密度为常数时成立`, right: R`在小段上把密度看成常数：$\mathrm dm=\mu(x)\,\mathrm dx$，再积分 $M=\int_0^3\mu(x)\,\mathrm dx$`, test: R`$\mu(x)=x$ 的棒占 $[0,2]$，质量多少？`, ans: R`$\int_0^2x\,\mathrm dx=2$`, link: "题型 1、知识点 3" }
    ]
  });
})();
