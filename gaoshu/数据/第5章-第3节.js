/*
类型: 题型
标题: 高等数学 第5章 第3节 定积分的换元法和分部积分法 —— 知识点和题型梳理
科目: 高等数学
写入者: 高等数学科目项目
创建日期: 2026-12-07
更新日期: 2026-12-07
状态: 完成

页码一律是印刷页，转换稿页码标记在每页末尾（标记前面的内容属于该页）。
教材 = 同济第八版上册（5.3 在 p241–250：换元定理 p241–242，两点注意和例1 p242，例2–例4 p243，例5 奇偶性、例6 题目 p244，
例6 证明和例7(1) p245，例7(2)、例8、例9 题目 p246，例9 解、分部积分公式、例10–例11 p247，例12 华里士公式 p248–249，习题5-3 p249–250）。
武忠祥讲义 = 武忠祥高等数学辅导讲义（强化）第3章第二节（换元、分部、奇偶性 p117，周期性和公式 p118，
题型二 定积分计算：例1 p121–122，例2–例4 p122–123，例5–例6 p123，例7 p123–124，例8–例11 p125–126）；
武忠祥严选题 = 武忠祥基础篇高等数学基础严选题 第5章（题目 p37–45，答案 p46，只有答案没有过程）；
吉米 = 吉米多维奇习题精选精解 第5章 §3【495】–【526】、§1【469】（转换稿页码识别不清，只写题号，以纸质书为准）。
恆期末只用武忠祥，张宇的书不列页码。本节没有考研增量（考研内容放章末）。
计算都用 sympy、mpmath 验算过（/home/user/verify/5.3.py）。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "5.3",
    chapter: 5,
    title: "定积分的换元法和分部积分法",
    pages: "教材 p241–250",
    sources: [
      "教材 第五章第三节 p241–250",
      "武忠祥讲义 第3章第二节 定积分的计算 p117–118；题型二 定积分计算 例1–例12 p121–126",
      "武忠祥严选题 第5章 选择4，填空1–3，解答1、2、5（p37–45，答案 p46）",
      "吉米 第5章 §3【495】–【526】；§1【469】"
    ],
    updated: "2026-12-07",

    framework: {
      main: R`定积分的换元法和分部积分法就是==不定积分的两种方法加上"积分限"==：换元时==换元必换限==，算完直接代新上下限，不用回代；分部时 ==$\int_a^bu\,\mathrm dv=[uv]_a^b-\int_a^bv\,\mathrm du$==，积出的部分先代限。定积分比不定积分多了"区间"这个工具：==对称区间看奇偶、周期函数平移区间、区间再现 $x=a+b-t$、华里士公式==，常常不用求原函数就能算出结果。`,
      nodes: [
        { id: "SUB", go: "p1", col: 0, row: 1, kind: "func", label: "换元公式", sub: "换元必换限" },
        { id: "COU", go: "p2", col: 0, row: 0, kind: "build", label: "凑微分", sub: "不写新变量就不换限" },
        { id: "PARTS", go: "p8", col: 0, row: 2, kind: "func", label: "分部积分公式", sub: R`$[uv]_a^b-\int_a^bv\,\mathrm du$` },
        { id: "ODD", go: "p4", col: 1, row: 0, kind: "prop", label: "奇偶性", sub: "对称区间" },
        { id: "SIN", go: "p5", col: 1, row: 1, kind: "prop", label: R`$f(\sin x)$ 型公式`, sub: R`$\int_0^\pi xf(\sin x)$` },
        { id: "PER", go: "p6", col: 2, row: 0, kind: "prop", label: "周期性", sub: R`$\int_a^{a+T}=\int_0^T$` },
        { id: "REV", go: "p7", col: 2, row: 1, kind: "build", label: "区间再现", sub: R`$x=a+b-t$` },
        { id: "WAL", go: "p9", col: 1, row: 2, kind: "prop", label: "华里士公式", sub: R`$\int_0^{\frac\pi2}\sin^nx$` }
      ],
      edges: [
        { from: "COU", to: "SUB", label: "简写" },
        { from: "SUB", to: "ODD", label: "令 x=−t 证出" },
        { from: "SUB", to: "SIN", label: "令 x=π−t 证出" },
        { from: "SUB", to: "PER", label: "平移证出" },
        { from: "SUB", to: "REV", label: "区间不变的换元" },
        { from: "PARTS", to: "WAL", label: "递推证出" },
        { from: "SIN", to: "WAL", label: "化到 [0, π/2]" }
      ],
      keys: [
        { q: R`定积分换元时要注意哪两点？什么时候不用换限？`, a: R`① ==换元必换限==：$x=\varphi(t)$ 把 $x$ 的上下限换成对应的 $t$ 的上下限（上限对上限，不管大小）；② 求出新变量的原函数后==直接代新的上下限==，不必回代（教材 p242）。==凑微分不写出新变量时，上下限不变==（教材 p243）。` },
        { q: R`对称区间上的积分怎样用奇偶性简化？`, a: R`$f$ 在 $[-a,a]$ 上连续：==偶函数 $\int_{-a}^af=2\int_0^af$，奇函数 $\int_{-a}^af=0$==（教材 例5 p244）。被积函数非奇非偶时，==先拆成奇部分 + 偶部分==，奇的那部分直接为 0。` },
        { q: R`华里士公式是什么？$\int_0^\pi$、$\int_0^{2\pi}$ 怎样化成它？`, a: R`$\int_0^{\frac\pi2}\sin^nx\,\mathrm dx=\int_0^{\frac\pi2}\cos^nx\,\mathrm dx=\frac{n-1}n\cdot\frac{n-3}{n-2}\cdots$，==偶数乘到 $\frac12\cdot\frac\pi2$，奇数乘到 $\frac23$==（教材 例12 p248）。$\int_0^\pi\sin^nx=2\int_0^{\frac\pi2}\sin^nx$；$\int_0^{2\pi}\sin^nx$ 和 $\int_0^{2\pi}\cos^nx$：$n$ 奇为 0，$n$ 偶为 $4\int_0^{\frac\pi2}$（武忠祥讲义 p122–123）。` },
        { q: R`原函数求不出来的定积分有哪些处理办法？`, a: R`==对称性==（奇偶）、==周期性==、==区间再现== $\int_a^bf(x)\,\mathrm dx=\int_a^bf(a+b-x)\,\mathrm dx$ 后与原式相加、$\int_0^\pi xf(\sin x)\,\mathrm dx=\frac\pi2\int_0^\pi f(\sin x)\,\mathrm dx$（武忠祥讲义 p125 注；教材 例6 p244–245）。` }
      ]
    },

    points: [
      {
        group: "一、定积分的换元法",
        items: [
          {
            id: "p1", kind: "定理", name: "定积分的换元公式", page: "教材 p241–242",
            body: R`设 $f(x)$ 在 $[a,b]$ 上==连续==，函数 $x=\varphi(t)$ 满足：(1) ==$\varphi(\alpha)=a$，$\varphi(\beta)=b$==；(2) $\varphi(t)$ 在 $[\alpha,\beta]$（或 $[\beta,\alpha]$）上具有==连续导数==，且值域 $R_\varphi=[a,b]$，则$$\int_a^bf(x)\,\mathrm dx=\int_\alpha^\beta f[\varphi(t)]\varphi'(t)\,\mathrm dt.$$`,
            notes: [
              R`值域超出 $[a,b]$ 但 $f$ 在 $R_\varphi$ 上连续，结论仍成立（教材 p241 脚注）`,
              R`证明：两边都用牛顿-莱布尼茨公式，$F[\varphi(t)]$ 是右边被积函数的原函数（教材 p241–242）`,
              R`!!$\varphi$ 在区间上要有连续导数!!：用 $x=\frac1t$ 换 $\int_{-1}^1\frac{\mathrm dx}{1+x^2}$，$t$ 要经过 0，不满足条件，会算出错误结果（见易错点 e4）`,
              R`$\alpha$ 不一定小于 $\beta$：例如 $t=\cos x$，$x:0\to\frac\pi2$ 对应 $t:1\to0$，照写 $\int_1^0$`
            ],
            quiz: R`$\int_0^a\sqrt{a^2-x^2}\,\mathrm dx$ 令 $x=a\sin t$，新的积分限是什么？`
          },
          {
            id: "p2", kind: "方法", name: "换元两点注意；凑微分不换限", page: "教材 p242–243",
            body: R`(1) 用 $x=\varphi(t)$ 把 $x$ 换成新变量 $t$ 时，==积分限也要换成相应于 $t$ 的积分限==；(2) 求出 $f[\varphi(t)]\varphi'(t)$ 的原函数 $\Phi(t)$ 后，==不必回代成 $x$ 的函数==，直接把 $t$ 的上下限代入相减。如果==不明显写出新变量==（凑微分），定积分的上下限就==不要变更==。`,
            notes: [
              R`例：$\int_0^{\frac\pi2}\cos^5x\sin x\,\mathrm dx$，写出 $t=\cos x$ 时为 $-\int_1^0t^5\,\mathrm dt$；不写出时为 $-\int_0^{\frac\pi2}\cos^5x\,\mathrm d(\cos x)=-\left[\frac{\cos^6x}6\right]_0^{\frac\pi2}$，都等于 $\frac16$（教材 例2 p243）`,
              R`换元公式也可以反过来用：令 $t=\varphi(x)$，$\alpha=\varphi(a)$，$\beta=\varphi(b)$，$\int_a^bf[\varphi(x)]\varphi'(x)\,\mathrm dx=\int_\alpha^\beta f(t)\,\mathrm dt$（教材 p242）`,
              R`常用代换和不定积分一样：$\sqrt{a^2-x^2}$ 令 $x=a\sin t$，$\sqrt{a^2+x^2}$ 令 $x=a\tan t$，$\sqrt[n]{ax+b}$ 令为 $t$（教材 例1、例4、例8）`
            ],
            quiz: R`$\int_0^1x\sqrt{1-x^2}\,\mathrm dx$ 令 $t=1-x^2$ 后积分限是什么？结果是多少？`
          },
          {
            id: "p3", kind: "方法", name: "开方要加绝对值", page: "教材 例3 p243",
            body: R`被积函数开平方时 ==$\sqrt{g^2(x)}=|g(x)|$==，要按 $g(x)$ 在积分区间上的正负拆开。例如$$\int_0^\pi\sqrt{\sin^3x-\sin^5x}\,\mathrm dx=\int_0^\pi\sin^{\frac32}x\,|\cos x|\,\mathrm dx=\frac25+\frac25=\frac45.$$`,
            notes: [
              R`!!忽略 $\cos x$ 在 $\left[\frac\pi2,\pi\right]$ 上非正!!，按 $\sin^{\frac32}x\cos x$ 计算将导致错误（教材 p243 注意）`,
              R`同类：$\sqrt{1+\cos2x}=\sqrt2|\cos x|$，$\sqrt{1-\sin2x}=|\cos x-\sin x|$（教材 习题5-3 第1(25)题；武忠祥讲义 题型二 例2 p122）`,
              R`三角代换后开方：$x=a\sin t$，$t\in\left[-\frac\pi2,\frac\pi2\right]$ 时 $\cos t\geqslant0$，可以直接去根号；区间不在这里时要检查符号`
            ],
            quiz: R`$\int_0^\pi\sqrt{1+\cos2x}\,\mathrm dx$ 等于多少？`
          },
          {
            id: "p4", kind: "结论", name: "对称区间上奇偶函数的积分", page: "教材 例5 p244",
            body: R`若 $f(x)$ 在 $[-a,a]$ 上连续：$f$ 为==偶函数==，则 $\int_{-a}^af(x)\,\mathrm dx=2\int_0^af(x)\,\mathrm dx$；$f$ 为==奇函数==，则 $\int_{-a}^af(x)\,\mathrm dx=0$。一般地 $$\int_{-a}^af(x)\,\mathrm dx=\int_0^a[f(x)+f(-x)]\,\mathrm dx.$$`,
            notes: [
              R`证明：把 $\int_{-a}^0$ 用 $x=-t$ 换元（教材 p244）`,
              R`非奇非偶的被积函数：==拆成奇函数 + 偶函数==，如 $\frac{2x^2+\sin x}{1+\sqrt{1-x^2}}$ 中 $\frac{\sin x}{1+\sqrt{1-x^2}}$ 是奇函数，积分为 0（武忠祥讲义 题型二 例1 p121）`,
              R`常见奇函数：$x^{2k+1}$、$\sin x$、$\tan x$、$\ln\left(x+\sqrt{1+x^2}\right)$、$\ln\frac{1-x}{1+x}$、$f(x)-f(-x)$；!!只在对称区间上才能用!!`
            ],
            quiz: R`$\int_{-\pi}^\pi\ln\left(x+\sqrt{1+x^2}\right)\mathrm dx$ 等于多少？为什么？`
          },
          {
            id: "p5", kind: "结论", name: "含 sin x 的两个积分公式", page: "教材 例6 p244–245；武忠祥讲义 p118",
            body: R`$f(x)$ 在 $[0,1]$ 上连续，则 (1) $\int_0^{\frac\pi2}f(\sin x)\,\mathrm dx=\int_0^{\frac\pi2}f(\cos x)\,\mathrm dx$；(2) $$\int_0^\pi xf(\sin x)\,\mathrm dx=\frac\pi2\int_0^\pi f(\sin x)\,\mathrm dx.$$`,
            notes: [
              R`(1) 令 $x=\frac\pi2-t$；(2) 令 $x=\pi-t$，得 $I=\pi\int_0^\pi f(\sin t)\,\mathrm dt-I$（教材 p245）`,
              R`(2) 的用法：被积函数是 ==$x$ 乘一个只含 $\sin x$ 的函数==、区间 $[0,\pi]$，就把 $x$ 换成 $\frac\pi2$ 提出去；如 $\int_0^\pi\frac{x\sin x}{1+\cos^2x}\,\mathrm dx=\frac{\pi^2}4$（教材 p245）`,
              R`$\int_0^\pi x\sin x\,\mathrm dx=\frac\pi2\int_0^\pi\sin x\,\mathrm dx=\pi$，比分部积分方便（武忠祥讲义 题型二 例3 注 p122）`,
              R`$\cos^2x=1-\sin^2x$ 也算"只含 $\sin x$"；$\cos x$ 本身不是`
            ],
            quiz: R`$\int_0^\pi x\sin^3x\,\mathrm dx$ 怎样用公式 (2) 计算？`
          },
          {
            id: "p6", kind: "结论", name: "周期函数的积分", page: "教材 例7 p245–246",
            body: R`$f(x)$ 是以 $T$ 为周期的连续函数，则 (1) ==$\int_a^{a+T}f(x)\,\mathrm dx=\int_0^Tf(x)\,\mathrm dx$==（任一长为一个周期的区间上积分相等）；(2) $\int_a^{a+nT}f(x)\,\mathrm dx=n\int_0^Tf(x)\,\mathrm dx$（$n\in\mathbf N$）。`,
            notes: [
              R`证明 (1)：$\Phi(a)=\int_a^{a+T}f$ 对 $a$ 求导得 $f(a+T)-f(a)=0$（教材 p246）`,
              R`用法：==把积分区间平移到对称区间或方便的区间==，如 $\int_0^{n\pi}\sqrt{1+\sin2x}\,\mathrm dx=n\int_0^\pi|\sin x+\cos x|\,\mathrm dx=2\sqrt2n$（教材 p246）`,
              R`$\sin^nx$、$|\sin x|$、$\sin^2x$ 的周期：$|\sin x|$ 和 $\sin^2x$ 的周期是 $\pi$，$\sin^3x$ 是 $2\pi$`
            ],
            quiz: R`$\int_0^{100\pi}|\sin x|\,\mathrm dx$ 等于多少？`
          },
          {
            id: "p7", kind: "方法", name: "区间再现：x = a + b − t", page: "教材 习题5-3 第2题 p249；武忠祥讲义 p125",
            body: R`$f$ 在 $[a,b]$ 上连续，则 $$\int_a^bf(x)\,\mathrm dx=\int_a^bf(a+b-x)\,\mathrm dx.$$这种代换==区间不变==，常把原积分 $I$ 变成另一个积分 $J$，再用 ==$I=\frac12(I+J)$== 计算。`,
            notes: [
              R`适用：原函数不易求出，但 $f(x)+f(a+b-x)$ 很简单（武忠祥讲义 题型二 例9 注 p125）`,
              R`$\int_0^{\frac\pi2}\frac{\sin x}{\sin x+\cos x}\,\mathrm dx$：令 $x=\frac\pi2-t$ 变成 $\int_0^{\frac\pi2}\frac{\cos t}{\sin t+\cos t}\,\mathrm dt$，两式相加为 $\frac\pi2$，所以 $I=\frac\pi4$（武忠祥讲义 例8 p125）`,
              R`$\int_{-a}^a$ 上的区间再现就是 $x=-t$：$\int_{-\frac\pi2}^{\frac\pi2}\frac{\mathrm e^x}{1+\mathrm e^x}\sin^4x\,\mathrm dx=\frac12\int_{-\frac\pi2}^{\frac\pi2}\sin^4x\,\mathrm dx=\frac{3\pi}{16}$（武忠祥讲义 例9 p125）`
            ],
            quiz: R`$\int_0^{\frac\pi2}\frac{\mathrm dx}{1+\tan^px}$（$p>0$）用什么代换？等于多少？`
          }
        ]
      },
      {
        group: "二、定积分的分部积分法",
        items: [
          {
            id: "p8", kind: "公式", name: "定积分的分部积分公式", page: "教材 p247",
            body: R`若 $u(x)$、$v(x)$ 在 $[a,b]$ 上具有==连续导数==，则$$\int_a^bu\,\mathrm dv=[uv]_a^b-\int_a^bv\,\mathrm du.$$公式表明==原函数已经积出的部分可以先用上、下限代入==。`,
            notes: [
              R`选 $u$、$\mathrm dv$ 的原则和不定积分相同（4.3）：幂 × 指数、幂 × 三角让幂函数作 $u$；幂 × 对数、幂 × 反三角让对数、反三角作 $u$`,
              R`先换元再分部：$\int_0^1\mathrm e^{\sqrt x}\,\mathrm dx\overset{\sqrt x=t}{=}2\int_0^1t\mathrm e^t\,\mathrm dt=2$（教材 例11 p247）`,
              R`被积函数里有变限积分 $\int_1^x g(t)\,\mathrm dt$ 时，让它作 $u$，求导就把积分号去掉（武忠祥讲义 题型二 例6 p123）`,
              R`$[uv]_a^b$ 里常有一端为 0，要逐个代入检查，不要省略`
            ],
            quiz: R`$\int_0^{\frac12}\arcsin x\,\mathrm dx$ 中谁作 $u$？结果是多少？`
          },
          {
            id: "p9", kind: "公式", name: "华里士公式", page: "教材 例12 p248–249；武忠祥讲义 p118、p122–123",
            body: R`$$I_n=\int_0^{\frac\pi2}\sin^nx\,\mathrm dx=\int_0^{\frac\pi2}\cos^nx\,\mathrm dx=\begin{cases}\dfrac{n-1}n\cdot\dfrac{n-3}{n-2}\cdots\dfrac34\cdot\dfrac12\cdot\dfrac\pi2,&n\text{ 为正偶数},\\[2mm]\dfrac{n-1}n\cdot\dfrac{n-3}{n-2}\cdots\dfrac45\cdot\dfrac23,&n\text{ 为大于 1 的正奇数}.\end{cases}$$递推式 ==$I_n=\frac{n-1}nI_{n-2}$==，$I_0=\frac\pi2$，$I_1=1$。`,
            notes: [
              R`推导：$I_n=-\int_0^{\frac\pi2}\sin^{n-1}x\,\mathrm d(\cos x)$ 分部，$\cos^2x=1-\sin^2x$，解出 $I_n$（教材 p248）`,
              R`记法：==偶数次最后乘 $\frac\pi2$，奇数次不乘==；如 $\int_0^{\frac\pi2}\sin^4x=\frac34\cdot\frac12\cdot\frac\pi2=\frac{3\pi}{16}$，$\int_0^{\frac\pi2}\sin^5x=\frac45\cdot\frac23=\frac8{15}$`,
              R`!!只适用于 $\left[0,\frac\pi2\right]$!!；$\int_0^\pi\sin^nx=2I_n$，但 $\int_0^\pi\cos^nx$ 在 $n$ 为奇数时等于 0`,
              R`$\int_0^{2\pi}\sin^nx=\int_0^{2\pi}\cos^nx$：$n$ 奇数为 0，$n$ 偶数为 $4I_n$；如 $\int_0^{2\pi}\cos^2x\,\mathrm dx=\pi$（武忠祥讲义 题型二 例4 p122–123）`
            ],
            quiz: R`$\int_0^{\frac\pi2}\cos^6x\,\mathrm dx$ 和 $\int_0^\pi\cos^3x\,\mathrm dx$ 各等于多少？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", name: "凑微分：不写新变量就不换限", level: "期末",
        signal: R`被积函数里能看出 ==$g(\varphi(x))\varphi'(x)$== 的结构，如含 $\frac1x$ 和 $\ln x$、$\sin x$ 和 $\cos x$`,
        example: { q: R`计算 $\int_{\sqrt{\mathrm e}}^{\mathrm e^{\frac34}}\dfrac{\mathrm dx}{x\sqrt{\ln x(1-\ln x)}}$。`, src: "武忠祥严选题 第5章 解答1 p42（答案 p46）" },
        idea: {
          key: R`和不定积分一样凑微分；==写出新变量就换限，不写就不换限==，最后直接代限。`,
          how: [
            R`++找内层函数++ $\varphi(x)$ 和它的导数`,
            R`++决定写不写新变量++：式子复杂的写出 $u=\varphi(x)$ 并同时换限`,
            R`++求原函数++，代上下限`
          ],
          refs: [
            { src: "教材 p243", text: R`如果我们不明显地写出新变量 $t$，那么定积分的上、下限就不要变更.` }
          ]
        },
        think: R`$\frac{\mathrm dx}x=\mathrm d(\ln x)$，令 $u=\ln x$，$x=\sqrt{\mathrm e}\to u=\frac12$，$x=\mathrm e^{\frac34}\to u=\frac34$；$\int\frac{\mathrm du}{\sqrt{u(1-u)}}$ 再令 $\sqrt u$ 凑微分。`,
        first: R`令 $u=\ln x$，$\mathrm du=\dfrac{\mathrm dx}x$；$x=\sqrt{\mathrm e}$ 时 $u=\dfrac12$，$x=\mathrm e^{\frac34}$ 时 $u=\dfrac34$`,
        steps: [
          R`++换元换限++：原式 $=\int_{\frac12}^{\frac34}\dfrac{\mathrm du}{\sqrt{u(1-u)}}$`,
          R`++再凑微分++：$\dfrac{\mathrm du}{\sqrt u}=2\,\mathrm d(\sqrt u)$，原式 $=2\int_{\frac12}^{\frac34}\dfrac{\mathrm d(\sqrt u)}{\sqrt{1-(\sqrt u)^2}}=2\left[\arcsin\sqrt u\right]_{\frac12}^{\frac34}$`,
          R`++代限++：$2\left(\arcsin\dfrac{\sqrt3}2-\arcsin\dfrac{\sqrt2}2\right)=2\left(\dfrac\pi3-\dfrac\pi4\right)$`,
          R`**++下结论++** 原式 $=\dfrac\pi6$（武忠祥严选题 答案 p46）`
        ],
        pitfall: R`写了 $u=\ln x$ 却!!仍用原来的上下限 $\sqrt{\mathrm e}$、$\mathrm e^{\frac34}$!!；或换了限又回代成 $x$ 再代新限，重复了`,
        practice: "教材 例2（p243）、习题5-3 第1(1)–(5)(15)(16)题（p249）；武忠祥严选题 第5章 解答1（p42）"
      },
      {
        id: "t2", name: "三角代换：换元必换限", level: "期末",
        signal: R`被积函数含 ==$\sqrt{a^2-x^2}$、$\sqrt{a^2+x^2}$、$\sqrt{x^2-a^2}$== 或二次三项式的高次幂`,
        example: { q: R`计算 $I=\int_1^{\sqrt3}\dfrac{\mathrm dx}{x^2\sqrt{1+x^2}}$。`, src: "武忠祥严选题 第5章 解答2 p42（同 教材 习题5-3 第1(10)题 p249）" },
        idea: {
          key: R`按根式类型选 $x=a\sin t$、$a\tan t$、$a\sec t$，==同时把 $x$ 的上下限换成 $t$ 的==，在 $t$ 的区间上确认根号开出来的符号。`,
          how: [
            R`++选代换++：$\sqrt{a^2+x^2}$ 用 $x=a\tan t$`,
            R`++换限++：解出上下限对应的 $t$`,
            R`++化简++：在 $t$ 的区间上确定 $\sec t$、$\cos t$ 的符号后去根号`,
            R`++积分并代新限++，不回代`
          ],
          refs: [
            { src: "教材 p242", text: R`用 $x=\varphi(t)$ 把原来变量 $x$ 代换成新变量 $t$ 时，积分限也要换成相应于新变量 $t$ 的积分限` }
          ]
        },
        think: R`$\sqrt{1+x^2}$ 令 $x=\tan t$，$x=1\to t=\frac\pi4$，$x=\sqrt3\to t=\frac\pi3$；化简后是 $\frac{\cos t}{\sin^2t}$，凑 $\mathrm d(\sin t)$。`,
        first: R`令 $x=\tan t$，$\mathrm dx=\sec^2t\,\mathrm dt$；$x=1$ 时 $t=\dfrac\pi4$，$x=\sqrt3$ 时 $t=\dfrac\pi3$`,
        steps: [
          R`++代入++：$\sqrt{1+\tan^2t}=\sec t$（$t\in\left[\frac\pi4,\frac\pi3\right]$，$\sec t>0$），$I=\int_{\frac\pi4}^{\frac\pi3}\dfrac{\sec^2t}{\tan^2t\sec t}\,\mathrm dt=\int_{\frac\pi4}^{\frac\pi3}\dfrac{\cos t}{\sin^2t}\,\mathrm dt$`,
          R`++凑微分++：$=\int_{\frac\pi4}^{\frac\pi3}\dfrac{\mathrm d(\sin t)}{\sin^2t}=\left[-\dfrac1{\sin t}\right]_{\frac\pi4}^{\frac\pi3}$`,
          R`++代限++：$=-\dfrac2{\sqrt3}+\sqrt2$`,
          R`**++下结论++** $I=\sqrt2-\dfrac{2\sqrt3}3$（武忠祥严选题 答案 p46）`
        ],
        pitfall: R`!!$\sin\frac\pi3=\frac{\sqrt3}2$ 取倒数!!是 $\frac2{\sqrt3}$，别写成 $\frac{\sqrt3}2$；代换后先确认新区间上三角函数的符号再开方`,
        practice: "教材 例1、例8（p242、p246）、习题5-3 第1(6)–(10)(14)(18)题（p249）；武忠祥讲义 题型二 例5（p123）；武忠祥严选题 第5章 解答2（p42）"
      },
      {
        id: "t3", name: "根式代换", level: "期末",
        signal: R`被积函数含 ==$\sqrt x$、$\sqrt[n]{ax+b}$、$\sqrt{\mathrm e^x-1}$== 等简单根式`,
        example: { q: R`计算 $\int_1^4\dfrac{\mathrm dx}{1+\sqrt x}$。`, src: "教材 习题5-3 第1(12)题 p249" },
        idea: {
          key: R`==令整个根式为 $t$==，反解 $x$ 求 $\mathrm dx$，同时换限，化成有理函数的积分。`,
          how: [
            R`++令根式为 $t$++，反解 $x=\psi(t)$，$\mathrm dx=\psi'(t)\,\mathrm dt$`,
            R`++换限++`,
            R`++有理函数积分++：假分式先拆`,
            R`++代新限++`
          ],
          refs: [
            { src: "教材 例4 p243", text: R`设 $\sqrt{2x+1}=t$，则 $x=\frac{t^2-1}2$，$\mathrm dx=t\,\mathrm dt$，且当 $x=0$ 时，$t=1$；当 $x=4$ 时，$t=3$.` }
          ]
        },
        think: R`令 $\sqrt x=t$，$x=t^2$，$\mathrm dx=2t\,\mathrm dt$；$x:1\to4$ 对应 $t:1\to2$。$\frac{2t}{1+t}=2-\frac2{1+t}$。`,
        first: R`令 $\sqrt x=t$，$x=t^2$，$\mathrm dx=2t\,\mathrm dt$；$x=1$ 时 $t=1$，$x=4$ 时 $t=2$`,
        steps: [
          R`++换元++：原式 $=\int_1^2\dfrac{2t}{1+t}\,\mathrm dt$`,
          R`++拆假分式++：$\dfrac{2t}{1+t}=2-\dfrac2{1+t}$`,
          R`++积分代限++：$=\left[2t-2\ln(1+t)\right]_1^2=2-2\ln3+2\ln2$`,
          R`**++下结论++** 原式 $=2+2\ln\dfrac23$`
        ],
        pitfall: R`!!$\mathrm dx$ 忘了换成 $2t\,\mathrm dt$!!；上下限仍写 1 和 4`,
        practice: "教材 例4、例11（p243、p247）、习题5-3 第1(11)–(13)题（p249）；吉米【498】【503】"
      },
      {
        id: "t4", name: "开方后加绝对值，按符号拆区间", level: "期末",
        signal: R`被积函数是 ==$\sqrt{\cdots}$ 且根号里能凑成平方==：$\sqrt{\sin^3x-\sin^5x}$、$\sqrt{1\pm\cos2x}$、$\sqrt{1-\sin2x}$、$\sqrt{\cos x-\cos^3x}$`,
        example: { q: R`计算 $\int_{-\frac\pi2}^{\frac\pi2}\sqrt{\cos x-\cos^3x}\,\mathrm dx$。`, src: "教材 习题5-3 第1(24)题 p249" },
        idea: {
          key: R`==$\sqrt{g^2}=|g|$==，找出 $g$ 在区间上的变号点拆开；对称区间先看奇偶。`,
          how: [
            R`++提因式成平方++：$\cos x-\cos^3x=\cos x\sin^2x$`,
            R`++开方加绝对值++：$\sqrt{\cos x}\,|\sin x|$`,
            R`++用奇偶性或拆区间去绝对值++`,
            R`++凑微分积分++`
          ],
          refs: [
            { src: "教材 p243 注意", text: R`如果忽略 $\cos x$ 在 $\left[\frac\pi2,\pi\right]$ 上非正，而按 $\sqrt{\sin^3x-\sin^5x}=\sin^{\frac32}x\cos x$ 计算，将导致错误.` }
          ]
        },
        think: R`$\sqrt{\cos x\sin^2x}=\sqrt{\cos x}\,|\sin x|$，这是偶函数；在 $\left[0,\frac\pi2\right]$ 上 $|\sin x|=\sin x$。`,
        first: R`$\sqrt{\cos x-\cos^3x}=\sqrt{\cos x}\,|\sin x|$，是偶函数`,
        steps: [
          R`++用偶函数++：原式 $=2\int_0^{\frac\pi2}\sqrt{\cos x}\sin x\,\mathrm dx$（教材 例5 p244）`,
          R`++凑微分++：$=-2\int_0^{\frac\pi2}(\cos x)^{\frac12}\,\mathrm d(\cos x)=-2\left[\dfrac23\cos^{\frac32}x\right]_0^{\frac\pi2}$`,
          R`**++代限++** $=-\dfrac43(0-1)=\dfrac43$`
        ],
        pitfall: R`!!写成 $\sqrt{\cos x}\sin x$!!，它是奇函数，积分得 0，被积函数却恒非负，明显矛盾`,
        practice: "教材 例3（p243）、习题5-3 第1(24)–(26)题（p249）；吉米【461】；武忠祥讲义 题型二 例2（p122）"
      },
      {
        id: "t5", name: "对称区间：拆出奇函数部分", level: "期末",
        signal: R`积分区间 ==$[-a,a]$==，被积函数是若干项之和，其中有奇函数`,
        example: { q: R`计算 $I=\int_{-1}^1\dfrac{2x^2+\sin x}{1+\sqrt{1-x^2}}\,\mathrm dx$。`, src: "武忠祥讲义 第3章 题型二 例1 p121" },
        idea: {
          key: R`==被积函数拆成奇 + 偶==，奇的部分积分为 0，偶的部分化成 $2\int_0^a$。`,
          how: [
            R`++拆项++，逐项判断奇偶`,
            R`++奇函数项为 0++，偶函数项 $=2\int_0^a$`,
            R`++算剩下的积分++：常用分子有理化、几何意义`
          ],
          refs: [
            { src: "教材 p244", text: R`利用例5的结论，常可简化计算偶函数、奇函数在对称于原点的区间上的定积分.` }
          ]
        },
        think: R`$\frac{\sin x}{1+\sqrt{1-x^2}}$ 是奇函数；$\frac{2x^2}{1+\sqrt{1-x^2}}$ 是偶函数，分母有理化：$\frac{x^2}{1+\sqrt{1-x^2}}=1-\sqrt{1-x^2}$。`,
        first: R`$\dfrac{\sin x}{1+\sqrt{1-x^2}}$ 是奇函数，积分为 0；$I=4\int_0^1\dfrac{x^2}{1+\sqrt{1-x^2}}\,\mathrm dx$`,
        steps: [
          R`++奇偶拆分++：$I=\int_{-1}^1\dfrac{2x^2}{1+\sqrt{1-x^2}}\,\mathrm dx+0=4\int_0^1\dfrac{x^2}{1+\sqrt{1-x^2}}\,\mathrm dx$`,
          R`++分母有理化++：$\dfrac{x^2}{1+\sqrt{1-x^2}}=\dfrac{x^2(1-\sqrt{1-x^2})}{1-(1-x^2)}=1-\sqrt{1-x^2}$`,
          R`++几何意义++：$\int_0^1\sqrt{1-x^2}\,\mathrm dx=\dfrac\pi4$`,
          R`**++下结论++** $I=4\left(1-\dfrac\pi4\right)=4-\pi$（武忠祥讲义 p121）`
        ],
        pitfall: R`!!整体不是奇函数就不敢用对称性!!：要逐项拆开看；反过来，区间不对称时不能用`,
        practice: "教材 例5（p244）、习题5-3 第1(19)(21)(22)题（p249）；吉米【469】；武忠祥严选题 第5章 选择4、填空1、3（p38、p40）"
      },
      {
        id: "t6", name: "f(x − a) 型：先换元，再按分段拆", level: "期末",
        signal: R`$f(x)$ 分段给出，求 ==$\int f(x-a)\,\mathrm dx$== 或 $\int f(2x)\,\mathrm dx$ 之类`,
        example: { q: R`设 $f(x)=\begin{cases}\dfrac1{1+\cos x},&-\pi<x<0,\\x\mathrm e^{-x^2},&x\geqslant0,\end{cases}$ 计算 $\int_1^4f(x-2)\,\mathrm dx$。`, src: "教材 第五章第三节 例9 p246–247" },
        idea: {
          key: R`==令 $t=x-a$ 换元换限==，变成 $\int f(t)\,\mathrm dt$，再在 $f$ 的分段点处拆开。`,
          how: [
            R`++换元++：$t=x-a$，$\mathrm dx=\mathrm dt$，换上下限`,
            R`++看新区间跨过哪些分段点++`,
            R`++分段积分++，各段用对应表达式`
          ],
          refs: [
            { src: "教材 p247 例9 解", text: R`设 $x-2=t$，则 $\mathrm dx=\mathrm dt$，且当 $x=1$ 时，$t=-1$；当 $x=4$ 时，$t=2$.` }
          ]
        },
        think: R`$t=x-2$，$x:1\to4$ 变成 $t:-1\to2$，跨过分段点 $t=0$；$\frac1{1+\cos t}=\frac1{2\cos^2\frac t2}$。`,
        first: R`令 $t=x-2$：$\int_1^4f(x-2)\,\mathrm dx=\int_{-1}^2f(t)\,\mathrm dt$`,
        steps: [
          R`++拆区间++：$=\int_{-1}^0\dfrac{\mathrm dt}{1+\cos t}+\int_0^2t\mathrm e^{-t^2}\,\mathrm dt$`,
          R`++第一段++：$\dfrac1{1+\cos t}=\dfrac12\sec^2\dfrac t2$，$\int_{-1}^0=\left[\tan\dfrac t2\right]_{-1}^0=\tan\dfrac12$`,
          R`++第二段++：$\int_0^2t\mathrm e^{-t^2}\,\mathrm dt=\left[-\dfrac12\mathrm e^{-t^2}\right]_0^2=\dfrac12-\dfrac12\mathrm e^{-4}$`,
          R`**++相加++** 原式 $=\tan\dfrac12-\dfrac12\mathrm e^{-4}+\dfrac12$（教材 p247）`
        ],
        pitfall: R`!!不换元，直接把 $x$ 代进 $f$ 的分段条件!!：分段条件是对 $f$ 的自变量 $x-2$ 说的，不是对 $x$`,
        practice: "教材 例9（p246–247）；吉米【495】【462】"
      },
      {
        id: "t7", name: "周期函数：平移区间、按周期数相乘", level: "期末",
        signal: R`被积函数是==周期函数==，积分区间长度是周期的整数倍，或区间位置不方便`,
        example: { q: R`计算 $\int_\pi^{5\pi}(1+\sin^3x)\cos^2x\,\mathrm dx$。`, src: "武忠祥严选题 第5章 填空2 p40（答案 p46）" },
        idea: {
          key: R`==长为 $nT$ 的区间上的积分 $=n\times$ 一个周期上的积分==；一个周期的区间可以随意平移到对称区间，再用奇偶性。`,
          how: [
            R`++找周期++ $T$，数区间里有几个周期`,
            R`++平移++：$\int_a^{a+nT}=n\int_{-\frac T2}^{\frac T2}$（或 $n\int_0^T$）`,
            R`++在对称区间上用奇偶性++，剩下的用华里士公式`
          ],
          refs: [
            { src: "教材 例7 p245–246", text: R`$\int_a^{a+nT}f(x)\,\mathrm dx=n\int_0^Tf(x)\,\mathrm dx\ (n\in\mathbf N)$` }
          ]
        },
        think: R`被积函数周期 $2\pi$，区间长 $4\pi$ 是两个周期；平移到 $[-\pi,\pi]$ 后 $\sin^3x\cos^2x$ 是奇函数。`,
        first: R`被积函数以 $2\pi$ 为周期，区间长 $4\pi$：原式 $=2\int_{-\pi}^\pi(1+\sin^3x)\cos^2x\,\mathrm dx$`,
        steps: [
          R`++周期性++：原式 $=2\int_{-\pi}^\pi(\cos^2x+\sin^3x\cos^2x)\,\mathrm dx$（教材 例7）`,
          R`++奇偶性++：$\sin^3x\cos^2x$ 是奇函数，积分为 0；$\cos^2x$ 偶`,
          R`++华里士++：$2\int_{-\pi}^\pi\cos^2x\,\mathrm dx=2\cdot4\int_0^{\frac\pi2}\cos^2x\,\mathrm dx=8\cdot\dfrac12\cdot\dfrac\pi2$`,
          R`**++下结论++** 原式 $=2\pi$（武忠祥严选题 答案 p46）`
        ],
        pitfall: R`!!把 $\cos^2x$ 的周期 $\pi$ 当成整个被积函数的周期!!：$\sin^3x$ 的周期是 $2\pi$，整体周期是 $2\pi$`,
        practice: "教材 例7（p245–246）、习题5-3 第1(25)(26)题（p249）；武忠祥讲义 题型二 例2、例4（p122–123）；武忠祥严选题 第5章 填空2（p40）"
      },
      {
        id: "t8", name: "华里士公式：sin、cos 的高次幂", level: "期末",
        signal: R`$\sin^nx$、$\cos^nx$（或可化成它们）在 ==$\left[0,\frac\pi2\right]$、$[0,\pi]$、对称区间==上积分`,
        example: { q: R`计算 $\int_{-\frac\pi2}^{\frac\pi2}(x^5+\sin^2x)\cos^4x\,\mathrm dx$。`, src: "武忠祥严选题 第5章 填空1 p40（答案 p46）" },
        idea: {
          key: R`先用==奇偶性、周期性==把区间化成 $\left[0,\frac\pi2\right]$，$\sin^mx\cos^nx$ 用 $\sin^2=1-\cos^2$ 化成单一幂，再套华里士公式。`,
          how: [
            R`++奇偶性去掉奇函数项++`,
            R`++化到 $\left[0,\frac\pi2\right]$++：偶函数 $\int_{-\frac\pi2}^{\frac\pi2}=2\int_0^{\frac\pi2}$`,
            R`++化成单一幂++：$\sin^2x\cos^4x=\cos^4x-\cos^6x$`,
            R`++套公式++：偶数次乘到 $\frac12\cdot\frac\pi2$`
          ],
          refs: [
            { src: "武忠祥讲义 p118 5.利用公式(1)", text: R`$\int_0^{\frac\pi2}\sin^nx\,\mathrm dx=\int_0^{\frac\pi2}\cos^nx\,\mathrm dx=\frac{n-1}n\cdot\frac{n-3}{n-2}\cdots\frac12\cdot\frac\pi2$（$n$ 为偶数）；$\cdots\frac23$（$n$ 为大于 1 的奇数）` }
          ]
        },
        think: R`$x^5\cos^4x$ 是奇函数，积分为 0；$\sin^2x\cos^4x$ 是偶函数，化成 $\cos^4x-\cos^6x$。`,
        first: R`$x^5\cos^4x$ 为奇函数：原式 $=2\int_0^{\frac\pi2}\sin^2x\cos^4x\,\mathrm dx$`,
        steps: [
          R`++化单一幂++：$\sin^2x\cos^4x=\cos^4x-\cos^6x$`,
          R`++华里士公式++：$\int_0^{\frac\pi2}\cos^4x=\dfrac34\cdot\dfrac12\cdot\dfrac\pi2=\dfrac{3\pi}{16}$，$\int_0^{\frac\pi2}\cos^6x=\dfrac56\cdot\dfrac34\cdot\dfrac12\cdot\dfrac\pi2=\dfrac{5\pi}{32}$`,
          R`++相减++：$2\left(\dfrac{3\pi}{16}-\dfrac{5\pi}{32}\right)=2\cdot\dfrac\pi{32}$`,
          R`**++下结论++** 原式 $=\dfrac\pi{16}$（武忠祥严选题 答案 p46）`
        ],
        pitfall: R`!!偶数次忘乘 $\frac\pi2$!!，或奇数次也乘了 $\frac\pi2$；$\int_0^\pi\cos^3x\,\mathrm dx=0$，不能写成 $2\cdot\frac23$`,
        practice: "教材 例12（p248–249）、习题5-3 第1(20)题、第8(12)(13)题（p249–250）；武忠祥讲义 题型二 例3、例4（p122–123）；武忠祥严选题 第5章 填空1（p40）"
      },
      {
        id: "t9", name: "∫₀^π x f(sin x) dx：把 x 换成 π/2", level: "期末",
        signal: R`区间 ==$[0,\pi]$==，被积函数是 ==$x$ 乘一个只含 $\sin x$（或 $\cos^2x$）的函数==`,
        example: { q: R`计算 $\int_0^\pi\dfrac{x\sin x}{1+\cos^2x}\,\mathrm dx$。`, src: "教材 第五章第三节 例6(2) p244–245" },
        idea: {
          key: R`==$\int_0^\pi xf(\sin x)\,\mathrm dx=\frac\pi2\int_0^\pi f(\sin x)\,\mathrm dx$==，去掉 $x$ 后通常能凑微分。`,
          how: [
            R`++核对形式++：除 $x$ 外只含 $\sin x$（$\cos^2x=1-\sin^2x$ 可以）`,
            R`++用公式提出 $\frac\pi2$++（考试中要写出 $x=\pi-t$ 的推导，或引用教材结论）`,
            R`++剩下的积分++凑微分或用华里士公式`
          ],
          refs: [
            { src: "教材 p245", text: R`设 $x=\pi-t$……所以 $\int_0^\pi xf(\sin x)\,\mathrm dx=\frac\pi2\int_0^\pi f(\sin x)\,\mathrm dx$.` }
          ]
        },
        think: R`$\frac{\sin x}{1+\cos^2x}=\frac{\sin x}{2-\sin^2x}$ 只含 $\sin x$；用公式后凑 $\mathrm d(\cos x)$ 得反正切。`,
        first: R`由 $\int_0^\pi xf(\sin x)\,\mathrm dx=\dfrac\pi2\int_0^\pi f(\sin x)\,\mathrm dx$：原式 $=\dfrac\pi2\int_0^\pi\dfrac{\sin x}{1+\cos^2x}\,\mathrm dx$`,
        steps: [
          R`++用公式++：原式 $=\dfrac\pi2\int_0^\pi\dfrac{\sin x}{1+\cos^2x}\,\mathrm dx$（教材 例6(2)）`,
          R`++凑微分++：$=-\dfrac\pi2\int_0^\pi\dfrac{\mathrm d(\cos x)}{1+\cos^2x}=-\dfrac\pi2\left[\arctan(\cos x)\right]_0^\pi$`,
          R`**++代限++** $=-\dfrac\pi2\left(-\dfrac\pi4-\dfrac\pi4\right)=\dfrac{\pi^2}4$（教材 p245）`
        ],
        pitfall: R`!!区间不是 $[0,\pi]$ 或被积函数含单独的 $\cos x$!!时公式不成立；例如 $\int_0^\pi x\cos x\,\mathrm dx=-2$，不等于 $\frac\pi2\int_0^\pi\cos x\,\mathrm dx=0$`,
        practice: "教材 例6（p244–245）、习题5-3 第8(13)题（p250）；武忠祥讲义 题型二 例3（p122）；吉米【508】"
      },
      {
        id: "t10", name: "区间再现：原函数求不出时与原式相加", level: "拔高",
        signal: R`原函数很难求，但把 $x$ 换成 ==$a+b-x$== 后被积函数和原来的"互补"：$\frac{\sin x}{\sin x+\cos x}$、$\frac{\mathrm e^x}{1+\mathrm e^x}$、$\frac1{1+\tan^px}$`,
        example: { q: R`计算 $I=\int_0^{\frac\pi2}\dfrac{\sin x}{\sin x+\cos x}\,\mathrm dx$。`, src: "武忠祥讲义 第3章 题型二 例8 p125" },
        idea: {
          key: R`==令 $x=a+b-t$==（区间不变）得到另一个积分 $J=I$，==$I=\frac12(I+J)$==，相加后被积函数变简单。`,
          how: [
            R`++令 $x=a+b-t$++，换元后上下限交换再翻回来，区间不变`,
            R`++得到 $I=J$++`,
            R`++相加++：$2I=\int_a^b[f(x)+f(a+b-x)]\,\mathrm dx$`,
            R`++算出 $I$++`
          ],
          refs: [
            { src: "武忠祥讲义 p125 例9 注", text: R`这种变量代换的特点是区间不变，一般地，$\int_a^bf(x)\,\mathrm dx\overset{x=a+b-t}{=}\int_a^bf(a+b-t)\,\mathrm dt$. 这种方法通常用在被积函数原函数不易求出的定积分的计算中.` }
          ]
        },
        think: R`$a+b=\frac\pi2$，$x=\frac\pi2-t$ 把 $\sin$ 和 $\cos$ 互换，两式相加分子分母相同。`,
        first: R`令 $x=\dfrac\pi2-t$：$I=\int_0^{\frac\pi2}\dfrac{\cos t}{\sin t+\cos t}\,\mathrm dt$`,
        steps: [
          R`++换元++：$\mathrm dx=-\mathrm dt$，$x:0\to\frac\pi2$ 对应 $t:\frac\pi2\to0$，翻转上下限后 $I=\int_0^{\frac\pi2}\dfrac{\cos t}{\sin t+\cos t}\,\mathrm dt$`,
          R`++两式相加++：$2I=\int_0^{\frac\pi2}\dfrac{\sin x+\cos x}{\sin x+\cos x}\,\mathrm dx=\dfrac\pi2$`,
          R`**++下结论++** $I=\dfrac\pi4$（武忠祥讲义 p125；也可用组合积分法，见 4.4 题型 10）`
        ],
        pitfall: R`换元后!!忘了 $\mathrm dx=-\mathrm dt$ 带来的负号与上下限交换互相抵消!!，多出或少了一个负号`,
        practice: "教材 习题5-3 第2–4题（p249）；武忠祥讲义 题型二 例8、例9 及类似题（p125）；吉米【514】–【516】"
      },
      {
        id: "t11", name: "分部积分：积出的部分先代限", level: "期末",
        signal: R`被积函数是两类函数的乘积（幂 × 指数 / 三角 / 对数 / 反三角），或只有一个对数、反三角函数`,
        example: { q: R`计算 $\int_{\frac1{\mathrm e}}^{\mathrm e}|\ln x|\,\mathrm dx$。`, src: "教材 习题5-3 第8(11)题 p250" },
        idea: {
          key: R`$\int_a^bu\,\mathrm dv=[uv]_a^b-\int_a^bv\,\mathrm du$，==$[uv]_a^b$ 立即代限算成数==；含绝对值的先拆区间。`,
          how: [
            R`++去绝对值++：找零点拆区间`,
            R`++选 $u$、$\mathrm dv$++：对数、反三角作 $u$`,
            R`++分部++，$[uv]_a^b$ 当场代限`,
            R`++算剩下的积分++`
          ],
          refs: [
            { src: "教材 p247", text: R`公式(3-2)叫做定积分的分部积分公式.公式表明原函数已经积出的部分可以先用上、下限代入.` }
          ]
        },
        think: R`$\ln x$ 在 $x=1$ 处变号：$\left[\frac1{\mathrm e},1\right]$ 上为负，$[1,\mathrm e]$ 上为正。$\int\ln x\,\mathrm dx=x\ln x-x$。`,
        first: R`原式 $=-\int_{\frac1{\mathrm e}}^1\ln x\,\mathrm dx+\int_1^{\mathrm e}\ln x\,\mathrm dx$`,
        steps: [
          R`++分部求原函数++：$\int\ln x\,\mathrm dx=x\ln x-\int x\cdot\dfrac1x\,\mathrm dx=x\ln x-x$`,
          R`++第一段++：$-\left[x\ln x-x\right]_{\frac1{\mathrm e}}^1=-\left[(0-1)-\left(-\dfrac1{\mathrm e}-\dfrac1{\mathrm e}\right)\right]=1-\dfrac2{\mathrm e}$`,
          R`++第二段++：$\left[x\ln x-x\right]_1^{\mathrm e}=(\mathrm e-\mathrm e)-(0-1)=1$`,
          R`**++相加++** 原式 $=2-\dfrac2{\mathrm e}$`
        ],
        pitfall: R`$\frac1{\mathrm e}\ln\frac1{\mathrm e}=-\frac1{\mathrm e}$，!!这里的负号最容易丢!!；不拆绝对值直接积得 $\int_{1/\mathrm e}^{\mathrm e}\ln x\,\mathrm dx=\frac2{\mathrm e}$，错`,
        practice: "教材 例10–例11（p247）、习题5-3 第8题（p250）；吉米【518】【520】【522】–【524】"
      },
      {
        id: "t12", name: "被积函数含变限积分：让它作 u 分部", level: "拔高",
        signal: R`被积函数里有 ==$f(x)=\int_a^xg(t)\,\mathrm dt$==（$g$ 的原函数求不出），求 $\int f(x)\,\mathrm dx$ 或 $\int f(x)h(x)\,\mathrm dx$`,
        example: { q: R`计算 $\int_0^1\dfrac{f(x)}{\sqrt x}\,\mathrm dx$，其中 $f(x)=\int_1^x\dfrac{\ln(1+t)}t\,\mathrm dt$。`, src: "武忠祥严选题 第5章 解答5 p43（答案 p46）" },
        idea: {
          key: R`==变限积分作 $u$==，分部后求导把积分号去掉；选 $\mathrm dv$ 的原函数时让 $[uv]$ 在端点为 0（利用 $f(1)=0$ 这类条件）。`,
          how: [
            R`++令 $u=f(x)$++，$\mathrm du=g(x)\,\mathrm dx$`,
            R`++选 $v$++：使 $[uv]_a^b$ 好算，常利用变限积分在下限处为 0`,
            R`++分部++后剩下普通积分，用换元、分部算出`
          ],
          refs: [
            { src: "武忠祥讲义 p123 例6 方法二", text: R`$\int_0^\pi f(x)\,\mathrm dx=\int_0^\pi f(x)\,\mathrm d(x-\pi)=(x-\pi)f(x)\Big|_0^\pi-\int_0^\pi\frac{(x-\pi)\sin x}{\pi-x}\,\mathrm dx$` }
          ]
        },
        think: R`$f(1)=0$，$\frac{\mathrm dx}{\sqrt x}=\mathrm d(2\sqrt x)$，分部后端点项：$x=1$ 处 $f(1)=0$，$x=0$ 处 $2\sqrt x\to0$。`,
        first: R`$\int_0^1\dfrac{f(x)}{\sqrt x}\,\mathrm dx=\int_0^1f(x)\,\mathrm d(2\sqrt x)=\left[2\sqrt xf(x)\right]_0^1-\int_0^12\sqrt x\cdot\dfrac{\ln(1+x)}x\,\mathrm dx$`,
        steps: [
          R`++端点项为 0++：$f(1)=\int_1^1=0$，$x=0$ 时 $2\sqrt x=0$，所以原式 $=-2\int_0^1\dfrac{\ln(1+x)}{\sqrt x}\,\mathrm dx$`,
          R`++再分部++：$\int_0^1\ln(1+x)\,\mathrm d(2\sqrt x)=\left[2\sqrt x\ln(1+x)\right]_0^1-\int_0^1\dfrac{2\sqrt x}{1+x}\,\mathrm dx=2\ln2-2\int_0^1\dfrac{\sqrt x}{1+x}\,\mathrm dx$`,
          R`++根式代换++：$\sqrt x=t$，$\int_0^1\dfrac{\sqrt x}{1+x}\,\mathrm dx=\int_0^1\dfrac{2t^2}{1+t^2}\,\mathrm dt=2\left(1-\dfrac\pi4\right)$`,
          R`++回代++：$\int_0^1\dfrac{\ln(1+x)}{\sqrt x}\,\mathrm dx=2\ln2-4+\pi$`,
          R`**++下结论++** 原式 $=-2(2\ln2-4+\pi)=8-2\pi-4\ln2$（武忠祥严选题 答案 p46）`
        ],
        pitfall: R`!!$f'(x)$ 写成 $\frac{\ln(1+t)}t$!!（没把 $t$ 换成 $x$）；端点项没逐个检查是否为 0`,
        practice: "武忠祥讲义 题型二 例6、例11 及类似题（p123、p125–126）；吉米【521】；武忠祥严选题 第5章 解答5（p43）"
      }
    ],

    pitfalls: [
      { id: "e1", wrong: R`$\int_0^1x\sqrt{1-x^2}\,\mathrm dx$，令 $t=1-x^2$，$\mathrm dt=-2x\,\mathrm dx$，原式 $=-\dfrac12\int_0^1\sqrt t\,\mathrm dt=-\dfrac13$`, why: R`换了变量没换限：$x=0$ 对应 $t=1$，$x=1$ 对应 $t=0$；被积函数非负，结果却是负数`, right: R`$=-\dfrac12\int_1^0\sqrt t\,\mathrm dt=\dfrac12\int_0^1\sqrt t\,\mathrm dt=\dfrac13$（换元必换限，教材 p242）`, test: R`$\int_0^{\frac\pi2}\cos^5x\sin x\,\mathrm dx$ 令 $t=\cos x$ 后写成什么？`, ans: R`$-\int_1^0t^5\,\mathrm dt=\dfrac16$（教材 例2 p243）`, link: "题型 1、知识点 2" },
      { id: "e2", wrong: R`$\int_0^\pi\sqrt{\sin^3x-\sin^5x}\,\mathrm dx=\int_0^\pi\sin^{\frac32}x\cos x\,\mathrm dx=0$`, why: R`$\sqrt{\cos^2x}=|\cos x|$，$\cos x$ 在 $\left[\frac\pi2,\pi\right]$ 上非正；被积函数非负，结果不可能为 0`, right: R`按 $|\cos x|$ 在 $\frac\pi2$ 处拆开，结果 $\frac45$（教材 例3 p243）`, test: R`$\int_0^\pi\sqrt{1+\cos2x}\,\mathrm dx=$？`, ans: R`$\sqrt2\int_0^\pi|\cos x|\,\mathrm dx=2\sqrt2$`, link: "题型 4、知识点 3" },
      { id: "e3", wrong: R`$\int_0^1x\mathrm e^{x^2}\,\mathrm dx=0$，因为 $x\mathrm e^{x^2}$ 是奇函数`, why: R`奇函数积分为 0 只在对称区间 $[-a,a]$ 上成立`, right: R`$\int_0^1x\mathrm e^{x^2}\,\mathrm dx=\left[\frac12\mathrm e^{x^2}\right]_0^1=\dfrac{\mathrm e-1}2$；$\int_{-1}^1x\mathrm e^{x^2}\,\mathrm dx$ 才等于 0（总纲 易错3）`, test: R`$\int_{-1}^2x^3\,\mathrm dx$ 能直接说是 0 吗？`, ans: R`不能；$=\int_1^2x^3\,\mathrm dx=\dfrac{15}4$（$[-1,1]$ 部分为 0）`, link: "题型 5、知识点 4" },
      { id: "e4", wrong: R`$I=\int_{-1}^1\dfrac{\mathrm dx}{1+x^2}$，令 $x=\dfrac1t$，得 $I=\int_{-1}^1\dfrac{-\frac1{t^2}}{1+\frac1{t^2}}\,\mathrm dt=-I$，所以 $I=0$`, why: R`$x=\frac1t$ 在 $t=0$ 处无定义，不是 $[-1,1]$ 上有连续导数的函数，不满足换元定理条件；被积函数恒正，$I$ 不可能为 0`, right: R`直接 $I=[\arctan x]_{-1}^1=\dfrac\pi2$；换元前检查 $\varphi$ 在整个 $t$ 区间上连续可导（教材 p241 定理条件）`, test: R`$\int_{-1}^1\dfrac{\mathrm dx}{1+x^2}$ 用 $t=\frac1x$ 换元，在哪个点出问题？`, ans: R`$x=0$（$t$ 要经过无穷）`, link: "知识点 1" },
      { id: "e5", wrong: R`$\int_0^\pi\cos^3x\,\mathrm dx=2\int_0^{\frac\pi2}\cos^3x\,\mathrm dx=2\cdot\dfrac23=\dfrac43$`, why: R`$\cos x$ 关于 $x=\frac\pi2$ 是奇对称的（$\cos(\pi-x)=-\cos x$），奇数次幂在 $[0,\pi]$ 上正负抵消；"$\int_0^\pi=2\int_0^{\frac\pi2}$"只对 $\sin^nx$ 和 $\cos$ 的偶数次成立`, right: R`$\int_0^\pi\cos^3x\,\mathrm dx=0$；$\int_0^\pi\sin^3x\,\mathrm dx=2\cdot\frac23=\frac43$（武忠祥讲义 题型二 例3、例4 p122–123）`, test: R`$\int_0^\pi\cos^2x\,\mathrm dx$ 与 $\int_0^\pi\cos^5x\,\mathrm dx$ 各是多少？`, ans: R`$\dfrac\pi2$；0`, link: "题型 8、知识点 9" },
      { id: "e6", wrong: R`$f(x)=\begin{cases}x,&x<0\\x^2,&x\geqslant0\end{cases}$，$\int_0^2f(x-1)\,\mathrm dx=\int_0^2(x-1)^2\,\mathrm dx$（因为 $x\geqslant0$）`, why: R`分段条件是对 $f$ 的自变量 $x-1$ 说的：$x\in[0,1)$ 时 $x-1<0$，应取第一段`, right: R`令 $t=x-1$：$\int_{-1}^1f(t)\,\mathrm dt=\int_{-1}^0t\,\mathrm dt+\int_0^1t^2\,\mathrm dt=-\dfrac12+\dfrac13=-\dfrac16$（总纲 易错2；教材 例9）`, test: R`同一个 $f$，$\int_1^3f(x-2)\,\mathrm dx=$？`, ans: R`$\int_{-1}^1f(t)\,\mathrm dt=-\dfrac16$`, link: "题型 6" }
    ]
  });
})();
