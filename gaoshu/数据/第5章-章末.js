/*
类型: 题型
标题: 高等数学 第5章 章末 —— 全章复习与考研难度提升
科目: 高等数学
写入者: 高等数学科目项目
创建日期: 2026-12-07
更新日期: 2026-12-07
状态: 完成

页码一律是印刷页（转换稿的页码标记都写在每页末尾，标记前面的内容属于该页）。
武忠祥 = 《高等数学辅导讲义（强化）》第三章第二节 定积分（p116–135）、第三节 反常积分（p136–141）：
题型一 例1 p119，例2、例3 p120（"经典错误"注 p120–121）；题型二 例5 p123，例7 p123–124，例11 p125–126；
题型三 例5、例6 p128（例6 解和"类似"p129），例7 p130；反常积分 题型一 例2 p139，例3、例4 p140，题型二 例4 p141。
严选题 = 武忠祥《基础篇·高等数学基础严选题》第5章（题目 p37–45，答案 p46，只有答案没有过程）。
恆期末只用武忠祥，张宇的书和 660 题不列。思维导图把 5.1–5.4 串成一张图，可点到各节知识点；
下面的题型和混合自测是跨节综合、考研难度，按四个板块编排，小节里已经用过的例题这里不重复。
积分中值定理证明题、积分不等式（武忠祥 题型四 p132–135）总纲定为可跳，本页不收。
所有结果都用 mpmath 数值验算过，脚本 /home/user/verify/5.end.py。
*/
(function () {
  const R = String.raw;
  KB.addChapterEnd({
    chapter: 5,
    pages: "武忠祥 第3章第二节 p116–135、第三节 p136–141；严选题 第5章 p37–46",
    sources: [
      "武忠祥 第3章第二节 定积分：题型一 例1–例3 p119–121，题型二 例5、例7、例11 p123–126，题型三 例5–例7 p128–130",
      "武忠祥 第3章第三节 反常积分：题型一 例2–例4 p139–140，题型二 例4 p141",
      "严选题 第5章 选择3、4、7，填空6、8、9，解答9、11（p37–45，答案 p46）"
    ],
    updated: "2026-12-07",

    mindmap: {
      title: "全章思维导图",
      main: R`一条主线：==定积分是和式的极限==（5.1），算起来却靠==原函数==——桥梁是==变限积分 $\int_a^xf(t)\,\mathrm dt$==：$f$ 连续时它是 $f$ 的原函数（5.2），于是有==牛顿-莱布尼茨公式==。计算在不定积分的基础上多了==积分限==（5.3）：换元必换限，再加上对称、周期、区间再现、华里士这些"不求原函数"的工具。把区间或函数放到无穷，就是==反常积分==（5.4）：定积分取极限。考研在这条线上加三类难点：==和式与含参积分的极限==、==变限积分函数的性质和函数方程==、==技巧型计算==。`,
      root: "第五章 定积分",
      go: "5.1",
      branches: [
        { label: "概念", go: "5.1", kids: [
          { label: "5.1 定积分的概念与性质", go: "5.1", kids: [
            { label: "定义：和式的极限", go: "5.1:p1" },
            { label: "可积的条件", go: "5.1:p3" },
            { label: "几何意义", go: "5.1:p4" },
            { label: "和式极限化成积分", go: "5.1:p5" },
            { label: "保序与估值", go: "5.1:p8" },
            { label: "积分中值定理", go: "5.1:p10" }
          ] }
        ] },
        { label: "桥梁", go: "5.2", kids: [
          { label: "5.2 微积分基本公式", go: "5.2", kids: [
            { label: "积分上限函数", go: "5.2:p1" },
            { label: "变限求导", go: "5.2:p3" },
            { label: "被积函数含 x", go: "5.2:p4" },
            { label: "原函数存在定理", go: "5.2:p5" },
            { label: "牛顿-莱布尼茨公式", go: "5.2:p6" },
            { label: "变限积分的连续、可导、奇偶", go: "5.2:p7" }
          ] }
        ] },
        { label: "计算", go: "5.3", kids: [
          { label: "5.3 换元法", go: "5.3:p1", kids: [
            { label: "换元必换限", go: "5.3:p2" },
            { label: "开方加绝对值", go: "5.3:p3" },
            { label: "奇偶性", go: "5.3:p4" },
            { label: "∫₀^π x f(sin x)", go: "5.3:p5" },
            { label: "周期性", go: "5.3:p6" },
            { label: "区间再现", go: "5.3:p7" }
          ] },
          { label: "5.3 分部积分法", go: "5.3:p8", kids: [
            { label: "积出部分先代限", go: "5.3:p8" },
            { label: "华里士公式", go: "5.3:p9" }
          ] }
        ] },
        { label: "推广", go: "5.4", kids: [
          { label: "5.4 反常积分", go: "5.4", kids: [
            { label: "无穷限积分", go: "5.4:p1" },
            { label: "两端无穷要拆开", go: "5.4:p2" },
            { label: "p 积分", go: "5.4:p4" },
            { label: "瑕积分", go: "5.4:p5" },
            { label: "内部瑕点要拆开", go: "5.4:p6" },
            { label: "q 积分", go: "5.4:p7" }
          ] }
        ] },
        { label: "考研提升（本页）", go: "b1", kids: [
          { label: "① 定义与极限", go: "b1" },
          { label: "② 变限积分函数", go: "b2" },
          { label: "③ 计算技巧", go: "b3" },
          { label: "④ 反常积分综合", go: "b4" }
        ] }
      ]
    },

    sectionLinks: {
      "5.1": ["t1", "t2"],
      "5.2": ["t3", "t4", "t5", "t7"],
      "5.3": ["t6", "t7", "t8"],
      "5.4": ["t9", "t10"]
    },

    blocks: [
      { id: "b1", name: "① 定义与极限" },
      { id: "b2", name: "② 变限积分函数" },
      { id: "b3", name: "③ 计算技巧" },
      { id: "b4", name: "④ 反常积分综合" }
    ],

    framework: {
      title: "考研题型板块",
      main: R`四个板块：①把==和式、乘积的极限==化成定积分，把==含 $n$ 的积分==用放缩求极限；②==变限积分函数==看成一个普通函数来讨论连续、可导、单调、周期，构造它来解函数方程；③计算靠==选对第一步==：反三角函数整体代换、已知 $f'$ 时用分部把 $f$ 变成 $f'$；④反常积分==先拆开、再逐段判断==，计算时倒代换 $x=\frac1t$ 常把两个积分联系起来。`,
      nodes: [
        { id: "B1", go: "b1", col: 0, row: 0, kind: "map", label: "① 定义与极限", sub: "乘积取对数 · 含 n 积分放缩" },
        { id: "B2", go: "b2", col: 1, row: 0, kind: "map", label: "② 变限积分函数", sub: "间断类型 · 周期 · 含 x 换元" },
        { id: "B3", go: "b3", col: 1, row: 1, kind: "func", label: "③ 计算技巧", sub: "整体代换 · 构造 F · 分部消 f" },
        { id: "B4", go: "b4", col: 2, row: 1, kind: "func", label: "④ 反常积分综合", sub: "倒代换 · 含参判敛" }
      ],
      edges: [
        { from: "B1", to: "B2", label: "积分中值定理" },
        { from: "B2", to: "B3", label: "构造变限积分" },
        { from: "B3", to: "B4", label: "端点取极限" }
      ],
      keys: [
        { q: R`和式或乘积的极限什么时候化成定积分？`, a: R`和式能写成 $\frac1n\sum_{k=1}^nf\left(\frac kn\right)$ 的样子时，极限是 $\int_0^1f(x)\,\mathrm dx$；==乘积先取对数变成和式==（武忠祥 题型一 例1 p119）。` },
        { q: R`用积分中值定理求含 $n$ 的积分的极限，有什么"经典错误"？`, a: R`$\xi$ 依赖于被积函数和区间，随 $n$ 变化，要记成 $\xi_n$；$0<\xi_n<1$ ==推不出 $\xi_n^n\to0$==（如 $\xi_n=\frac n{n+1}$）。改用放缩或广义积分中值定理（武忠祥 题型一 例3 注 p120–121）。` },
        { q: R`被积函数有间断点时，$F(x)=\int_a^xf(t)\,\mathrm dt$ 在该点怎样？`, a: R`$f$ 可积 ⇒ $F$ 连续；$f$ 在 $x_0$ 连续 ⇒ $F$ 在 $x_0$ 可导；$x_0$ 是可去间断点 ⇒ $F$ 可导；是==跳跃间断点 ⇒ $F$ 连续不可导==，左右导数分别是 $f$ 的左右极限（武忠祥 p126–127）。` },
        { q: R`已知 $f'(x)$ 和 $f(a)$，求 $\int_a^bf(x)\,\mathrm dx$，怎么做？`, a: R`==分部积分，把 $f$ 变成 $f'$==：$\int_a^bf\,\mathrm dx=\int_a^bf\,\mathrm d(x-b)=[(x-b)f(x)]_a^b-\int_a^b(x-b)f'(x)\,\mathrm dx$，选 $x-b$ 让 $f(b)$ 那一项消掉，只剩已知的 $f(a)$（武忠祥 题型二 例11 方法二 p126）。` }
      ]
    },

    points: [
      {
        group: "〇 全章主干",
        items: [
          {
            id: "p1", kind: "结论", name: "可积、原函数存在、变限积分：三件事的关系", page: "武忠祥 p117、p126–127",
            body: R`$f$ 在 $[a,b]$ 上：==连续 ⇒ 可积，且有原函数 $\int_a^xf(t)\,\mathrm dt$==；有界且只有有限个间断点 ⇒ 可积；有跳跃间断点 ⇒ ==可积但没有原函数==。$f$ 可积时 $\int_a^xf(t)\,\mathrm dt$ 总是==连续==的，在 $f$ 连续的点可导。`,
            notes: [R`严选题 选择1 就考这几个关系：有界、连续、有原函数、可积，哪个推哪个（p37）`, R`例：$f=\operatorname{sgn}x$ 在 $[-1,1]$ 上可积，$\int_{-1}^1\operatorname{sgn}x\,\mathrm dx=0$；但它没有原函数，$\int_0^x\operatorname{sgn}t\,\mathrm dt=|x|$ 在 0 处不可导`],
            quiz: R`$f$ 在 $[a,b]$ 上可积，$\int_a^xf(t)\,\mathrm dt$ 一定可导吗？一定连续吗？`
          },
          {
            id: "p2", kind: "结论", name: "积分中值定理的 ξ 随被积函数变化", page: "武忠祥 题型一 例3 注 p120–121",
            body: R`$\int_a^bf(x)\,\mathrm dx=f(\xi)(b-a)$ 中的 $\xi$ ==依赖于积分区间和被积函数==。被积函数含 $n$ 时要写成 $\xi_n$；$\xi_n\in(0,1)$ 不能推出 $\xi_n^n\to0$。广义积分中值定理：$g$ 不变号时 $\int_a^bf g=f(\xi)\int_a^bg$。`,
            notes: [R`含 $n$ 的积分求极限，首选==放缩==：$0\leqslant\int_0^1x^n\sqrt{1+x^2}\,\mathrm dx<\sqrt2\int_0^1x^n\,\mathrm dx=\frac{\sqrt2}{n+1}\to0$（武忠祥 例3 方法一 p120）`, R`积分区间随 $x$ 移动时（如 $\int_x^{x+2}$）可以用中值定理，$\xi$ 夹在 $x$ 和 $x+2$ 之间，随 $x\to+\infty$ 一起趋于无穷（武忠祥 例2 p120）`],
            quiz: R`$\lim_{n\to\infty}\int_0^1x^n\sqrt{1+x^2}\,\mathrm dx=\lim\xi^n\sqrt{1+\xi^2}=0$ 这样写错在哪？`
          }
        ]
      },
      {
        group: "一、考研常用的计算思路",
        items: [
          {
            id: "p3", kind: "方法", name: "构造变限积分函数", page: "武忠祥 题型二 例7 p123–124；题型三 例7 p130",
            body: R`条件是函数方程（如 $f(x)=f(x-\pi)+\sin x$）或要证某个积分与 $x$ 无关时，==令 $F(x)=\int_{x-T}^xf(t)\,\mathrm dt$ 之类的变限积分==，求导用上条件，得到 $F$ 的表达式或 $F'=0$。`,
            notes: [R`周期函数 $f$（周期 $T$）：$\left(\int_x^{x+T}f\right)'=f(x+T)-f(x)=0$，所以积分是常数，等于 $\int_0^Tf$（武忠祥 例7 p130）`, R`常数的符号再单独判断：常用分部积分或几何意义`],
            quiz: R`$f(x+2)-f(x)=x$，令 $F(x)=\int_x^{x+2}f(t)\,\mathrm dt$，$F'(x)$ 等于什么？`
          },
          {
            id: "p4", kind: "方法", name: "已知 f′ 求 ∫f：分部积分，选好 v", page: "武忠祥 题型二 例11 p125–126；例6 p123",
            body: R`被积函数 $f$ 本身不好求（是变限积分或只知道 $f'$）时，分部积分把它变成 $f'$。==把 $\mathrm dx$ 写成 $\mathrm d(x-c)$==，$c$ 取让边界项消失的那个端点：$\int_a^bf(x)\,\mathrm dx=[(x-b)f(x)]_a^b-\int_a^b(x-b)f'(x)\,\mathrm dx$。`,
            notes: [R`$f(x)=\int_0^x\frac{\sin t}{\pi-t}\,\mathrm dt$：$\int_0^\pi f=\int_0^\pi f\,\mathrm d(x-\pi)$，边界项两端都是 0，剩 $\int_0^\pi\sin x\,\mathrm dx=2$（武忠祥 例6 方法二 p123）`, R`也可以写成二重积分交换次序（第9章重积分），期末用分部即可`],
            quiz: R`$f'(x)=\arcsin(x-1)^2$，$f(0)=0$，求 $\int_0^1f$ 时 $\mathrm dx$ 写成 $\mathrm d(x-?)$？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", block: "b1", tag: "研", name: "乘积的 n 次方根：取对数化成积分和",
        signal: R`$\lim_{n\to\infty}\left[\prod_{k=1}^n\left(1+\frac{k^2}{n^2}\right)\right]^{\frac1n}$ 这样，==乘积再开 $n$ 次方==`,
        example: { q: R`求 $\lim_{n\to\infty}\left[\left(1+\dfrac{1^2}{n^2}\right)\left(1+\dfrac{2^2}{n^2}\right)\cdots\left(1+\dfrac{n^2}{n^2}\right)\right]^{\frac1n}$。`, src: "武忠祥 题型一 例1（p119）" },
        idea: {
          key: R`==取对数把乘积变成和式==，凑成 $\frac1n\sum f\left(\frac kn\right)$，极限是 $\int_0^1f(x)\,\mathrm dx$，最后再取指数。`,
          how: [
            R`++令 $y_n$ 为原式++，取对数`,
            R`++凑成积分和++：$\ln y_n=\frac1n\sum_{k=1}^n\ln\left(1+\left(\frac kn\right)^2\right)$`,
            R`++算定积分++，常要分部`,
            R`++取指数++ 回到原式`
          ],
          refs: [
            { src: "武忠祥 题型一 例1 p119", text: R`$\lim_{n\to\infty}\ln y_n=\int_0^1\ln(1+x^2)\,\mathrm dx$` }
          ]
        },
        think: R`乘积开 $n$ 次方，取对数后正好前面有 $\frac1n$，每一项是 $\ln(1+x^2)$ 在 $x=\frac kn$ 处的值。`,
        first: R`令 $y_n$ 为原式，$\ln y_n=\dfrac1n\sum_{k=1}^n\ln\left(1+\dfrac{k^2}{n^2}\right)$`,
        steps: [
          R`++化积分++：$\lim_{n\to\infty}\ln y_n=\int_0^1\ln(1+x^2)\,\mathrm dx$（定积分定义，取右端点）`,
          R`++分部++：$=\left[x\ln(1+x^2)\right]_0^1-\int_0^1\dfrac{2x^2}{1+x^2}\,\mathrm dx=\ln2-2\int_0^1\left(1-\dfrac1{1+x^2}\right)\mathrm dx$`,
          R`++算出++：$=\ln2-2\left(1-\dfrac\pi4\right)=\ln2-2+\dfrac\pi2$`,
          R`**++取指数++** 原式 $=\mathrm e^{\ln2-2+\frac\pi2}=2\mathrm e^{\frac\pi2-2}$（武忠祥 p119）`
        ],
        pitfall: R`!!对每个因子分别求极限!!（每个 $1+\frac{k^2}{n^2}$ 的个数随 $n$ 增加，不能这样做）；!!取对数后忘了最后取指数!!`,
        practice: R`武忠祥 题型一 例1 注（p119，答案 $4\mathrm e^{\frac\pi2-2}$）；严选题 解答11、12（p45）`
      },
      {
        id: "t2", block: "b1", tag: "研", name: "含 n 的定积分求极限：放缩，别乱用中值定理",
        signal: R`$\lim_{n\to\infty}\int_0^1x^ng(x)\,\mathrm dx$、$\lim n\int_0^1x^ng(x)\,\mathrm dx$ 这类，==被积函数随 $n$ 变==`,
        example: { q: R`求极限 $\lim_{n\to\infty}\int_0^1x^n\sqrt{1+x^2}\,\mathrm dx$。`, src: "武忠祥 题型一 例3（p120）" },
        idea: {
          key: R`==把有界因子放缩成常数==，剩下的 $\int_0^1x^n\,\mathrm dx=\frac1{n+1}$ 能算出来，再用夹逼；或用广义积分中值定理把有界因子提出去。`,
          how: [
            R`++找有界因子++：$1\leqslant\sqrt{1+x^2}\leqslant\sqrt2$`,
            R`++放缩++：$0\leqslant\int_0^1x^n\sqrt{1+x^2}\,\mathrm dx\leqslant\sqrt2\int_0^1x^n\,\mathrm dx$`,
            R`++夹逼++`
          ],
          refs: [
            { src: "武忠祥 题型一 例3 注 p120–121", text: R`这是一种"经典错误".原因是积分中值定理中的点 $\xi$ 依赖于积分区间和被积函数` }
          ]
        },
        think: R`$x^n$ 在 $[0,1)$ 上趋于 0，但积分要整体估计；$\sqrt{1+x^2}$ 夹在 1 和 $\sqrt2$ 之间。`,
        first: R`放缩：$0\leqslant\int_0^1x^n\sqrt{1+x^2}\,\mathrm dx<\sqrt2\int_0^1x^n\,\mathrm dx=\dfrac{\sqrt2}{n+1}$`,
        steps: [
          R`++夹逼++：$\lim_{n\to\infty}\dfrac{\sqrt2}{n+1}=0$`,
          R`++另法++：广义积分中值定理 $\int_0^1x^n\sqrt{1+x^2}\,\mathrm dx=\sqrt{1+\xi_n^2}\cdot\dfrac1{n+1}$，有界量乘无穷小`,
          R`**++下结论++** 极限为 0（武忠祥 p120）`
        ],
        pitfall: R`!!写成 $\xi^n\sqrt{1+\xi^2}$，因为 $0<\xi<1$ 就说 $\xi^n\to0$!!：$\xi$ 随 $n$ 变，应为 $\xi_n$，而 $\xi_n=\frac n{n+1}$ 时 $\xi_n^n\to\frac1{\mathrm e}$`,
        practice: R`武忠祥 例3 注"类似"$\lim n\int_0^1x^n\sqrt{1+x^2}\,\mathrm dx=\sqrt2$（p121）；武忠祥 例2（p120）`
      },
      {
        id: "t3", block: "b2", tag: "研", name: "被积函数有跳跃间断点：F 连续但不可导",
        signal: R`$f$ 分段给出，在分段点==左右极限不相等==，问 $F(x)=\int_0^xf(t)\,\mathrm dt$ 在该点的连续性、可导性`,
        example: { q: R`设 $f(x)=\begin{cases}\sin x,&0\leqslant x<\pi,\\2,&\pi\leqslant x\leqslant2\pi,\end{cases}$ $F(x)=\int_0^xf(t)\,\mathrm dt$，则 (A) $x=\pi$ 是 $F$ 的跳跃间断点 (B) $x=\pi$ 是 $F$ 的可去间断点 (C) $F$ 在 $x=\pi$ 处连续但不可导 (D) $F$ 在 $x=\pi$ 处可导。`, src: "武忠祥 题型三 例5（p128）" },
        idea: {
          key: R`直接用结论：==$f$ 可积 ⇒ $F$ 连续；跳跃间断点处 $F$ 不可导==，$F'_-(x_0)=f(x_0^-)$，$F'_+(x_0)=f(x_0^+)$。也可以分段求出 $F$ 再验证。`,
          how: [
            R`++判断间断点类型++：算 $f$ 在该点的左右极限`,
            R`++套结论++，或分段写出 $F$`,
            R`++验证左右导数++`
          ],
          refs: [
            { src: "武忠祥 p127", text: R`(3) 跳跃 $\longrightarrow$ 连续但不可导，且 $F'_-(x_0)=f(x_0^-)$，$F'_+(x_0)=f(x_0^+)$` }
          ]
        },
        think: R`$f(\pi^-)=\sin\pi=0$，$f(\pi^+)=2$，跳跃间断点，所以 $F$ 连续不可导。`,
        first: R`分段写出 $F$：$0\leqslant x<\pi$ 时 $F=1-\cos x$；$\pi\leqslant x\leqslant2\pi$ 时 $F=\int_0^\pi\sin t\,\mathrm dt+\int_\pi^x2\,\mathrm dt=2+2(x-\pi)$`,
        steps: [
          R`++连续++：$F(\pi^-)=1-\cos\pi=2=F(\pi)$`,
          R`++左导数++：$F'_-(\pi)=\lim_{x\to\pi^-}\dfrac{1-\cos x-2}{x-\pi}=\lim_{x\to\pi^-}\sin x=0$`,
          R`++右导数++：$F'_+(\pi)=2$，左右不等`,
          R`**++下结论++** 选 (C)（武忠祥 p128）`
        ],
        pitfall: R`!!以为 $f$ 间断，$F$ 也间断!!：积分会"抹平"间断，$F$ 总是连续的；可导性才看 $f$ 在该点是否连续`,
        practice: R`严选题 选择2、3（p37–38）；武忠祥 题型三 例1、例2（p127）`
      },
      {
        id: "t4", block: "b2", tag: "研", name: "周期函数在一个周期上的积分：是常数，再定符号",
        signal: R`$F(x)=\int_x^{x+T}g(t)\,\mathrm dt$，$g$ 以 $T$ 为周期，问 $F$ 是不是常数、正负`,
        example: { q: R`设 $F(x)=\int_x^{x+2\pi}\mathrm e^{\sin t}\sin t\,\mathrm dt$，则 $F(x)$ (A) 为正常数 (B) 为负常数 (C) 为 0 (D) 不是常数。`, src: "武忠祥 题型三 例7（p130）" },
        idea: {
          key: R`==求导为 0 或用周期性==得 $F(x)=\int_0^{2\pi}g$；再用==分部积分或几何意义==判断这个常数的符号。`,
          how: [
            R`++证是常数++：$F'(x)=g(x+T)-g(x)=0$`,
            R`++化到 $[0,T]$++`,
            R`++定号++：分部后被积函数不变号，或对称拆区间比较`
          ],
          refs: [
            { src: "武忠祥 题型三 例7 p130", text: R`由 $F'(x)=\mathrm e^{\sin(x+2\pi)}\sin(x+2\pi)-\mathrm e^{\sin x}\sin x=0$，知 $F(x)=C$` }
          ]
        },
        think: R`$\mathrm e^{\sin t}\sin t$ 周期 $2\pi$，所以是常数；$\sin t\,\mathrm dt=-\mathrm d\cos t$，分部后出现 $\cos^2t\,\mathrm e^{\sin t}\geqslant0$。`,
        first: R`$F'(x)=\mathrm e^{\sin(x+2\pi)}\sin(x+2\pi)-\mathrm e^{\sin x}\sin x=0$，所以 $F(x)=F(0)=\int_0^{2\pi}\mathrm e^{\sin t}\sin t\,\mathrm dt$`,
        steps: [
          R`++分部++：$F(0)=-\int_0^{2\pi}\mathrm e^{\sin t}\,\mathrm d(\cos t)=-\left[\mathrm e^{\sin t}\cos t\right]_0^{2\pi}+\int_0^{2\pi}\cos^2t\,\mathrm e^{\sin t}\,\mathrm dt$`,
          R`++边界项++：$\mathrm e^0\cdot1-\mathrm e^0\cdot1=0$`,
          R`++定号++：$\cos^2t\,\mathrm e^{\sin t}\geqslant0$ 且不恒为 0，所以积分 $>0$`,
          R`**++下结论++** $F(x)$ 为正常数，选 (A)（武忠祥 p130）`
        ],
        pitfall: R`!!看到 $\sin t$ 在一个周期上积分为 0，就以为乘上 $\mathrm e^{\sin t}$ 后也为 0!!：$\sin t>0$ 时权重 $\mathrm e^{\sin t}>1$，正的部分更大`,
        practice: R`武忠祥 题型三 例7 注"类似"$I_k=\int_0^{k\pi}\mathrm e^{x^2}\sin x\,\mathrm dx$ 比较大小（p130）`
      },
      {
        id: "t5", block: "b2", tag: "研", name: "被积函数含 x 的变限积分求极限：先换元",
        signal: R`极限的分子是 $\int_0^xg(x-t)h(t)\,\mathrm dt$、$\int_0^x\sqrt{x-t}\,\mathrm e^t\,\mathrm dt$ 这类，==$x$ 同时在积分限和被积函数里==`,
        example: { q: R`求极限 $\lim_{x\to0^+}\dfrac{\int_0^x\sqrt{x-t}\,\mathrm e^t\,\mathrm dt}{\sqrt{x^3}}$。`, src: "武忠祥 题型三 例6 类似2（p129）" },
        idea: {
          key: R`==令 $u=x-t$ 把 $x$ 从被积函数里移到积分限或积分号外==，再用洛必达；或者用积分中值定理、等价无穷小。`,
          how: [
            R`++换元++：$u=x-t$，$t:0\to x$ 对应 $u:x\to0$`,
            R`++拆出 $x$++：能提到积分号外的提出去`,
            R`++洛必达++ 或中值定理`
          ],
          refs: [
            { src: "武忠祥 题型三 例6 注 p129", text: R`求这类极限常用三种方法：洛必达法则、等价无穷小代换、积分中值定理` }
          ]
        },
        think: R`$\sqrt{x-t}$ 含 $x$，不能直接求导；令 $u=x-t$ 得 $\int_0^x\sqrt u\,\mathrm e^{x-u}\,\mathrm du=\mathrm e^x\int_0^x\sqrt u\,\mathrm e^{-u}\,\mathrm du$。`,
        first: R`令 $u=x-t$：分子 $=\int_0^x\sqrt u\,\mathrm e^{x-u}\,\mathrm du=\mathrm e^x\int_0^x\sqrt u\,\mathrm e^{-u}\,\mathrm du$`,
        steps: [
          R`++拆出 $\mathrm e^x\to1$++：原式 $=\lim_{x\to0^+}\dfrac{\int_0^x\sqrt u\,\mathrm e^{-u}\,\mathrm du}{x^{\frac32}}$`,
          R`++洛必达++：$=\lim_{x\to0^+}\dfrac{\sqrt x\,\mathrm e^{-x}}{\frac32x^{\frac12}}$`,
          R`**++下结论++** 原式 $=\dfrac23$（武忠祥 p129）`
        ],
        pitfall: R`!!直接对分子求导写成 $\sqrt{x-x}\,\mathrm e^x=0$!!：被积函数含 $x$，变限求导公式不能直接用`,
        practice: R`武忠祥 题型三 例6 及"类似"1、3（p128–129）；严选题 解答6（p43）`
      },
      {
        id: "t6", block: "b3", tag: "研", name: "被积函数是反三角函数套根式：整体代换再分部",
        signal: R`被积函数是 $\arcsin\sqrt{\cdots}$、$\arctan\sqrt{\cdots}$ 这样，==反三角函数里面是根式==`,
        example: { q: R`计算 $I=\int_0^3\arcsin\sqrt{\dfrac x{1+x}}\,\mathrm dx$。`, src: "武忠祥 题型二 例5（p123）" },
        idea: {
          key: R`==令整个反三角函数为 $t$==，反解出 $x=\varphi(t)$，原积分变成 $\int t\,\mathrm d\varphi(t)$，再分部。`,
          how: [
            R`++令 $t$ 为整个反三角函数++，反解 $x$`,
            R`++换限++`,
            R`++分部++：$\int t\,\mathrm d\varphi(t)=[t\varphi(t)]-\int\varphi(t)\,\mathrm dt$`
          ],
          refs: [
            { src: "武忠祥 题型二 例5 p123", text: R`令 $\arcsin\sqrt{\frac x{1+x}}=t$，则 $x=\tan^2t$` }
          ]
        },
        think: R`$\sin^2t=\frac x{1+x}$ ⇒ $x=\frac{\sin^2t}{\cos^2t}=\tan^2t$；$x=3$ 时 $\tan^2t=3$，$t=\frac\pi3$。`,
        first: R`令 $t=\arcsin\sqrt{\dfrac x{1+x}}$，则 $x=\tan^2t$，$x:0\to3$ 对应 $t:0\to\dfrac\pi3$，$I=\int_0^{\frac\pi3}t\,\mathrm d(\tan^2t)$`,
        steps: [
          R`++分部++：$I=\left[t\tan^2t\right]_0^{\frac\pi3}-\int_0^{\frac\pi3}\tan^2t\,\mathrm dt=\dfrac\pi3\cdot3-\int_0^{\frac\pi3}(\sec^2t-1)\,\mathrm dt$`,
          R`++算出++：$=\pi-\left[\tan t-t\right]_0^{\frac\pi3}=\pi-\sqrt3+\dfrac\pi3$`,
          R`**++下结论++** $I=\dfrac{4\pi}3-\sqrt3$（武忠祥 p123）`
        ],
        pitfall: R`直接对 $x$ 分部，要求 $\arcsin\sqrt{\frac x{1+x}}$ 的导数，!!链式法则三层，很容易算错!!；整体代换更稳`,
        practice: R`武忠祥 题型二 例5（p123）`
      },
      {
        id: "t7", block: "b3", tag: "研", name: "函数方程给出 f：构造变限积分求积分值",
        signal: R`条件是 ==$f(x)=f(x-T)+g(x)$== 或 $f(x+T)-f(x)=g(x)$，再给一段上的积分值，求另一段上的积分`,
        example: { q: R`设连续函数 $f(x)$ 在 $(-\infty,+\infty)$ 内满足 $f(x)=f(x-\pi)+\sin x$，且 $\int_0^\pi f(x)\,\mathrm dx=\dfrac{\pi^2}2$，则 $\int_\pi^{3\pi}f(x)\,\mathrm dx=$ ______。`, src: "武忠祥 题型二 例7（p123–124）" },
        idea: {
          key: R`==令 $F(x)=\int_{x-T}^xf(t)\,\mathrm dt$==，求导得 $F'(x)=f(x)-f(x-T)=g(x)$，积分得 $F$；所求积分拆成几个长为 $T$ 的区间，每段就是某个 $F$ 值。`,
          how: [
            R`++构造++ $F(x)=\int_{x-\pi}^xf(t)\,\mathrm dt$`,
            R`++求导++，用条件得 $F'(x)=\sin x$，积分并用已知值定常数`,
            R`++拆区间++：$\int_\pi^{3\pi}=\int_\pi^{2\pi}+\int_{2\pi}^{3\pi}=F(2\pi)+F(3\pi)$`
          ],
          refs: [
            { src: "武忠祥 题型二 例7 p124", text: R`令 $F(x)=\int_{x-\pi}^xf(t)\,\mathrm dt$，则 $F'(x)=f(x)-f(x-\pi)=\sin x$` }
          ]
        },
        think: R`所求区间 $[\pi,3\pi]$ 是两个长为 $\pi$ 的区间，每段都是"$x-\pi$ 到 $x$"的形式，正好是 $F(2\pi)$、$F(3\pi)$。`,
        first: R`令 $F(x)=\int_{x-\pi}^xf(t)\,\mathrm dt$，$F'(x)=f(x)-f(x-\pi)=\sin x$，所以 $F(x)=-\cos x+C$`,
        steps: [
          R`++定常数++：$F(\pi)=\int_0^\pi f=\dfrac{\pi^2}2$，即 $1+C=\dfrac{\pi^2}2$，$C=\dfrac{\pi^2}2-1$`,
          R`++拆区间++：$\int_\pi^{3\pi}f=F(2\pi)+F(3\pi)=\left(-1+C\right)+\left(1+C\right)=2C$`,
          R`**++下结论++** $\int_\pi^{3\pi}f(x)\,\mathrm dx=\pi^2-2$（武忠祥 p124）`
        ],
        pitfall: R`想先把 $f$ 解出来：条件只给了差，!!$f$ 本身不唯一!!，求不出来；只能求积分`,
        practice: R`武忠祥 例7 注"类似"：$f(x+2)-f(x)=x$，$\int_0^2f=0$，求 $\int_1^3f$（p124，答案 $\frac12$）`
      },
      {
        id: "t8", block: "b3", tag: "研", name: "已知 f′ 和 f(a)，求 ∫f：分部积分消掉 f",
        signal: R`给出 ==$f'(x)$ 的表达式==（往往积不出 $f$）和一个函数值，求 $\int_a^bf(x)\,\mathrm dx$`,
        example: { q: R`设 $f'(x)=\arcsin(x-1)^2$，$f(0)=0$，求 $\int_0^1f(x)\,\mathrm dx$。`, src: "武忠祥 题型二 例11（p125–126）" },
        idea: {
          key: R`==分部，把 $\mathrm dx$ 写成 $\mathrm d(x-1)$==，边界项在 $x=1$ 处为 0、在 $x=0$ 处含已知的 $f(0)$；剩下的积分只含 $f'$。`,
          how: [
            R`++选 $v=x-b$++，使未知的 $f(b)$ 乘 0`,
            R`++分部++，边界项只剩已知值`,
            R`++算 $\int(x-b)f'(x)\,\mathrm dx$++，常可凑微分`
          ],
          refs: [
            { src: "武忠祥 题型二 例11 方法二 p126", text: R`$\int_0^1f(x)\,\mathrm dx=\int_0^1f(x)\,\mathrm d(x-1)=(x-1)f(x)\Big|_0^1-\int_0^1(x-1)\arcsin(x-1)^2\,\mathrm dx$` }
          ]
        },
        think: R`$\arcsin(x-1)^2$ 积不出初等函数，求不出 $f$；但 $(x-1)\arcsin(x-1)^2$ 可以凑 $\mathrm d(x-1)^2$。`,
        first: R`$\int_0^1f(x)\,\mathrm dx=\left[(x-1)f(x)\right]_0^1-\int_0^1(x-1)\arcsin(x-1)^2\,\mathrm dx$，边界项 $=0-(-1)f(0)=0$`,
        steps: [
          R`++凑微分++：令 $u=(x-1)^2$，$\mathrm du=2(x-1)\,\mathrm dx$，$x:0\to1$ 对应 $u:1\to0$`,
          R`++换元++：$-\int_0^1(x-1)\arcsin(x-1)^2\,\mathrm dx=-\dfrac12\int_1^0\arcsin u\,\mathrm du=\dfrac12\int_0^1\arcsin u\,\mathrm du$`,
          R`++分部++：$\int_0^1\arcsin u\,\mathrm du=\left[u\arcsin u\right]_0^1-\int_0^1\dfrac{u}{\sqrt{1-u^2}}\,\mathrm du=\dfrac\pi2-1$`,
          R`**++下结论++** $\int_0^1f(x)\,\mathrm dx=\dfrac\pi4-\dfrac12$`
        ],
        pitfall: R`!!选 $v=x$!!：边界项出现未知的 $f(1)$，还得另外求；!!$u$ 换元时上下限方向弄反!!`,
        practice: R`武忠祥 例11 注"类似"$y'=\arctan(x-1)^2$，$y(0)=0$，求 $\int_0^1y$（p126，答案 $\frac\pi8-\frac14\ln2$）；武忠祥 题型二 例6（p123）`
      },
      {
        id: "t9", block: "b4", tag: "研", name: "倒代换 x = 1/t：把两个反常积分联系起来",
        signal: R`$\int_0^{+\infty}$ 上的有理函数，分子分母次数"对称"，如 $\frac{x^2}{1+x^4}$ 与 $\frac1{1+x^4}$`,
        example: { q: R`求证：$\int_0^{+\infty}\dfrac{x^2}{1+x^4}\,\mathrm dx=\int_0^{+\infty}\dfrac1{1+x^4}\,\mathrm dx$，并求其值。`, src: "武忠祥 反常积分 题型二 例4（p141）" },
        idea: {
          key: R`==令 $x=\frac1t$，$[0,+\infty)$ 映到自身==，两个积分互换；于是原式 $=\frac12\int_0^{+\infty}\frac{1+x^2}{1+x^4}\,\mathrm dx$，分子分母同除 $x^2$ 凑 $\mathrm d\left(x-\frac1x\right)$。`,
          how: [
            R`++倒代换++：$x=\frac1t$ 单调，$0\leftrightarrow+\infty$`,
            R`++两式相加除以 2++`,
            R`++同除 $x^2$++：$\frac{1+\frac1{x^2}}{x^2+\frac1{x^2}}=\frac{\mathrm d\left(x-\frac1x\right)}{\left(x-\frac1x\right)^2+2}$`
          ],
          refs: [
            { src: "武忠祥 题型二 例4 p141", text: R`令 $x=\frac1t$，得 $\int_0^{+\infty}\frac{x^2}{1+x^4}\,\mathrm dx=\int_0^{+\infty}\frac1{1+t^4}\,\mathrm dt$` }
          ]
        },
        think: R`$x\to\frac1t$ 时 $\frac{x^2}{1+x^4}\,\mathrm dx\to\frac{t^{-2}}{1+t^{-4}}\cdot\left(-\frac{\mathrm dt}{t^2}\right)=-\frac{\mathrm dt}{t^4+1}$，上下限对调消掉负号。`,
        first: R`令 $x=\dfrac1t$：$\int_0^{+\infty}\dfrac{x^2}{1+x^4}\,\mathrm dx=\int_{+\infty}^0\dfrac{t^{-2}}{1+t^{-4}}\left(-\dfrac1{t^2}\right)\mathrm dt=\int_0^{+\infty}\dfrac{\mathrm dt}{1+t^4}$`,
        steps: [
          R`++相加++：原式 $=\dfrac12\int_0^{+\infty}\dfrac{1+x^2}{1+x^4}\,\mathrm dx=\dfrac12\int_0^{+\infty}\dfrac{\mathrm d\left(x-\frac1x\right)}{\left(x-\frac1x\right)^2+2}$`,
          R`++求原函数++：$\dfrac1{2\sqrt2}\arctan\dfrac{x-\frac1x}{\sqrt2}$`,
          R`++两端取极限++：$x\to+\infty$ 时 $\to\dfrac\pi2$，$x\to0^+$ 时 $x-\frac1x\to-\infty$，$\to-\dfrac\pi2$`,
          R`**++下结论++** 原式 $=\dfrac1{2\sqrt2}\left[\dfrac\pi2-\left(-\dfrac\pi2\right)\right]=\dfrac\pi{2\sqrt2}$（武忠祥 p141）`
        ],
        pitfall: R`!!$x\to0^+$ 那端直接代 $x=0$!!：$x-\frac1x$ 在 0 处无定义，要取极限 $-\infty$`,
        practice: R`武忠祥 反常积分 题型二 例2、例3（p141）；吉米 §4【546】–【549】`
      },
      {
        id: "t10", block: "b4", tag: "研", name: "含参数的反常积分：两端分别比较，取交集",
        signal: R`$\int_0^{+\infty}\frac{\mathrm dx}{x^a(1+x)^b}$ 这类，==0 端和 $+\infty$ 端都可能"反常"==，问参数范围`,
        example: { q: R`若反常积分 $\int_0^{+\infty}\dfrac{\mathrm dx}{x^a(1+x)^b}$ 收敛，则 (A) $a<1,b>1$ (B) $a>1,b>1$ (C) $a<1,a+b>1$ (D) $a>1,a+b>1$。`, src: "武忠祥 反常积分 题型一 例2（p139）" },
        idea: {
          key: R`==在 1 处拆开==：0 端看 $x\to0^+$ 时和 $\frac1{x^q}$ 同阶（$q<1$ 收敛），$+\infty$ 端看和 $\frac1{x^p}$ 同阶（$p>1$ 收敛），==两端条件取交集==。`,
          how: [
            R`++拆开++：$\int_0^1+\int_1^{+\infty}$`,
            R`++0 端++：$\frac1{x^a(1+x)^b}\sim\frac1{x^a}$，要 $a<1$`,
            R`++$+\infty$ 端++：$\frac1{x^a(1+x)^b}\sim\frac1{x^{a+b}}$，要 $a+b>1$`,
            R`++取交集++`
          ],
          refs: [
            { src: "武忠祥 反常积分 题型一 例2 p139", text: R`若反常积分 $\int_0^{+\infty}\frac1{x^a(1+x)^b}\,\mathrm dx$ 收敛，则 $a<1$，且 $a+b>1$，故选(C)` }
          ]
        },
        think: R`$x\to0^+$ 时 $(1+x)^b\to1$，只剩 $x^a$；$x\to+\infty$ 时 $(1+x)^b\sim x^b$，合起来是 $x^{a+b}$。`,
        first: R`$\int_0^{+\infty}=\int_0^1\dfrac{\mathrm dx}{x^a(1+x)^b}+\int_1^{+\infty}\dfrac{\mathrm dx}{x^a(1+x)^b}$`,
        steps: [
          R`++0 端++：$\lim_{x\to0^+}\dfrac{x^{-a}(1+x)^{-b}}{x^{-a}}=1$，与 $\int_0^1\dfrac{\mathrm dx}{x^a}$ 同敛散，收敛当且仅当 $a<1$`,
          R`++$+\infty$ 端++：$\lim_{x\to+\infty}\dfrac{x^{-a}(1+x)^{-b}}{x^{-(a+b)}}=1$，与 $\int_1^{+\infty}\dfrac{\mathrm dx}{x^{a+b}}$ 同敛散，收敛当且仅当 $a+b>1$`,
          R`**++下结论++** $a<1$ 且 $a+b>1$，选 (C)（武忠祥 p139）`
        ],
        pitfall: R`!!只看一端!!：选 (A) 是只把 $+\infty$ 端的 $(1+x)^b$ 单独看成 $p=b$；!!0 端和无穷端的条件方向相反!!，别都写成"$>1$"`,
        practice: R`武忠祥 例2 注"类似"（p139，答案 $0<p<2$）；严选题 选择6、7（p39）；武忠祥 题型一 例3、例4（p140）`
      }
    ],

    pitfalls: [
      { id: "e1", wrong: R`$\lim_{n\to\infty}\int_0^1x^n\sqrt{1+x^2}\,\mathrm dx=\lim_{n\to\infty}\xi^n\sqrt{1+\xi^2}=0$，因为 $0<\xi<1$`, why: R`$\xi$ 随 $n$ 变化，应记为 $\xi_n$；$0<\xi_n<1$ 推不出 $\xi_n^n\to0$（$\xi_n=\frac n{n+1}$ 时极限是 $\frac1{\mathrm e}$）`, right: R`放缩：$0\leqslant\int_0^1x^n\sqrt{1+x^2}\,\mathrm dx<\frac{\sqrt2}{n+1}$，夹逼得 0（武忠祥 例3 注 p120–121）`, test: R`$\lim_{n\to\infty}n\int_0^1x^n\sqrt{1+x^2}\,\mathrm dx$ 能用同样的放缩求出来吗？`, ans: R`不能，上下界分别是 $\frac n{n+1}$ 和 $\frac{\sqrt2n}{n+1}$，不相等；答案是 $\sqrt2$，要先分部（武忠祥 p121）`, link: "题型 2" },
      { id: "e2", wrong: R`$f$ 在 $x_0$ 有跳跃间断点，所以 $F(x)=\int_0^xf(t)\,\mathrm dt$ 在 $x_0$ 也间断`, why: R`$f$ 可积时变限积分总是连续的：$|F(x)-F(x_0)|\leqslant M|x-x_0|$`, right: R`跳跃间断点处 $F$ ==连续不可导==；可去间断点处 $F$ 可导（武忠祥 p127）`, test: R`$f(x)=\frac{\sin x}x$（$x\neq0$），$f(0)=0$，$F(x)=\int_0^xf$ 在 0 处可导吗？`, ans: R`可导，$F'(0)=\lim_{x\to0}f(x)=1$（可去间断点）`, link: "题型 3" },
      { id: "e3", wrong: R`$\lim_{x\to0^+}\dfrac{\int_0^x\sqrt{x-t}\,\mathrm e^t\,\mathrm dt}{x^{\frac32}}$ 洛必达：分子求导得 $\sqrt{x-x}\,\mathrm e^x=0$，所以极限为 0`, why: R`被积函数含 $x$，变限求导公式 $\left(\int_0^xg(t)\,\mathrm dt\right)'=g(x)$ 只对不含 $x$ 的被积函数成立`, right: R`先令 $u=x-t$ 把 $x$ 移出去，结果 $\frac23$（武忠祥 p129）`, test: R`$\left(\int_0^x(x-t)f(t)\,\mathrm dt\right)'=$？`, ans: R`$\int_0^xf(t)\,\mathrm dt$（先拆成 $x\int_0^xf-\int_0^xtf$ 再求导）`, link: "题型 5" },
      { id: "e4", wrong: R`$\int_0^{2\pi}\mathrm e^{\sin t}\sin t\,\mathrm dt=0$，因为 $\sin t$ 在一个周期上积分为 0`, why: R`乘上的因子 $\mathrm e^{\sin t}$ 在 $\sin t>0$ 时大于 1、$\sin t<0$ 时小于 1，正的部分被放大`, right: R`分部得 $\int_0^{2\pi}\cos^2t\,\mathrm e^{\sin t}\,\mathrm dt>0$（武忠祥 题型三 例7 p130）`, test: R`$\int_0^{2\pi}\mathrm e^{\cos t}\sin t\,\mathrm dt=$？`, ans: R`$0$（$=-\left[\mathrm e^{\cos t}\right]_0^{2\pi}=0$；这里被积函数关于 $t=\pi$ 奇对称）`, link: "题型 4" },
      { id: "e5", wrong: R`$\int_0^{+\infty}\dfrac{\mathrm dx}{x^a(1+x)^b}$ 收敛 ⇔ $a+b>1$（按 p 积分整体看）`, why: R`0 端也是"反常"的（$a>0$ 时 $x=0$ 是瑕点），要单独判断；两端条件方向相反`, right: R`拆开：0 端要 $a<1$，$+\infty$ 端要 $a+b>1$，取交集（武忠祥 例2 p139）`, test: R`$\int_0^{+\infty}\dfrac{\mathrm dx}{\sqrt x(1+x)}$ 收敛吗？`, ans: R`收敛：$a=\frac12<1$，$a+b=\frac32>1$；值为 $\pi$（令 $\sqrt x=t$）`, link: "题型 10" }
    ],

    mixed: [
      { id: "m1", block: "b1", level: "解答", q: R`求 $\lim_{n\to\infty}\left(\dfrac n{\sqrt{n^2+n}}+\dfrac n{\sqrt{n^2+2n}}+\cdots+\dfrac n{\sqrt{n^2+n\cdot n}}\right)\sin\dfrac\pi n$。`, src: "严选题 第5章 解答11（p45，答案 p46）", hint: R`$\sin\frac\pi n\sim\frac\pi n$；每一项 $\frac n{\sqrt{n^2+kn}}=\frac1{\sqrt{1+\frac kn}}$。`, ans: R`$=\pi\lim\frac1n\sum_{k=1}^n\frac1{\sqrt{1+\frac kn}}=\pi\int_0^1\frac{\mathrm dx}{\sqrt{1+x}}=2\pi(\sqrt2-1)$`, go: "t1" },
      { id: "m2", block: "b1", level: "选择", q: R`设 $\alpha=\int_{-\pi}^\pi\ln\left(x+\sqrt{1+x^2}\right)\mathrm dx$，$\beta=\int_{-\pi}^\pi(\sin^3x+\cos^4x)\,\mathrm dx$，$\gamma=\int_{-\pi}^\pi\left(x^2\sin x+\sqrt{\pi^2-x^2}\right)\mathrm dx$，比较 $\alpha$、$\beta$、$\gamma$ 的大小。`, src: "严选题 第5章 选择4（p38，答案 p46）", hint: R`奇函数部分为 0；$\cos^4x$ 用华里士，$\sqrt{\pi^2-x^2}$ 用几何意义（半圆面积）。`, ans: R`$\alpha=0$，$\beta=4\cdot\frac34\cdot\frac12\cdot\frac\pi2=\frac{3\pi}4$，$\gamma=\frac{\pi^3}2$，所以 $\alpha<\beta<\gamma$`, go: "5.3:t5" },
      { id: "m3", block: "b2", level: "选择", q: R`设 $f(x)=\begin{cases}x\mathrm e^x,&x\geqslant0,\\1+x,&x<0,\end{cases}$ $F(x)=\int_0^xf(t)\,\mathrm dt$，则 $F(x)$ 在 $x=0$ 处连续吗？可导吗？`, src: "严选题 第5章 选择3（p38，答案 p46）", hint: R`看 $f$ 在 0 处的左右极限。`, ans: R`$f(0^-)=1$，$f(0^+)=0$，跳跃间断点，所以 $F$ 在 0 处连续但不可导（$F'_-(0)=1$，$F'_+(0)=0$）`, go: "t3" },
      { id: "m4", block: "b2", level: "填空", q: R`设 $y=y(x)$ 由 $\int_0^{x+y}\mathrm e^{-t^2}\,\mathrm dt=\int_0^xx\sin t^2\,\mathrm dt$ 确定，则 $y'(0)=$ ______。`, src: "严选题 第5章 填空8（p42，答案 p46）", hint: R`先由 $x=0$ 求 $y(0)$；右边被积函数含 $x$，先把 $x$ 提出来再求导。`, ans: R`$x=0$ 时 $\int_0^y\mathrm e^{-t^2}\mathrm dt=0$，$y(0)=0$；两边求导 $\mathrm e^{-(x+y)^2}(1+y')=\int_0^x\sin t^2\,\mathrm dt+x\sin x^2$，代 $x=0$ 得 $1+y'(0)=0$，$y'(0)=-1$`, go: "5.2:t5" },
      { id: "m5", block: "b2", level: "填空", q: R`设 $f(x)$ 连续，$f(0)\neq0$，则 $\lim_{x\to0}\dfrac{x\int_0^xf(x-t)\,\mathrm dt}{\int_0^xtf(x-t)\,\mathrm dt}=$ ______。`, src: "武忠祥 题型三 例6 类似3（p129）", hint: R`令 $u=x-t$；分母变成 $x\int_0^xf(u)\,\mathrm du-\int_0^xuf(u)\,\mathrm du$。`, ans: R`$2$（分子 $\sim f(0)x^2$，分母 $\sim f(0)x^2-\frac12f(0)x^2=\frac12f(0)x^2$）`, go: "t5" },
      { id: "m6", block: "b3", level: "填空", q: R`设连续函数 $f(x)$ 满足 $f(x+2)-f(x)=x$，$\int_0^2f(x)\,\mathrm dx=0$，则 $\int_1^3f(x)\,\mathrm dx=$ ______。`, src: "武忠祥 题型二 例7 注（p124）", hint: R`令 $F(x)=\int_x^{x+2}f(t)\,\mathrm dt$，$F'(x)=f(x+2)-f(x)=x$。`, ans: R`$F(x)=\frac{x^2}2+C$，$F(0)=0$ 得 $C=0$，所求 $=F(1)=\frac12$`, go: "t7" },
      { id: "m7", block: "b3", level: "填空", q: R`设 $f(x)$ 连续，$f(2x+1)=x^2+2\int_0^1f(2t)\,\mathrm dt$，则 $f(x)=$ ______。`, src: "严选题 第5章 填空9（p42，答案 p46）", hint: R`$\int_0^1f(2t)\,\mathrm dt$ 是常数，设为 $A$；令 $u=2x+1$ 求出 $f(u)$，再代回去定 $A$。`, ans: R`$f(u)=\frac{(u-1)^2}4+2A$；$A=\int_0^1\left[\frac{(2t-1)^2}4+2A\right]\mathrm dt=\frac1{12}+2A$，$A=-\frac1{12}$，所以 $f(x)=\frac{(x-1)^2}4-\frac16$`, go: "5.1:t5" },
      { id: "m8", block: "b3", level: "解答", q: R`设 $f(x)$ 可导，且 $\int_0^1f(tx)\,\mathrm dt=f(x)+x\sin x$，求 $f(x)$。`, src: "严选题 第5章 解答9（p44，答案 p46）", hint: R`令 $u=tx$ 把左边化成 $\frac1x\int_0^xf(u)\,\mathrm du$，两边乘 $x$ 再求导。`, ans: R`$\int_0^xf(u)\,\mathrm du=xf(x)+x^2\sin x$，求导得 $f=f+xf'+2x\sin x+x^2\cos x$，$f'(x)=-2\sin x-x\cos x$，$f(x)=\cos x-x\sin x+C$`, go: "5.2:t8" },
      { id: "m9", block: "b3", level: "解答", q: R`已知 $y'(x)=\arctan(x-1)^2$，且 $y(0)=0$，求 $\int_0^1y(x)\,\mathrm dx$。`, src: "武忠祥 题型二 例11 注（p126）", hint: R`$\mathrm dx$ 写成 $\mathrm d(x-1)$ 分部，再令 $u=(x-1)^2$。`, ans: R`$=\frac12\int_0^1\arctan u\,\mathrm du=\frac12\left(\frac\pi4-\frac12\ln2\right)=\frac\pi8-\frac14\ln2$`, go: "t8" },
      { id: "m10", block: "b4", level: "填空", q: R`已知 $p$ 为实数，$\int_0^{+\infty}\dfrac{\arctan x}{x^p(1+x)}\,\mathrm dx$ 收敛，则 $p$ 的取值范围为 ______。`, src: "武忠祥 反常积分 题型一 例2 注（p139）；严选题 选择7（p39）", hint: R`$x\to0^+$ 时 $\arctan x\sim x$；$x\to+\infty$ 时 $\arctan x\to\frac\pi2$。`, ans: R`0 端 $\sim\frac1{x^{p-1}}$，要 $p-1<1$；$+\infty$ 端 $\sim\frac\pi2\cdot\frac1{x^{p+1}}$，要 $p+1>1$；所以 $0<p<2$`, go: "t10" }
    ]
  });
})();
