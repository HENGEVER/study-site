/*
类型: 章末
标题: 高等数学 第6章 定积分的应用 —— 章末考研提升
科目: 高等数学
写入者: 高等数学科目项目
创建日期: 2026-12-08
更新日期: 2026-12-08
状态: 完成

页码一律是印刷页（转换稿标记在页末）。
武忠祥 = 武忠祥高等数学辅导讲义（强化）第3章第四节 定积分应用 p141–148（题型一 例1 p144，例2 p145，例3 p145–146，例4、例5 p146；
题型二 例1、例2 p147，例2 注 p148）。
严选题 = 武忠祥基础篇严选题 第6章（选择1–2 p47，选择3–5 p48，填空1–4 p49，填空5–7 p50，解答3、4 p51，答案 p52）。
张宇30讲 = 第10讲 例10.4（p267）。
所有结果都用 sympy 验算过。
*/
(function () {
  const R = String.raw;
  KB.addChapterEnd({
    chapter: 6,
    pages: "武忠祥 第3章第四节 p141–148；严选题 第6章 p47–52",
    sources: [
      "武忠祥 第3章第四节：题型一 几何应用 例1–例4 p144–146，题型二 物理应用 例1、例2 p147–148",
      "严选题 第6章 选择1、3、4，填空2、4、5、6，解答3、4（p47–51，答案 p52）",
      "张宇30讲 第10讲 例10.4（p267）"
    ],
    updated: "2026-12-08",

    mindmap: {
      title: "全章思维导图",
      main: R`一条主线：==元素法==（6.1）——在小区间上写出 $\mathrm dU=f(x)\,\mathrm dx$，再积分。几何（6.2）里==面积用小矩形或小扇形、体积用圆片或柱壳、弧长用 $\mathrm ds$==；物理（6.3）里==先建坐标系，功、水压力、引力各写一个元素==。期末重点是==面积、旋转体体积再加一个最值==。`,
      root: "第六章 定积分的应用",
      go: "6.1",
      branches: [
        { label: "方法", go: "6.1", kids: [
          { label: "6.1 元素法", go: "6.1", kids: [
            { label: "三个条件", go: "6.1:p2" },
            { label: "三个步骤", go: "6.1:p3" },
            { label: "误差是高阶无穷小", go: "6.1:p4" }
          ] }
        ] },
        { label: "几何", go: "6.2", kids: [
          { label: "6.2 面积", go: "6.2:p1", kids: [
            { label: "直角坐标", go: "6.2:p1" },
            { label: "参数方程", go: "6.2:p2" },
            { label: "极坐标", go: "6.2:p3" }
          ] },
          { label: "6.2 体积", go: "6.2:p4", kids: [
            { label: "绕 x 轴：圆片", go: "6.2:p4" },
            { label: "绕 y 轴：柱壳", go: "6.2:p5" },
            { label: "平行截面", go: "6.2:p6" }
          ] },
          { label: "6.2 弧长与侧面积", go: "6.2:p7", kids: [
            { label: "三个弧长公式", go: "6.2:p7" },
            { label: "旋转曲面面积", go: "6.2:p8" }
          ] }
        ] },
        { label: "物理", go: "6.3", kids: [
          { label: "6.3 物理应用", go: "6.3", kids: [
            { label: "变力做功", go: "6.3:p1" },
            { label: "抽水做功", go: "6.3:p2" },
            { label: "水压力", go: "6.3:p3" },
            { label: "引力", go: "6.3:p4" },
            { label: "质心", go: "6.3:p5" }
          ] }
        ] },
        { label: "考研提升（本页）", go: "b1", kids: [
          { label: "① 区域里藏着参数或积分", go: "b1" },
          { label: "② 绕任意直线旋转", go: "b2" },
          { label: "③ 物理应用综合", go: "b3" }
        ] }
      ]
    },

    sectionLinks: {
      "6.1": ["t4"],
      "6.2": ["t1", "t2", "t3", "t4", "t5", "t6"],
      "6.3": ["t7", "t8"]
    },

    blocks: [
      { id: "b1", name: "① 区域里藏着参数或积分" },
      { id: "b2", name: "② 绕任意直线旋转" },
      { id: "b3", name: "③ 物理应用综合" }
    ],

    framework: {
      title: "考研题型板块",
      main: R`三个板块：①区域边界由==变限积分、切线、参数==给出，或者区域==无界==，先把边界化成显式再积分，带参数的最后求最值；②旋转轴不是坐标轴时，==半径是点到旋转轴的距离==，柱壳 $2\pi\cdot$ 距离 $\cdot$ 高 $\cdot\,\mathrm dx$ 最通用；③物理题==先建坐标系==，再把体积、深度等几何关系写清楚。`,
      nodes: [
        { id: "B1", go: "b1", col: 0, row: 0, kind: "map", label: "① 区域里藏着参数或积分", sub: "变限积分 · 最值 · 无界" },
        { id: "B2", go: "b2", col: 1, row: 0, kind: "func", label: "② 绕任意直线旋转", sub: "半径 = 到轴的距离" },
        { id: "B3", go: "b3", col: 2, row: 0, kind: "func", label: "③ 物理应用综合", sub: "建系 · 几何关系" }
      ],
      edges: [
        { from: "B1", to: "B2", label: "区域定了再转" },
        { from: "B2", to: "B3", label: "体积关系" }
      ],
      keys: [
        { q: R`边界是变限积分 $f(x)=\int_a^x g(t)\,\mathrm dt$ 时怎么求面积？`, a: R`==先把 $f$ 积出来写成分段的显式==，再找它和 $x$ 轴的交点、判断正负，最后积分（武忠祥 题型一 例1 p144）。` },
        { q: R`绕直线 $x=c$ 或 $y=c$ 旋转怎么写？`, a: R`柱壳：绕 $x=c$ 时 ==$\mathrm dV=2\pi|x-c|\cdot h(x)\,\mathrm dx$==；圆片：绕 $y=c$ 时 ==$\mathrm dV=\pi(R_外^2-R_内^2)\,\mathrm dx$==，$R$ 是到 $y=c$ 的距离（武忠祥 例2 p145、例3(4) p146；严选题 选择4 p48）。` },
        { q: R`无界区域的面积怎么求？`, a: R`写成==反常积分==；被积函数变号时（如 $\mathrm e^{-x}\sin x$）要==逐段取绝对值再求和==，常得到等比级数（张宇30讲 例10.4 p267）。` }
      ]
    },

    points: [
      {
        group: "〇 全章主干",
        items: [
          {
            id: "p1", kind: "方法", name: "几何题的统一步骤", page: "教材 p269–283；武忠祥 p142–144",
            body: R`① ==画图、求交点==；② ==选积分变量==：边界不换曲线的方向；③ ==写元素==：面积 $(\text{上}-\text{下})\,\mathrm dx$，绕轴体积 $\pi(R_外^2-R_内^2)\,\mathrm dx$ 或 $2\pi r h\,\mathrm dx$；④ ==积分==，能用对称性先用。`,
            notes: [R`含参数时，最后一步是对参数求导找最值（教材 习题6-2 第22题 p282）`, R`绕 $y$ 轴、绕 $x=c$ 一律先想柱壳`],
            quiz: R`绕直线 $x=-1$ 旋转时，柱壳的半径是什么？`
          },
          {
            id: "p2", kind: "结论", name: "常用的现成结果", page: "教材 p271–279；武忠祥 p146",
            body: R`椭圆面积 $\pi ab$；摆线一拱：面积 $3\pi a^2$、弧长 $8a$、绕 $x$ 轴 $5\pi^2a^3$；心形线 $\rho=a(1+\cos\theta)$ 面积 $\frac32\pi a^2$；星形线：面积 $\frac38\pi a^2$、周长 $6a$；双纽线 $\rho^2=a^2\cos2\theta$ 面积 $a^2$。`,
            notes: [R`选择、填空可以直接用来核对答案`],
            quiz: R`星形线 $x=a\cos^3t$，$y=a\sin^3t$ 的面积和周长？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", block: "b1", tag: "研", name: "边界是变限积分：先积出显式",
        signal: R`曲线写成 $y=\int_a^xg(t)\,\mathrm dt$，被积函数里有 $|t|$ 之类`,
        example: { q: R`设 $f(x)=\int_{-1}^x(1-|t|)\,\mathrm dt$（$x\geqslant-1$），求曲线 $y=f(x)$ 与 $x$ 轴所围图形的面积。`, src: "武忠祥 题型一 例1（p144）" },
        idea: {
          key: R`把 $|t|$ 拆开，==分段积出 $f(x)$==，再找零点定区域。`,
          how: [R`++分段积分++ 得 $f(x)$ 的表达式`, R`++找零点++：$f(x)=0$`, R`++积面积++`],
          refs: [{ src: "武忠祥 p144", text: R`令 $1+2x-x^2=0$，得 $x_{1,2}=1\pm\sqrt2$` }]
        },
        think: R`$-1\leqslant x\leqslant0$ 时被积函数是 $1+t$；$x>0$ 时要从 0 处拆开。`,
        first: R`$f(x)=\begin{cases}\frac12(1+x)^2,&-1\leqslant x\leqslant0,\\\frac12(1+2x-x^2),&x>0.\end{cases}$`,
        steps: [
          R`++零点++：$x=-1$ 和 $x=1+\sqrt2$，其间 $f\geqslant0$`,
          R`++面积++：$S=\int_{-1}^0\frac12(1+x)^2\,\mathrm dx+\int_0^{1+\sqrt2}\frac12(1+2x-x^2)\,\mathrm dx$`,
          R`**++下结论++** $S=1+\dfrac{2\sqrt2}3$`
        ],
        pitfall: R`直接写 $f(x)=x-\frac{x|x|}2+C$ 而!!没定常数、没分段检查!!`,
        practice: "武忠祥 题型一 例1 注（p144）"
      },
      {
        id: "t2", block: "b1", tag: "研", name: "积分最小：最优的直线是切线",
        signal: R`$ax+b\geqslant g(x)$（$g$ 凹），问 $\int(ax+b-g)\,\mathrm dx$ 最小时的 $a$、$b$`,
        example: { q: R`已知当 $x\in[2,4]$ 时，$ax+b\geqslant\ln x$，若 $\int_2^4(ax+b-\ln x)\,\mathrm dx$ 取得最小值，则 $a+b=$ ____。`, src: "武忠祥 题型一 例1 注（p144）" },
        idea: {
          key: R`面积最小时直线必和曲线==相切==（否则可以往下平移）；设切点 $t$，把积分写成 $t$ 的函数求最小。`,
          how: [R`++设切线++ $y=\frac1t x+\ln t-1$`, R`++写积分++ $I(t)$`, R`++求导++ 找驻点`],
          refs: [{ src: "武忠祥 p144", text: R`$\left(\ln3-\frac23\right)$` }]
        },
        think: R`$\ln x$ 是凹函数，在上方又最贴近它的直线就是切线。`,
        first: R`$I(t)=\int_2^4\left(\frac xt+\ln t-1\right)\mathrm dx-\int_2^4\ln x\,\mathrm dx=\frac6t+2\ln t-2-C$`,
        steps: [
          R`++求导++：$I'(t)=-\dfrac6{t^2}+\dfrac2t=0$，$t=3$，且 $t<3$ 时 $I'<0$、$t>3$ 时 $I'>0$`,
          R`++代回++：$a=\dfrac13$，$b=\ln3-1$`,
          R`**++下结论++** $a+b=\ln3-\dfrac23$`
        ],
        pitfall: R`设 $a$、$b$ 两个变量直接求偏导，!!忘了约束 $ax+b\geqslant\ln x$!!`,
        practice: "教材 总习题六 第6题（p289）"
      },
      {
        id: "t3", block: "b1", tag: "研", name: "无界区域的面积：逐段取绝对值",
        signal: R`区域延伸到无穷远，问面积；被积函数可能变号`,
        example: { q: R`求曲线 $y=\mathrm e^{-x}\sin x$（$x\geqslant0$）与 $x$ 轴所围平面图形的面积。`, src: "张宇30讲 例10.4（p267）" },
        idea: {
          key: R`面积是 $\int_0^{+\infty}|\mathrm e^{-x}\sin x|\,\mathrm dx$，==按 $[k\pi,(k+1)\pi]$ 分段==，每段换元 $x=t+k\pi$ 后差一个因子 $\mathrm e^{-k\pi}$，求和是等比级数。`,
          how: [R`++分段++ 去绝对值`, R`++换元++ 化成同一个积分`, R`++求和++ 等比级数`],
          refs: [{ src: "张宇30讲 p267", text: R`所求面积为 $\frac{\mathrm e^{-\pi}+1}{2(1-\mathrm e^{-\pi})}$` }]
        },
        think: R`$\int_0^\pi\mathrm e^{-x}\sin x\,\mathrm dx$ 用两次分部。`,
        first: R`$\int_{k\pi}^{(k+1)\pi}|\mathrm e^{-x}\sin x|\,\mathrm dx=\mathrm e^{-k\pi}\int_0^\pi\mathrm e^{-t}\sin t\,\mathrm dt=\mathrm e^{-k\pi}\cdot\dfrac{1+\mathrm e^{-\pi}}2$`,
        steps: [
          R`++求和++：$S=\dfrac{1+\mathrm e^{-\pi}}2\sum_{k=0}^\infty\mathrm e^{-k\pi}=\dfrac{1+\mathrm e^{-\pi}}2\cdot\dfrac1{1-\mathrm e^{-\pi}}$`,
          R`**++下结论++** $S=\dfrac{1+\mathrm e^{-\pi}}{2(1-\mathrm e^{-\pi})}$`
        ],
        pitfall: R`写成 $\int_0^{+\infty}\mathrm e^{-x}\sin x\,\mathrm dx=\frac12$，!!正负抵消了!!`,
        practice: "严选题 填空5（p50）"
      },
      {
        id: "t4", block: "b2", tag: "研", name: R`绕直线 x = c 旋转：柱壳半径是 |x − c|`,
        signal: R`旋转轴是 $x=c$ 这样的竖直线`,
        example: { q: R`设平面图形 $A$ 由 $x^2+y^2\leqslant2x$ 与 $y\geqslant x$ 所确定，求图形 $A$ 绕 $x=2$ 旋转一周所得旋转体的体积。`, src: "武忠祥 题型一 例2（p145）" },
        idea: {
          key: R`柱壳：==半径 $2-x$，高 $\sqrt{2x-x^2}-x$==，$\mathrm dV=2\pi(2-x)(\sqrt{2x-x^2}-x)\,\mathrm dx$。`,
          how: [R`++定区域++：$x\in[0,1]$，上边界圆、下边界直线`, R`++写柱壳++`, R`++拆开积分++，$\int_0^1\sqrt{2x-x^2}\,\mathrm dx$ 是四分之一圆面积`],
          refs: [{ src: "武忠祥 p145", text: R`$\mathrm dV=2\pi(2-x)(\sqrt{2x-x^2}-x)\,\mathrm dx$` }]
        },
        think: R`$2-x=(1-x)+1$，$(1-x)\sqrt{2x-x^2}$ 可以凑微分。`,
        first: R`$V=2\pi\left[\int_0^1(1-x)\sqrt{2x-x^2}\,\mathrm dx+\int_0^1\sqrt{2x-x^2}\,\mathrm dx-\int_0^1(2-x)x\,\mathrm dx\right]$`,
        steps: [
          R`++三项++：$\dfrac13$，$\dfrac\pi4$，$\dfrac23$`,
          R`**++下结论++** $V=2\pi\left(\dfrac13+\dfrac\pi4-\dfrac23\right)=\dfrac{\pi^2}2-\dfrac{2\pi}3$`
        ],
        pitfall: R`!!半径写成 $x$!!（那是绕 $y$ 轴）`,
        practice: "武忠祥 题型一 例2 注：圆盘绕 y 轴（p145）；严选题 解答3（p51）"
      },
      {
        id: "t5", block: "b2", tag: "研", name: R`绕直线 y = c 旋转：垫圈的内外半径`,
        signal: R`旋转轴是 $y=c$ 这样的水平线`,
        example: { q: R`过点 $(1,0)$ 作曲线 $y=x^2$ 的切线，该切线与曲线及 $x$ 轴围成平面图形 $D$。求 $D$ 绕直线 $y=4$ 旋转一周所得旋转体的体积。`, src: "武忠祥 题型一 例3(4)（p146）" },
        idea: {
          key: R`到 $y=4$ 的距离：==外半径 $4-$下边界，内半径 $4-$上边界==，$\mathrm dV=\pi(R_外^2-R_内^2)\,\mathrm dx$。`,
          how: [R`++分段++：$[0,1]$ 下边界 $y=0$，$[1,2]$ 下边界 $y=4x-4$`, R`++写垫圈++`, R`++积分求和++`],
          refs: [{ src: "严选题 选择4 p48", text: R`绕直线 $y=m$ 旋转一周而成的旋转体体积为 $\int_a^b\pi[2m-f(x)-g(x)][f(x)-g(x)]\,\mathrm dx$` }]
        },
        think: R`上边界 $y=x^2$，内半径 $4-x^2$。`,
        first: R`$V=\pi\int_0^1[16-(4-x^2)^2]\,\mathrm dx+\pi\int_1^2[(8-4x)^2-(4-x^2)^2]\,\mathrm dx$`,
        steps: [
          R`++积分++：两项分别算出再相加`,
          R`**++下结论++** $V=\dfrac{64\pi}{15}$`
        ],
        pitfall: R`!!半径写成 $y$ 本身!!，没换成到 $y=4$ 的距离`,
        practice: "严选题 选择4（p48）"
      },
      {
        id: "t6", block: "b2", tag: "研", name: "极坐标区域绕极轴旋转",
        signal: R`区域由 $\rho=\rho(\theta)$ 围成，问绕极轴的体积`,
        example: { q: R`设对数螺线 $\rho=\mathrm e^\theta$（$0\leqslant\theta\leqslant\pi$）及射线 $\theta=0$、$\theta=\pi$ 围成平面图形 $D$。(1) 求 $D$ 的面积；(2) 求 $D$ 绕极轴旋转一周所得旋转体的体积。`, src: "武忠祥 题型一 例4（p146）" },
        idea: {
          key: R`面积用 $\frac12\int\rho^2\,\mathrm d\theta$；体积可以用==小扇形绕极轴的体积 $\frac{2\pi}3\rho^3\sin\theta\,\mathrm d\theta$==（武忠祥用二重积分 $2\pi\iint y\,\mathrm d\sigma$ 推出来的）。`,
          how: [R`++面积++ $\frac12\int_0^\pi\mathrm e^{2\theta}\,\mathrm d\theta$`, R`++体积++ $\frac{2\pi}3\int_0^\pi\mathrm e^{3\theta}\sin\theta\,\mathrm d\theta$`, R`++分部两次++`],
          refs: [{ src: "武忠祥 p146", text: R`$V=2\pi\iint_Dy\,\mathrm d\sigma=\frac{2\pi}3\int_0^\pi\mathrm e^{3\theta}\sin\theta\,\mathrm d\theta=\frac\pi{15}(\mathrm e^{3\pi}+1)$` }]
        },
        think: R`$\int\mathrm e^{3\theta}\sin\theta\,\mathrm d\theta=\frac{\mathrm e^{3\theta}(3\sin\theta-\cos\theta)}{10}$。`,
        first: R`$S=\dfrac12\int_0^\pi\mathrm e^{2\theta}\,\mathrm d\theta=\dfrac14(\mathrm e^{2\pi}-1)$`,
        steps: [
          R`++体积++：$\dfrac{2\pi}3\left[\dfrac{\mathrm e^{3\theta}(3\sin\theta-\cos\theta)}{10}\right]_0^\pi=\dfrac{2\pi}3\cdot\dfrac{\mathrm e^{3\pi}+1}{10}$`,
          R`**++下结论++** $S=\dfrac14(\mathrm e^{2\pi}-1)$，$V=\dfrac\pi{15}(\mathrm e^{3\pi}+1)$`
        ],
        pitfall: R`把极坐标区域硬转成 $y=f(x)$ 用 $\pi\int y^2\,\mathrm dx$，!!曲线不是单值函数!!，很容易错`,
        practice: "严选题 填空6（p50）"
      },
      {
        id: "t7", block: "b3", tag: "研", name: "闸门水压力：分块列方程",
        signal: R`闸门由矩形和抛物线弓形等几块组成，给出压力之比求尺寸`,
        example: { q: R`某闸门上部为矩形 $ABCD$（宽 2 m，高 $h$），下部由抛物线 $y=x^2$ 与线段 $AB$ 围成。当水面与闸门上端相平时，欲使闸门矩形部分承受的水压力与下部承受的水压力之比为 $5:4$，闸门矩形部分的高 $h$ 应为多少？`, src: "武忠祥 题型二 例1（p147）" },
        idea: {
          key: R`以抛物线顶点为原点、向上为 $y$ 轴，水面在 $y=h+1$；深度是 ==$h+1-y$==，宽度分别是 2 和 $2\sqrt y$。`,
          how: [R`++矩形部分++ $P_1=2\int_1^{h+1}\rho g(h+1-y)\,\mathrm dy$`, R`++抛物线部分++ $P_2=2\int_0^1\rho g(h+1-y)\sqrt y\,\mathrm dy$`, R`++列比例++ 解 $h$`],
          refs: [{ src: "武忠祥 p147", text: R`解之得 $h=2$，$h=-\frac13$（舍去）` }]
        },
        think: R`坐标轴向上时，深度要用"水面高度减 $y$"。`,
        first: R`$P_1=\rho gh^2$，$P_2=4\rho g\left(\dfrac h3+\dfrac2{15}\right)$`,
        steps: [
          R`++列方程++：$\dfrac{h^2}{4\left(\frac h3+\frac2{15}\right)}=\dfrac54$，即 $3h^2-5h-2=0$`,
          R`**++下结论++** $h=2\,\mathrm m$`
        ],
        pitfall: R`坐标向上却!!把深度写成 $y$!!`,
        practice: "严选题 解答5（p51）；教材 总习题六 第13题（p289）"
      },
      {
        id: "t8", block: "b3", tag: "研", name: "抽水做功：先由容积求深度",
        signal: R`容器由曲线旋转而成，只给容积，或只抽出一部分水`,
        example: { q: R`一容器的内侧是由曲线 $y=x^2$ 绕 $y$ 轴旋转而成的曲面，其容积为 $72\pi\,\mathrm m^3$，其中盛满水。若将容器中的水从容器的顶部抽出 $64\pi\,\mathrm m^3$，至少需做多少功？（水的密度 $10^3\,\mathrm{kg/m^3}$，重力加速度 $g$）`, src: "武忠祥 题型二 例2（p147）" },
        idea: {
          key: R`先由==体积与深度的关系 $V=\frac\pi2h^2$== 求出容器深 12、剩下的水深 4；只抽 $y\in[4,12]$ 那部分，提升距离 $12-y$。`,
          how: [R`++求深度++`, R`++写元素++ $\mathrm dW=10^3g(12-y)\pi y\,\mathrm dy$`, R`++积分++ 从 4 到 12`],
          refs: [{ src: "武忠祥 p147", text: R`$W=10^3\pi g\int_4^{12}y(12-y)\,\mathrm dy=\frac{640\times10^3}3\pi g\,(\mathrm J)$` }]
        },
        think: R`截面半径 $x=\sqrt y$，面积 $\pi y$。`,
        first: R`$V(h)=\pi\int_0^hy\,\mathrm dy=\dfrac\pi2h^2$：$V=72\pi$ 时 $h=12$；剩 $8\pi$ 时 $h=4$`,
        steps: [
          R`++积分++：$\int_4^{12}(12y-y^2)\,\mathrm dy=\left[6y^2-\dfrac{y^3}3\right]_4^{12}=\dfrac{640}3$`,
          R`**++下结论++** $W=\dfrac{640\times10^3}3\pi g\,\mathrm J$`
        ],
        pitfall: R`!!积分区间写成 $[0,12]$!!，把剩下的水也算进去了`,
        practice: "武忠祥 题型二 例2 注：球从水中取出（p148）；严选题 解答6（p52）"
      }
    ],

    pitfalls: [
      { id: "e1", wrong: R`绕 $x=2$ 旋转，柱壳写成 $2\pi x\cdot h(x)\,\mathrm dx$`, why: R`柱壳半径是到旋转轴的距离，只有绕 $y$ 轴时才是 $x$`, right: R`$\mathrm dV=2\pi(2-x)h(x)\,\mathrm dx$（武忠祥 例2 p145）`, test: R`圆盘 $(x-2)^2+y^2\leqslant1$ 绕 $y$ 轴的体积？`, ans: R`$4\pi^2$`, link: "题型 4" },
      { id: "e2", wrong: R`$y=\mathrm e^{-x}\sin x$（$x\geqslant0$）与 $x$ 轴所围面积 $=\int_0^{+\infty}\mathrm e^{-x}\sin x\,\mathrm dx=\frac12$`, why: R`被积函数在 $(\pi,2\pi)$ 等区间为负，正负抵消`, right: R`逐段取绝对值求和，$S=\frac{1+\mathrm e^{-\pi}}{2(1-\mathrm e^{-\pi})}$（张宇30讲 例10.4 p267）`, test: R`$y=x\mathrm e^{-x}$（$x\geqslant0$）下方、$x$ 轴上方的无界图形面积？`, ans: R`1（不变号，直接积）`, link: "题型 3" },
      { id: "e3", wrong: R`绕 $y=m$ 旋转（$g<f<m$），$V=\pi\int_a^b(f^2-g^2)\,\mathrm dx$`, why: R`那是绕 $x$ 轴的公式；绕 $y=m$ 时半径是 $m-f$ 和 $m-g$`, right: R`$V=\pi\int_a^b[(m-g)^2-(m-f)^2]\,\mathrm dx=\pi\int_a^b(2m-f-g)(f-g)\,\mathrm dx$（严选题 选择4 p48）`, test: R`这道题选哪个？`, ans: R`B`, link: "题型 5" }
    ],

    mixed: [
      { id: "m1", block: "b1", level: "选择", q: R`曲线 $y=x(x-1)(2-x)$ 与 $x$ 轴所围成图形的面积可表示为（ ）(A) $-\int_0^2x(x-1)(2-x)\,\mathrm dx$；(B) $\int_0^1x(x-1)(2-x)\,\mathrm dx-\int_1^2x(x-1)(2-x)\,\mathrm dx$；(C) $-\int_0^1x(x-1)(2-x)\,\mathrm dx+\int_1^2x(x-1)(2-x)\,\mathrm dx$；(D) $\int_0^2x(x-1)(2-x)\,\mathrm dx$`, src: "严选题 第6章 选择1（p47，答案 p52）", hint: R`看 $(0,1)$ 和 $(1,2)$ 上函数的符号。`, ans: R`C：$(0,1)$ 上 $f<0$，$(1,2)$ 上 $f>0$`, go: "t3" },
      { id: "m2", block: "b2", level: "选择", q: R`曲线 $y=\sin^{\frac32}x$（$0\leqslant x\leqslant\pi$）与 $x$ 轴围成的图形绕 $x$ 轴旋转一周所成的旋转体的体积为（ ）(A) $\frac43$；(B) $\frac43\pi$；(C) $\frac43\pi^2$；(D) $\frac23\pi$`, src: "严选题 第6章 选择3（p48，答案 p52）", hint: R`$V=\pi\int_0^\pi\sin^3x\,\mathrm dx$。`, ans: R`B：$\pi\cdot\frac43$`, go: "t5" },
      { id: "m3", block: "b1", level: "填空", q: R`曲线 $y=x+\dfrac1x$，$x=2$ 及 $y=2$ 所围图形的面积 $S=$ ____。`, src: "严选题 第6章 填空2（p49，答案 p52）", hint: R`$y=x+\frac1x$ 与 $y=2$ 交于 $x=1$。`, ans: R`$\int_1^2\left(x+\frac1x-2\right)\mathrm dx=\ln2-\frac12$`, go: "t1" },
      { id: "m4", block: "b1", level: "填空", q: R`曲线 $y=x\mathrm e^x$ 与直线 $y=\mathrm ex$ 所围成的平面图形的面积 $S=$ ____。`, src: "严选题 第6章 填空4（p49，答案 p52）", hint: R`交点 $x=0$、$x=1$，$[0,1]$ 上直线在上。`, ans: R`$\int_0^1(\mathrm ex-x\mathrm e^x)\,\mathrm dx=\frac{\mathrm e}2-1$`, go: "t1" },
      { id: "m5", block: "b1", level: "填空", q: R`设曲线的极坐标方程为 $\rho=\mathrm e^{a\theta}$（$a>0$），则该曲线上相应于 $\theta$ 从 0 到 $2\pi$ 的一段弧与极轴所围成的图形面积为 ____。`, src: "严选题 第6章 填空6（p50，答案 p52）", hint: R`$\frac12\int_0^{2\pi}\mathrm e^{2a\theta}\,\mathrm d\theta$。`, ans: R`$\frac{\mathrm e^{4\pi a}-1}{4a}$`, go: "t6" },
      { id: "m6", block: "b2", level: "解答", q: R`求曲线 $y=x^2-2x$，$y=0$，$x=1$，$x=3$ 所围成平面图形的面积 $S$，并求该平面图形绕 $y$ 轴旋转一周所得旋转体的体积 $V$。`, src: "严选题 第6章 解答3（p51，答案 p52）", hint: R`曲线在 $x=2$ 处穿过 $x$ 轴，分两段；绕 $y$ 轴用柱壳 $2\pi\int x|f(x)|\,\mathrm dx$。`, ans: R`$S=\int_1^2(2x-x^2)\,\mathrm dx+\int_2^3(x^2-2x)\,\mathrm dx=\frac23+\frac43=2$；$V=2\pi\int_1^3x|x^2-2x|\,\mathrm dx=9\pi$`, go: "t4" },
      { id: "m7", block: "b2", level: "解答", q: R`已知一抛物线通过 $x$ 轴上的两点 $A(1,0)$、$B(3,0)$。(1) 求证：两坐标轴与该抛物线所围图形的面积等于 $x$ 轴与该抛物线所围图形的面积；(2) 计算上述两平面图形绕 $x$ 轴旋转一周所产生两个旋转体体积之比。`, src: "严选题 第6章 解答4（p51，答案 p52）", hint: R`设 $y=a(x-1)(x-3)$；两块面积都是 $\frac43|a|$。`, ans: R`(1) 两块面积都等于 $\frac43|a|$；(2) $\frac{\pi a^2\int_0^1(x-1)^2(x-3)^2\,\mathrm dx}{\pi a^2\int_1^3(x-1)^2(x-3)^2\,\mathrm dx}=\frac{19}8$`, go: "t5" },
      { id: "m8", block: "b3", level: "填空", q: R`半径为 $R$ 的球沉入水中，球的上部与水面相切，球的密度与水相同，现将球从水中取出需要做的功为 ____。`, src: "武忠祥 题型二 例2 注（p148）", hint: R`以球心为原点，$y$ 处的薄片在水中浮力和重力抵消，出水后还要上升 $R+y$。`, ans: R`$\int_{-R}^Rg\pi(R^2-y^2)(R+y)\,\mathrm dy=\frac43g\pi R^4$（密度取 1）`, go: "t8" }
    ]
  });
})();
