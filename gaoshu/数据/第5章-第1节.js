/*
类型: 题型
标题: 高等数学 第5章 第1节 定积分的概念与性质 —— 知识点和题型梳理
科目: 高等数学
写入者: 高等数学科目项目
创建日期: 2026-12-07
更新日期: 2026-12-07
状态: 完成

页码一律是印刷页，转换稿页码标记在每页末尾（标记前面的内容属于该页）。
教材 = 同济第八版上册（5.1 在 p220–232：定义 p222–223，可积条件 p223–224，几何意义和例1 p224，近似计算 p225–228，
补充规定和性质1–2 p228，性质3–4 和推论 p229，性质5–6 p230，平均值和习题5-1 p231–232）；积分中值定理 ξ 可取在开区间见 5.2 例6 p237–238。
武忠祥讲义 = 武忠祥高等数学辅导讲义（强化）第3章第二节（定积分概念、几何意义 p116，可积性 p117，性质和积分中值定理 p119，
题型一 定积分的概念、性质及几何意义 例1–例4 p119–121，几何意义常用结论 p122）；
武忠祥严选题 = 武忠祥基础篇高等数学基础严选题 第5章（题目 p37–45，答案 p46，只有答案没有过程）；
吉米 = 吉米多维奇习题精选精解 第5章 §1【451】–【469】（转换稿页码识别不清，只写题号，以纸质书为准）。
恆期末只用武忠祥，张宇的书不列页码。本节没有考研增量（考研内容放章末）。
计算都用 sympy 验算过（/home/user/verify/5.1.py）。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "5.1",
    chapter: 5,
    title: "定积分的概念与性质",
    pages: "教材 p220–232",
    sources: [
      "教材 第五章第一节 p220–232；第二节例6 p237–238（积分中值定理 ξ 在开区间）",
      "武忠祥讲义 第3章第二节 定积分的概念、几何意义、可积性 p116–117；性质与积分中值定理 p119；题型一 例1–例4 p119–121；几何意义结论 p122",
      "武忠祥严选题 第5章 选择1、4、5，填空1、3，解答11、12（p37–45，答案 p46）",
      "吉米 第5章 §1【451】–【469】"
    ],
    updated: "2026-12-07",

    framework: {
      main: R`定积分是"==分割、近似、求和、取极限=="得到的一个==数==：$\int_a^bf(x)\,\mathrm dx=\lim\limits_{\lambda\to0}\sum f(\xi_i)\Delta x_i$。它只和==被积函数与积分区间==有关；几何上是曲边梯形面积的==代数和==。连续或"有界且只有有限个间断点"就可积。性质分两组：==等式==（线性、区间可加）用来拆，==不等式==（保号、估值、中值定理）用来比大小、估范围、求极限。`,
      nodes: [
        { id: "SUM", go: "p1", col: 0, row: 1, kind: "build", label: "积分和的极限", sub: "分割、近似、求和、取极限" },
        { id: "DEF", go: "p1", col: 1, row: 1, kind: "map", label: "定积分", sub: R`$\int_a^bf(x)\,\mathrm dx$ 是一个数` },
        { id: "INT", go: "p3", col: 1, row: 0, kind: "prop", label: "可积条件", sub: "连续；有界 + 有限个间断点" },
        { id: "GEO", go: "p4", col: 2, row: 0, kind: "prop", label: "几何意义", sub: "面积的代数和" },
        { id: "LIM", go: "p5", col: 0, row: 2, kind: "func", label: "和式求极限", sub: R`$\frac1n\sum f\!\left(\frac in\right)\to\int_0^1f$` },
        { id: "EQ", go: "p7", col: 2, row: 1, kind: "prop", label: "线性、区间可加", sub: "拆积分" },
        { id: "INEQ", go: "p8", col: 1, row: 2, kind: "prop", label: "保号、估值", sub: "比大小、估范围" },
        { id: "MVT", go: "p10", col: 2, row: 2, kind: "func", label: "积分中值定理", sub: R`$\int_a^bf=f(\xi)(b-a)$` }
      ],
      edges: [
        { from: "SUM", to: "DEF", label: "极限存在即定义" },
        { from: "INT", to: "DEF", label: "保证存在" },
        { from: "DEF", to: "GEO", label: "解释成面积" },
        { from: "DEF", to: "LIM", label: "反过来算极限" },
        { from: "DEF", to: "EQ", label: "等式性质" },
        { from: "DEF", to: "INEQ", label: "不等式性质" },
        { from: "INEQ", to: "MVT", label: "估值 + 介值" }
      ],
      keys: [
        { q: R`定积分的定义里，哪两个"任意"和哪个"极限过程"缺一不可？`, a: R`对 $[a,b]$ ==任意分割==、在每个小区间上==任意取点 $\xi_i$==，当最大小区间长度 ==$\lambda\to0$== 时积分和的极限都存在且相等（教材 p222–223）。$\lambda\to0$ 能推出 $n\to\infty$，反过来不行。` },
        { q: R`定积分的值由什么决定？和积分变量用什么字母有没有关系？`, a: R`只由==被积函数和积分区间==决定，==与积分变量的记法无关==：$\int_a^bf(x)\,\mathrm dx=\int_a^bf(t)\,\mathrm dt$（教材 p223）。所以 $\int_a^bf(x)\,\mathrm dx$ 是一个==常数==，遇到 "$f(x)=\cdots+\int_0^1f(x)\,\mathrm dx$" 就设它为 $A$。` },
        { q: R`怎样用定积分求和式的极限？`, a: R`把和式凑成 $\frac1n\sum_{i=1}^nf\!\left(\frac in\right)$，则极限等于 ==$\int_0^1f(x)\,\mathrm dx$==（武忠祥讲义 p116 注(2)）；关键是提出 $\frac1n$，把每一项写成 ==$\frac in$ 的同一个函数==。` },
        { q: R`定积分的不等式性质有哪几条？各用来做什么？`, a: R`保号性和保序性（$a<b$ 时 $f\leqslant g\Rightarrow\int_a^bf\leqslant\int_a^bg$）用来==比较大小==；估值定理 $m(b-a)\leqslant\int_a^bf\leqslant M(b-a)$ 用来==估计范围==；积分中值定理 $\int_a^bf=f(\xi)(b-a)$ 用来==去掉积分号==（教材 p229–230）。` }
      ]
    },

    points: [
      {
        group: "一、定积分的概念",
        items: [
          {
            id: "p1", kind: "定义", name: "定积分的定义", page: "教材 p222–223",
            body: R`设 $f(x)$ 在 $[a,b]$ 上==有界==。在 $[a,b]$ 中任意插入分点 $a=x_0<x_1<\cdots<x_n=b$，记 $\Delta x_i=x_i-x_{i-1}$，在每个小区间上任取 $\xi_i\in[x_{i-1},x_i]$，作和 $S=\sum_{i=1}^nf(\xi_i)\Delta x_i$。记 $\lambda=\max\{\Delta x_1,\cdots,\Delta x_n\}$，如果当 ==$\lambda\to0$== 时这和的极限总存在，且==与分法及 $\xi_i$ 的取法无关==，就称这个极限 $I$ 为 $f(x)$ 在 $[a,b]$ 上的定积分：$$\int_a^bf(x)\,\mathrm dx=\lim_{\lambda\to0}\sum_{i=1}^nf(\xi_i)\Delta x_i.$$`,
            notes: [
              R`四步：==分割、近似（以直代曲）、求和、取极限==；曲边梯形面积和变速运动路程都是这个结构（教材 p220–222）`,
              R`!!$\lambda\to0$ 不能换成 $n\to\infty$!!：分点越来越多，最长的小区间不一定变短；只有在==等分==时两者才等价`,
              R`和式 $\sum f(\xi_i)\Delta x_i$ 叫做积分和；定积分存在就说 $f$ 在 $[a,b]$ 上==可积==（教材 p223）`,
              R`ε–δ 说法不考，这里不展开`
            ],
            quiz: R`定义里如果只取等分、只取右端点 $\xi_i=x_i$，算出的极限存在，能不能说明 $f$ 可积？`
          },
          {
            id: "p2", kind: "结论", name: "定积分只与被积函数和区间有关", page: "教材 p223",
            body: R`定积分的值==只与被积函数及积分区间有关，而与积分变量的记法无关==：$$\int_a^bf(x)\,\mathrm dx=\int_a^bf(t)\,\mathrm dt=\int_a^bf(u)\,\mathrm du.$$因此可积函数在固定区间上的定积分是一个==确定的常数==。`,
            notes: [
              R`题目给出 $f(x)=g(x)+h(x)\int_0^1f(t)\,\mathrm dt$ 时，==令 $A=\int_0^1f(t)\,\mathrm dt$==，两边在 $[0,1]$ 上积分，解关于 $A$ 的方程（吉米【456】–【458】）`,
              R`!!上限是变量时就不再是常数!!：$\int_a^xf(t)\,\mathrm dt$ 是 $x$ 的函数（下一节 5.2）`
            ],
            quiz: R`$f(x)=x-\int_0^\pi f(x)\cos x\,\mathrm dx$ 中，$\int_0^\pi f(x)\cos x\,\mathrm dx$ 是常数还是 $x$ 的函数？`
          },
          {
            id: "p3", kind: "定理", name: "可积的条件", page: "教材 p223–224；武忠祥讲义 p117",
            body: R`充分条件：（定理1）$f(x)$ 在 $[a,b]$ 上==连续==，则可积；（定理2）$f(x)$ 在 $[a,b]$ 上==有界，且只有有限个间断点==，则可积。必要条件：可积 $\Rightarrow$ $f(x)$ 在 $[a,b]$ 上==有界==（武忠祥讲义 p117）。`,
            notes: [
              R`定理2 里"有界"不能丢：$\frac1x$ 在 $(0,1]$ 上只有一个间断点但==无界==，在 $[0,1]$ 上不可积（它是下一节之后的反常积分）`,
              R`!!可积和有原函数是两回事!!：$\operatorname{sgn}x$ 在 $[-1,1]$ 上有跳跃间断点，可积（$\int_{-1}^1\operatorname{sgn}x\,\mathrm dx=0$），但==没有原函数==（含第一类间断点的函数没有原函数，第4章）`,
              R`有限个点上改变函数值，不影响可积性和积分值`
            ],
            quiz: R`$f$ 在 $[a,b]$ 上可积，$|f|$ 一定可积吗？$f$ 在 $[a,b]$ 上有界，一定可积吗？`
          },
          {
            id: "p4", kind: "结论", name: "定积分的几何意义", page: "教材 p224；武忠祥讲义 p116–117",
            body: R`$f(x)\geqslant0$ 时，$\int_a^bf(x)\,\mathrm dx$ 是曲线 $y=f(x)$、直线 $x=a$、$x=b$ 与 $x$ 轴围成的==曲边梯形面积==；$f(x)\leqslant0$ 时是面积的==负值==；$f$ 有正有负时，是 ==$x$ 轴上方面积减去下方面积==。`,
            notes: [
              R`常用：$\int_0^a\sqrt{a^2-x^2}\,\mathrm dx=\frac\pi4a^2$（四分之一圆），$\int_{-a}^a\sqrt{a^2-x^2}\,\mathrm dx=\frac\pi2a^2$，$\int_0^{2a}\sqrt{2ax-x^2}\,\mathrm dx=\frac\pi2a^2$（武忠祥讲义 p122）`,
              R`!!定积分不等于面积!!：图形面积是 $\int_a^b|f(x)|\,\mathrm dx$；例如 $\int_0^{2\pi}\sin x\,\mathrm dx=0$，但面积是 4`,
              R`奇函数在对称区间上积分为 0、偶函数是一半的 2 倍，几何上就能看出来（教材 习题5-1 第3题 p231）`
            ],
            quiz: R`$\int_0^2\sqrt{2x-x^2}\,\mathrm dx$ 表示什么图形的面积？等于多少？`
          },
          {
            id: "p5", kind: "方法", name: "用定积分求和式的极限", page: "武忠祥讲义 p116",
            body: R`$f$ 在 $[0,1]$ 上连续时，把 $[0,1]$ $n$ 等分、取右端点，得$$\int_0^1f(x)\,\mathrm dx=\lim_{n\to\infty}\frac1n\sum_{i=1}^nf\!\left(\frac in\right).$$一般地 $\lim\limits_{n\to\infty}\frac{b-a}n\sum_{i=1}^nf\!\left(a+\frac{b-a}ni\right)=\int_a^bf(x)\,\mathrm dx$（吉米 §1 要点1）。==右端的极限通过左端的积分来计算==。`,
            notes: [
              R`识别信号：和式有 $n$ 项、每项能写成 ==$\frac1n\cdot f\!\left(\frac in\right)$==；常见先提出 $\frac1n$ 或 $\frac1{n^2}$ 再整理`,
              R`连续保证可积，所以可以只用"等分 + 右端点"这一种特殊分法来算（教材 例1 p224 的理由）`,
              R`乘积形式先取对数化成和（武忠祥讲义 题型一 例1 p119–120）`,
              R`项数不是 $n$ 时要对应改区间：$\sum_{i=1}^{2n}\frac1n f\!\left(\frac in\right)\to\int_0^2f(x)\,\mathrm dx$`
            ],
            quiz: R`$\lim\limits_{n\to\infty}\left(\frac1{n+1}+\frac1{n+2}+\cdots+\frac1{2n}\right)$ 对应哪个定积分？`
          }
        ]
      },
      {
        group: "二、定积分的性质",
        items: [
          {
            id: "p6", kind: "定义", name: "两点补充规定", page: "教材 p228",
            body: R`(1) $b=a$ 时，$\int_a^af(x)\,\mathrm dx=0$；(2) $a>b$ 时，$\int_a^bf(x)\,\mathrm dx=-\int_b^af(x)\,\mathrm dx$。即==交换上下限，积分变号==。`,
            notes: [
              R`有了这两条，区间可加性对 $a,b,c$ 的任意位置都成立（教材 p229）`,
              R`!!不等式性质都要求 $a<b$!!；下限大于上限时先交换上下限再用`
            ],
            quiz: R`$\int_2^0\mathrm e^{x^2-x}\,\mathrm dx$ 是正数还是负数？`
          },
          {
            id: "p7", kind: "性质", name: "线性性与区间可加性", page: "教材 p228–229",
            body: R`性质1 ==$\int_a^b[\alpha f(x)+\beta g(x)]\,\mathrm dx=\alpha\int_a^bf(x)\,\mathrm dx+\beta\int_a^bg(x)\,\mathrm dx$==；性质2 ==$\int_a^bf(x)\,\mathrm dx=\int_a^cf(x)\,\mathrm dx+\int_c^bf(x)\,\mathrm dx$==，不论 $a,b,c$ 的相对位置；性质3 $\int_a^b1\,\mathrm dx=b-a$。`,
            notes: [
              R`区间可加性是==分段函数、绝对值函数==求定积分的依据：在分段点、零点处拆开`,
              R`已知几个积分值求组合，直接用线性和可加性（教材 习题5-1 第8题 p232）`
            ],
            quiz: R`已知 $\int_{-1}^13f(x)\,\mathrm dx=18$，$\int_{-1}^3f(x)\,\mathrm dx=4$，求 $\int_1^3f(x)\,\mathrm dx$。`
          },
          {
            id: "p8", kind: "性质", name: "保号性与保序性", page: "教材 p229；习题5-1 第12题 p232",
            body: R`性质4 若在 $[a,b]$ 上 $f(x)\geqslant0$，则 ==$\int_a^bf(x)\,\mathrm dx\geqslant0$（$a<b$）==。推论1 若 $f(x)\leqslant g(x)$，则 $\int_a^bf\leqslant\int_a^bg$（$a<b$）。推论2 ==$\left|\int_a^bf(x)\,\mathrm dx\right|\leqslant\int_a^b|f(x)|\,\mathrm dx$==（$a<b$）。`,
            notes: [
              R`严格不等号的条件：$f$ ==连续==、$f\geqslant0$ 且 ==$f$ 不恒为 0== $\Rightarrow\int_a^bf>0$（教材 习题5-1 第12(1)题）`,
              R`比较两个积分的大小：==同一区间上比较被积函数==（教材 习题5-1 第13题 p232）`,
              R`推论2 的 $\int|f|$ 是"面积"，$|\int f|$ 是"代数和的绝对值"，前者不小于后者`
            ],
            quiz: R`$\int_1^2\ln x\,\mathrm dx$ 与 $\int_1^2(\ln x)^2\,\mathrm dx$ 哪个大？根据是什么？`
          },
          {
            id: "p9", kind: "性质", name: "估值定理", page: "教材 p230",
            body: R`性质5 设 $M$ 和 $m$ 分别是 $f(x)$ 在 $[a,b]$ 上的最大值和最小值，则 $$m(b-a)\leqslant\int_a^bf(x)\,\mathrm dx\leqslant M(b-a)\quad(a<b).$$`,
            notes: [
              R`做法：先在区间上求 $f$ 的==最值==（求导找驻点，比较端点），再乘区间长度`,
              R`例：$x^4$ 在 $\left[\frac12,1\right]$ 上单调增，$\frac1{32}\leqslant\int_{\frac12}^1x^4\,\mathrm dx\leqslant\frac12$（教材 p230）`,
              R`!!下限大于上限时!!先写成 $-\int_b^a$ 再估计，不等号方向会反过来（教材 习题5-1 第10(4)题）`
            ],
            quiz: R`估计 $\int_1^4(x^2+1)\,\mathrm dx$ 的范围。`
          },
          {
            id: "p10", kind: "定理", name: "积分中值定理与平均值", page: "教材 p230–231；p237–238",
            body: R`性质6（积分中值定理）若 $f(x)$ 在 $[a,b]$ 上==连续==，则至少存在一点 $\xi\in[a,b]$，使 $$\int_a^bf(x)\,\mathrm dx=f(\xi)(b-a).$$$\frac1{b-a}\int_a^bf(x)\,\mathrm dx$ 称为 $f(x)$ 在 $[a,b]$ 上的==平均值==。`,
            notes: [
              R`证明：估值定理各边除以 $b-a$，再用连续函数的==介值定理==（教材 p230）`,
              R`==$\xi$ 可以取在开区间 $(a,b)$ 内==（教材 5.2 例6 p237–238，用拉格朗日中值定理证明）；武忠祥讲义 p119 特别提醒"这给此定理的应用带来方便"`,
              R`几何意义：曲边梯形面积等于同底、高为 $f(\xi)$ 的矩形面积（教材 p231）`,
              R`用途：==去掉积分号==，把 $\int_x^{x+2}g(t)\,\mathrm dt$ 化成 $2g(\xi)$ 后求极限；与罗尔定理配合做证明题（武忠祥讲义 p119）`
            ],
            quiz: R`积分中值定理要求 $f$ 满足什么条件？$\xi$ 能不能取到端点？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", name: "和式的极限化成定积分", level: "期末",
        signal: R`求 $n\to\infty$ 时 ==$n$ 项和==的极限，各项结构相同，只差一个 $i$（或 $k$）`,
        example: { q: R`求 $\lim\limits_{n\to\infty}\left(\dfrac{\sqrt{n^2-1^2}}{n^2+1}+\dfrac{\sqrt{n^2-2^2}}{n^2+1}+\cdots+\dfrac{\sqrt{n^2-n^2}}{n^2+1}\right)$。`, src: "武忠祥严选题 第5章 解答12 p45（答案 p46）" },
        idea: {
          key: R`==提出 $\frac1n$，把通项写成 $f\!\left(\frac in\right)$==，和式就是 $\int_0^1f(x)\,\mathrm dx$ 的积分和；凑不齐的因子先单独求极限或夹逼。`,
          how: [
            R`++写出通项++，看能否提出 $\frac1n$ 后只剩 $\frac in$ 的函数`,
            R`++处理多余因子++：如 $\frac{n^2}{n^2+1}\to1$ 可以单独提出来；分母 $n^2+i$ 与 $n^2$ 相差不大时用夹逼`,
            R`++确定 $f$ 和区间++：$\frac1n\sum_{i=1}^nf\!\left(\frac in\right)\to\int_0^1f(x)\,\mathrm dx$`,
            R`++算定积分++，必要时用几何意义`
          ],
          refs: [
            { src: "武忠祥讲义 p116 注(2)", text: R`若 $f(x)$ 在区间 $[0,1]$ 上连续，则积分 $\int_0^1f(x)\,\mathrm dx$ 存在……等式右端的极限可通过等式左端的积分来计算.` },
            { src: "吉米 §1 要点1", text: R`使用以上两个公式可计算某些和式的极限` }
          ]
        },
        think: R`分子 $\sqrt{n^2-i^2}=n\sqrt{1-\left(\frac in\right)^2}$，分母 $n^2+1$ 和 $n^2$ 只差常数，提出 $\frac{n^2}{n^2+1}\to1$ 即可。`,
        first: R`原式 $=\dfrac{n^2}{n^2+1}\cdot\dfrac1n\sum_{i=1}^n\sqrt{1-\left(\dfrac in\right)^2}$`,
        steps: [
          R`++整理通项++：$\dfrac{\sqrt{n^2-i^2}}{n^2+1}=\dfrac{n^2}{n^2+1}\cdot\dfrac1n\sqrt{1-\left(\dfrac in\right)^2}$`,
          R`++分开取极限++：$\dfrac{n^2}{n^2+1}\to1$；$\dfrac1n\sum_{i=1}^n\sqrt{1-\left(\dfrac in\right)^2}\to\int_0^1\sqrt{1-x^2}\,\mathrm dx$（定积分定义，武忠祥讲义 p116）`,
          R`++几何意义++：$\int_0^1\sqrt{1-x^2}\,\mathrm dx$ 是单位圆的四分之一，等于 $\dfrac\pi4$`,
          R`**++下结论++** 原式 $=\dfrac\pi4$（武忠祥严选题 答案 p46）`
        ],
        pitfall: R`!!把 $n^2+1$ 直接当成 $n^2$!!要说明理由（提出 $\frac{n^2}{n^2+1}$ 或夹逼）；分母是 $n^2+i$ 这种随 $i$ 变的，才必须夹逼`,
        practice: "武忠祥严选题 第5章 解答11、12（p45，答案 p46）；武忠祥讲义 题型一 例1 及其后类似题（p119–120）"
      },
      {
        id: "t2", name: "用几何意义求定积分", level: "期末",
        signal: R`被积函数是 ==$\sqrt{a^2-x^2}$、$\sqrt{2ax-x^2}$、$|x|$、一次函数==等，图形是圆、三角形、梯形`,
        example: { q: R`利用几何意义求：(1) $\int_{-1}^2|x|\,\mathrm dx$；(2) $\int_{-3}^3\sqrt{9-x^2}\,\mathrm dx$。`, src: "教材 习题5-1 第4(3)(4)题 p231–232" },
        idea: {
          key: R`==画出被积函数的图形==，定积分 = $x$ 轴上方面积 − 下方面积；能看出是圆、三角形就直接用面积公式。`,
          how: [
            R`++画图++：$y=\sqrt{a^2-x^2}$ 是上半圆，$y=\sqrt{2ax-x^2}$ 是以 $(a,0)$ 为圆心的上半圆`,
            R`++确定积分区间对应的那一块图形++`,
            R`++用面积公式++，下方的面积取负号`
          ],
          refs: [
            { src: "武忠祥讲义 p122 注", text: R`由定积分的几何意义知 $\int_0^a\sqrt{a^2-x^2}\,\mathrm dx=\frac\pi4a^2$；$\int_0^a\sqrt{2ax-x^2}\,\mathrm dx=\frac\pi4a^2$；$\int_0^{2a}\sqrt{2ax-x^2}\,\mathrm dx=\frac\pi2a^2$` }
          ]
        },
        think: R`$|x|$ 在 $[-1,0]$ 和 $[0,2]$ 上各是一个三角形；$\sqrt{9-x^2}$ 是半径 3 的上半圆。`,
        first: R`画图：(1) 两个直角三角形；(2) 半径为 3 的上半圆`,
        steps: [
          R`++(1) 两块三角形面积++：$[-1,0]$ 上面积 $\dfrac12\cdot1\cdot1=\dfrac12$，$[0,2]$ 上面积 $\dfrac12\cdot2\cdot2=2$`,
          R`++(1) 相加++：$\int_{-1}^2|x|\,\mathrm dx=\dfrac12+2=\dfrac52$`,
          R`**++(2) 半圆面积++** $\int_{-3}^3\sqrt{9-x^2}\,\mathrm dx=\dfrac12\pi\cdot3^2=\dfrac92\pi$`
        ],
        pitfall: R`$|x|$ 在 $[-1,0]$ 上图形在 $x$ 轴上方，面积取正；!!只有 $f<0$ 的部分才取负!!`,
        practice: "教材 习题5-1 第3、4题（p231–232）；武忠祥讲义 题型二 例1（p121–122）；武忠祥严选题 第5章 填空3（p40）"
      },
      {
        id: "t3", name: "比较定积分的大小", level: "期末",
        signal: R`问"哪个积分大"，或选择题给出几个积分的大小关系，==积分区间相同==`,
        example: { q: R`说明下列各对积分哪个大：(1) $\int_1^2\ln x\,\mathrm dx$ 与 $\int_1^2(\ln x)^2\,\mathrm dx$；(2) $\int_0^1\mathrm e^x\,\mathrm dx$ 与 $\int_0^1(1+x)\,\mathrm dx$。`, src: "教材 习题5-1 第13(3)(5)题 p232" },
        idea: {
          key: R`==同一区间上比较被积函数==：$f\leqslant g$ 且不恒等、连续，则 $\int_a^bf<\int_a^bg$（$a<b$）。`,
          how: [
            R`++检查区间++：同一区间且 $a<b$；区间不同时先换元或拆区间化到同一区间`,
            R`++比较被积函数++：作差、作商，或用已知不等式（$\mathrm e^x\geqslant1+x$、$x\geqslant\ln(1+x)$、$\tan x>x$ 等）`,
            R`++用保序性下结论++，说明"连续且不恒等"所以严格不等`
          ],
          refs: [
            { src: "教材 p229 推论1", text: R`如果在区间 $[a,b]$ 上 $f(x)\leqslant g(x)$，那么 $\int_a^bf(x)\,\mathrm dx\leqslant\int_a^bg(x)\,\mathrm dx\ (a<b)$` },
            { src: "吉米【452】解", text: R`因为当 $x>0$ 时，有 $\tan x>x$，于是 $\frac{\tan x}x>1$，$\frac x{\tan x}<1$` }
          ]
        },
        think: R`(1) 在 $[1,2]$ 上 $0\leqslant\ln x<1$，平方变小；(2) $\mathrm e^x\geqslant1+x$，只在 $x=0$ 取等。`,
        first: R`(1) 在 $[1,2]$ 上 $0\leqslant\ln x\leqslant\ln2<1$，所以 $(\ln x)^2\leqslant\ln x$`,
        steps: [
          R`++(1) 比较被积函数++：$(\ln x)^2\leqslant\ln x$，且只在 $x=1$ 处相等，两者连续`,
          R`++(1) 下结论++：$\int_1^2\ln x\,\mathrm dx>\int_1^2(\ln x)^2\,\mathrm dx$（教材 p229 推论1，习题5-1 第12(3)题）`,
          R`++(2) 比较被积函数++：令 $g(x)=\mathrm e^x-1-x$，$g'(x)=\mathrm e^x-1\geqslant0$，$g(0)=0$，所以在 $[0,1]$ 上 $\mathrm e^x\geqslant1+x$，只在 $x=0$ 取等`,
          R`**++(2) 下结论++** $\int_0^1\mathrm e^x\,\mathrm dx>\int_0^1(1+x)\,\mathrm dx$（验算：$\mathrm e-1\approx1.718>1.5$）`
        ],
        pitfall: R`!!区间是 $[c,1]$ 而 $c$ 可能大于 1 时!!，$f\leqslant g$ 推不出 $\int_c^1f\leqslant\int_c^1g$（武忠祥严选题 选择5）`,
        practice: "教材 习题5-1 第13题（p232）；吉米【451】–【453】；武忠祥严选题 第5章 选择4、5（p38）"
      },
      {
        id: "t4", name: "估计定积分的值", level: "期末",
        signal: R`"估计下列积分的值"，或证明 $A\leqslant\int_a^bf\leqslant B$，被积函数==积不出或很难积==`,
        example: { q: R`估计积分 $\int_2^0\mathrm e^{x^2-x}\,\mathrm dx$ 的值。`, src: "教材 习题5-1 第10(4)题 p232" },
        idea: {
          key: R`==求出 $f$ 在区间上的最大值 $M$、最小值 $m$==，则 $m(b-a)\leqslant\int_a^bf\leqslant M(b-a)$；下限大于上限时先交换。`,
          how: [
            R`++化成 $a<b$++：$\int_b^a=-\int_a^b$`,
            R`++求最值++：求导找驻点，比较驻点和端点的函数值；单调时直接取端点`,
            R`++用估值定理++写出不等式`,
            R`++还原++：有负号时不等式两边同乘 $-1$，方向反过来`
          ],
          refs: [
            { src: "教材 p230 性质5", text: R`设 $M$ 及 $m$ 分别是函数 $f(x)$ 在区间 $[a,b]$ 上的最大值及最小值，则 $m(b-a)\leqslant\int_a^bf(x)\,\mathrm dx\leqslant M(b-a)\ (a<b)$` }
          ]
        },
        think: R`上限 0 小于下限 2，先写成 $-\int_0^2$；指数 $x^2-x$ 在 $[0,2]$ 上的最值决定 $\mathrm e^{x^2-x}$ 的最值。`,
        first: R`$\int_2^0\mathrm e^{x^2-x}\,\mathrm dx=-\int_0^2\mathrm e^{x^2-x}\,\mathrm dx$`,
        steps: [
          R`++求指数的最值++：$u=x^2-x$，$u'=2x-1=0$ 得 $x=\frac12$；$u(0)=0$，$u\!\left(\frac12\right)=-\frac14$，$u(2)=2$，所以 $-\frac14\leqslant u\leqslant2$`,
          R`++得被积函数的最值++：$m=\mathrm e^{-\frac14}$，$M=\mathrm e^2$`,
          R`++估值++：$2\mathrm e^{-\frac14}\leqslant\int_0^2\mathrm e^{x^2-x}\,\mathrm dx\leqslant2\mathrm e^2$（教材 p230 性质5）`,
          R`**++乘 $-1$ 下结论++** $-2\mathrm e^2\leqslant\int_2^0\mathrm e^{x^2-x}\,\mathrm dx\leqslant-2\mathrm e^{-\frac14}$`
        ],
        pitfall: R`!!忘了上限比下限小!!，写成 $2\mathrm e^{-\frac14}\leqslant\int_2^0\leqslant2\mathrm e^2$，符号全错；最值只比端点、漏了驻点 $x=\frac12$`,
        practice: "教材 例（p230）、习题5-1 第10题（p232）；吉米【454】"
      },
      {
        id: "t5", name: "定积分是常数：设为 A 再积分", level: "期末",
        signal: R`$f(x)$ 的表达式里含有 ==$\int_a^bf(x)\,\mathrm dx$（上下限都是常数）==，求 $f(x)$ 或这个积分`,
        example: { q: R`设 $f(x)=\dfrac1{1+x^2}+\sqrt{1-x^2}\int_0^1f(x)\,\mathrm dx$，求 $\int_0^1f(x)\,\mathrm dx$。`, src: "吉米【456】" },
        idea: {
          key: R`==上下限是常数的定积分是一个数==，设为 $A$，等式两边在同一区间上积分（或乘上某函数再积分），得到关于 $A$ 的方程。`,
          how: [
            R`++设常数++：$A=\int_a^bf(x)\,\mathrm dx$（有几个不同的积分就设几个）`,
            R`++两边积分++：对等式两边在 $[a,b]$ 上积分；若给的是 $\int f(x)g(x)\,\mathrm dx$，就两边同乘 $g(x)$ 再积分`,
            R`++解方程++求出 $A$，回代得 $f(x)$`
          ],
          refs: [
            { src: "吉米【456】点评", text: R`由 $\int_0^1f(x)\,\mathrm dx$ 为常数，只要在等式两端求定积分即可得到答案` },
            { src: "武忠祥讲义 题型二 例12 p126", text: R`等式两端同乘 $\sin x$ 并从 $-\pi$ 到 $\pi$ 积分` }
          ]
        },
        think: R`$\int_0^1f(x)\,\mathrm dx$ 是常数，记为 $A$；两边从 0 到 1 积分，右边出现 $\int_0^1\frac{\mathrm dx}{1+x^2}=\frac\pi4$ 和 $A\int_0^1\sqrt{1-x^2}\,\mathrm dx=\frac\pi4A$。`,
        first: R`设 $A=\int_0^1f(x)\,\mathrm dx$，则 $f(x)=\dfrac1{1+x^2}+A\sqrt{1-x^2}$`,
        steps: [
          R`++两边在 $[0,1]$ 上积分++：$A=\int_0^1\dfrac{\mathrm dx}{1+x^2}+A\int_0^1\sqrt{1-x^2}\,\mathrm dx$`,
          R`++算出两个积分++：$\int_0^1\dfrac{\mathrm dx}{1+x^2}=\arctan1=\dfrac\pi4$；$\int_0^1\sqrt{1-x^2}\,\mathrm dx=\dfrac\pi4$（几何意义）`,
          R`++解方程++：$A=\dfrac\pi4+\dfrac\pi4A$，$A\left(1-\dfrac\pi4\right)=\dfrac\pi4$`,
          R`**++下结论++** $\int_0^1f(x)\,\mathrm dx=\dfrac\pi{4-\pi}$（吉米【456】）`
        ],
        pitfall: R`!!对等式两边求导!!：右边的积分是常数，求导后消失，得不到 $A$；只有上限是变量时才求导（5.2）`,
        practice: "吉米【456】–【458】；武忠祥讲义 题型二 例12 及其后类似题（p126）；武忠祥严选题 第5章 填空9（p42）"
      },
      {
        id: "t6", name: "积分中值定理去掉积分号求极限", level: "拔高",
        signal: R`求极限，积分的==上下限都在变==（如 $\int_x^{x+2}$、$\int_n^{n+p}$），被积函数积不出`,
        example: { q: R`设 $f(x)$ 连续，且 $\lim\limits_{x\to+\infty}f(x)=1$，求 $\lim\limits_{x\to+\infty}\int_x^{x+2}t\sin\dfrac3t\cdot f(t)\,\mathrm dt$。`, src: "武忠祥讲义 第3章 题型一 例2 p120" },
        idea: {
          key: R`被积函数连续时 ==$\int_x^{x+l}g(t)\,\mathrm dt=l\,g(\xi)$，$\xi$ 夹在 $x$ 与 $x+l$ 之间==，$x\to+\infty$ 时 $\xi\to+\infty$，转化为函数极限。`,
          how: [
            R`++验条件++：被积函数在积分区间上连续`,
            R`++用积分中值定理++：$\int_x^{x+l}g(t)\,\mathrm dt=l\cdot g(\xi)$，$x<\xi<x+l$`,
            R`++说明 $\xi$ 的去向++：$x\to+\infty$ 时 $\xi\to+\infty$`,
            R`++求 $g(\xi)$ 的极限++`
          ],
          refs: [
            { src: "武忠祥讲义 p119", text: R`注 注意这里的 $\xi$ 是在开区间里，这给此定理的应用带来方便.` }
          ]
        },
        think: R`积分区间长度固定为 2，两端都趋于 $+\infty$；$t\sin\frac3t\to3$，$f(t)\to1$。`,
        first: R`由积分中值定理，$\int_x^{x+2}t\sin\dfrac3tf(t)\,\mathrm dt=2\xi\sin\dfrac3\xi\cdot f(\xi)$，$x<\xi<x+2$`,
        steps: [
          R`++用中值定理++（被积函数在 $[x,x+2]$ 上连续）：原积分 $=2\xi\sin\dfrac3\xi\cdot f(\xi)$，$x<\xi<x+2$`,
          R`++$\xi$ 的去向++：$x\to+\infty$ 时 $\xi\to+\infty$`,
          R`++求极限++：$\xi\sin\dfrac3\xi=3\cdot\dfrac{\sin(3/\xi)}{3/\xi}\to3$，$f(\xi)\to1$`,
          R`**++下结论++** 原式 $=2\cdot3\cdot1=6$（武忠祥讲义 p120）`
        ],
        pitfall: R`!!区间长度随 $n$ 变、被积函数含 $n$ 时!!，$\xi$ 依赖 $n$，要写成 $\xi_n$，不能当成固定的数（见易错点 e1）`,
        practice: "武忠祥讲义 题型一 例2、例3 及其后类似题（p120–121）"
      },
      {
        id: "t7", name: "积分区间待定：使积分取最大值", level: "期末",
        signal: R`积分上下限含参数，问"$a,b$ 取何值时积分最大（最小）"`,
        example: { q: R`设 $a<b$，问 $a,b$ 取什么值时，积分 $\int_a^b(x-x^2)\,\mathrm dx$ 取得最大值？`, src: "教材 习题5-1 第5题 p231" },
        idea: {
          key: R`积分 = 上方面积 − 下方面积，==区间恰好取成被积函数 $\geqslant0$ 的全部范围==时最大。`,
          how: [
            R`++求被积函数的正负区间++`,
            R`++用区间可加性和保号性论证++：多取一段 $f<0$ 的区间会减小积分，少取一段 $f>0$ 的区间也会减小`,
            R`++算出最大值++`
          ],
          refs: [
            { src: "教材 p224", text: R`在 $[a,b]$ 上 $f(x)$ 既取得正值又取得负值时……定积分表示 $x$ 轴上方图形面积减去 $x$ 轴下方图形面积所得之差` }
          ]
        },
        think: R`$x-x^2=x(1-x)$ 在 $[0,1]$ 上 $\geqslant0$，其余地方 $<0$，所以区间就取 $[0,1]$。`,
        first: R`$x-x^2=x(1-x)\geqslant0\iff0\leqslant x\leqslant1$`,
        steps: [
          R`++看正负++：$f(x)=x-x^2$ 在 $[0,1]$ 上非负，在 $(-\infty,0)$ 和 $(1,+\infty)$ 上为负`,
          R`++论证++：对任意 $a<b$，$\int_a^bf=\int_{[a,b]\cap[0,1]}f+\int_{[a,b]\setminus[0,1]}f\leqslant\int_0^1f$（前一项不超过 $\int_0^1f$，后一项 $\leqslant0$；区间可加性与保号性，教材 p228–229）`,
          R`**++下结论++** $a=0$，$b=1$ 时最大，最大值 $\int_0^1(x-x^2)\,\mathrm dx=\dfrac12-\dfrac13=\dfrac16$`
        ],
        pitfall: R`!!对 $a$、$b$ 求偏导!!设 $F(a,b)$ 也能做，但要同时满足 $f(a)=0$、$f(b)=0$；只令一个导数为 0 会漏条件`,
        practice: "教材 习题5-1 第5题（p231）"
      }
    ],

    pitfalls: [
      { id: "e1", wrong: R`$\lim\limits_{n\to\infty}\int_0^1x^n\sqrt{1+x^2}\,\mathrm dx$：由积分中值定理 $=\xi^n\sqrt{1+\xi^2}$，$0<\xi<1$，所以极限为 0`, why: R`$\xi$ 依赖被积函数，$n$ 变了 $\xi$ 也变，应记为 $\xi_n$；$0<\xi_n<1$ 推不出 $\xi_n^n\to0$（如 $\xi_n=\frac n{n+1}$）。武忠祥称之为"经典错误"`, right: R`放缩：$0\leqslant\int_0^1x^n\sqrt{1+x^2}\,\mathrm dx\leqslant\sqrt2\int_0^1x^n\,\mathrm dx=\frac{\sqrt2}{n+1}\to0$（武忠祥讲义 题型一 例3 p120–121）`, test: R`同样的错误方法能不能算 $\lim\limits_{n\to\infty}n\int_0^1x^n\sqrt{1+x^2}\,\mathrm dx$？正确答案是多少？`, ans: R`不能（$n\xi_n^n$ 无法确定）；答案 $\sqrt2$（武忠祥讲义 p121）`, link: "题型 6、知识点 10" },
      { id: "e2", wrong: R`估计 $\int_2^0\mathrm e^{x^2-x}\,\mathrm dx$：最小值 $\mathrm e^{-\frac14}$、最大值 $\mathrm e^2$，所以 $2\mathrm e^{-\frac14}\leqslant\int_2^0\mathrm e^{x^2-x}\,\mathrm dx\leqslant2\mathrm e^2$`, why: R`估值定理要求下限小于上限；这里上限 0 小于下限 2，积分是负数`, right: R`先写成 $-\int_0^2$，得 $-2\mathrm e^2\leqslant\int_2^0\mathrm e^{x^2-x}\,\mathrm dx\leqslant-2\mathrm e^{-\frac14}$（教材 习题5-1 第10(4)题）`, test: R`$\int_1^0x^2\,\mathrm dx$ 在哪两个数之间？`, ans: R`$-1\leqslant\int_1^0x^2\,\mathrm dx\leqslant0$（准确值 $-\frac13$）`, link: "题型 4" },
      { id: "e3", wrong: R`$f(x)\leqslant g(x)$ 在 $[0,2]$ 上成立，所以对任意 $c\in(0,2)$ 有 $\int_c^1f(t)\,\mathrm dt\leqslant\int_c^1g(t)\,\mathrm dt$`, why: R`保序性要求下限小于上限；$c>1$ 时 $\int_c^1=-\int_1^c$，不等号反向`, right: R`只有 $\int_c^2f\leqslant\int_c^2g$ 对所有 $c\in(0,2)$ 成立（武忠祥严选题 选择5，答案 D）`, test: R`$f\leqslant g$ 在 $[0,2]$ 上，$c=1.5$ 时 $\int_c^1f$ 与 $\int_c^1g$ 谁大？`, ans: R`$\int_{1.5}^1f\geqslant\int_{1.5}^1g$`, link: "题型 3、知识点 6" },
      { id: "e4", wrong: R`$\lim\limits_{n\to\infty}\sum_{k=1}^{2n}\dfrac1{n+k}=\int_0^1\dfrac{\mathrm dx}{1+x}=\ln2$`, why: R`$\frac1{n+k}=\frac1n\cdot\frac1{1+k/n}$，$k$ 从 1 到 $2n$，$\frac kn$ 跑遍 $(0,2]$，对应区间是 $[0,2]$，不是 $[0,1]$`, right: R`$=\int_0^2\dfrac{\mathrm dx}{1+x}=\ln3$；先看 $\frac kn$ 的取值范围再定区间`, test: R`$\lim\limits_{n\to\infty}\sum_{k=1}^{n}\dfrac n{n^2+k^2}=$？`, ans: R`$\int_0^1\dfrac{\mathrm dx}{1+x^2}=\dfrac\pi4$`, link: "题型 1、知识点 5" },
      { id: "e5", wrong: R`$y=\sin x$ 与 $x$ 轴在 $[0,2\pi]$ 上围成的面积 $=\int_0^{2\pi}\sin x\,\mathrm dx=0$`, why: R`定积分是面积的代数和，$x$ 轴下方的部分取负号，正负抵消了`, right: R`面积 $=\int_0^{2\pi}|\sin x|\,\mathrm dx=2\int_0^\pi\sin x\,\mathrm dx=4$（教材 p224 几何意义）`, test: R`$y=x^3$ 与 $x$ 轴、$x=-1$、$x=1$ 围成的面积是多少？`, ans: R`$2\int_0^1x^3\,\mathrm dx=\dfrac12$（定积分 $\int_{-1}^1x^3\,\mathrm dx=0$）`, link: "知识点 4" },
      { id: "e6", wrong: R`$f(x)$ 在 $[a,b]$ 上可积，所以 $f(x)$ 在 $[a,b]$ 上有原函数`, why: R`可积只要有界且间断点有限，可以有跳跃间断点；而有跳跃间断点的函数没有原函数`, right: R`连续 $\Rightarrow$ 既可积又有原函数；可积和存在原函数互不包含（$\operatorname{sgn}x$ 可积无原函数；武忠祥严选题 选择1）`, test: R`$f(x)=\begin{cases}1,&x\geqslant0\\-1,&x<0\end{cases}$ 在 $[-1,1]$ 上可积吗？有原函数吗？`, ans: R`可积，$\int_{-1}^1f=0$；没有原函数（$x=0$ 是跳跃间断点）`, link: "知识点 3" },
      { id: "e7", wrong: R`$f(x)\geqslant0$ 且不恒为零，所以 $\int_a^bf(x)\,\mathrm dx>0$`, why: R`严格大于还需要 $f$ 连续：只在一个点取正值的函数积分仍为 0`, right: R`$f$ 在 $[a,b]$ 上连续、$f\geqslant0$、$f\not\equiv0$ $\Rightarrow\int_a^bf>0$（教材 习题5-1 第12(1)题）`, test: R`$f(x)=\begin{cases}1,&x=0\\0,&x\neq0\end{cases}$，$\int_{-1}^1f(x)\,\mathrm dx=$？`, ans: R`0（改变一个点的值不影响积分）`, link: "知识点 8" }
    ]
  });
})();
