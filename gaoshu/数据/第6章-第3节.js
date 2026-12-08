/*
类型: 题型
标题: 高等数学 第6章 第3节 定积分在物理学上的应用 —— 知识点和题型梳理
科目: 高等数学
写入者: 高等数学科目项目
创建日期: 2026-12-08
更新日期: 2026-12-08
状态: 完成

页码一律是印刷页，转换稿页码标记在每页末尾（标记前面的内容属于该页）。
教材 = 同济第八版上册（6.3 在 p283–288：变力做功、例1 p283，例2 p284，例3、水压力、例4 p285，引力、例5 p286，
例5 结果 p286，习题6-3 p287–288）。
武忠祥讲义 = 第3章第四节（物理应用 p144；题型二 例1、例2 p147，例3、例4 p148）。
武忠祥严选题 = 第6章 选择5 p48，解答5、6 p51–52（答案 p52）。
张宇30讲 = 第12讲 物理应用（做功 p296，抽水 p297，静水压力、引力 p298，质心 p299–300，习题 p302–303）。
吉米 = 第6章 §2【631】–【639】（只写题号，以纸质书为准）。
复习总纲：物理应用期末可跳；题型都出自教材例题习题，按规则标「期末」，质心标「拔高」。计算用 sympy 验算过（/home/user/verify/6.py）。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "6.3",
    chapter: 6,
    title: "定积分在物理学上的应用",
    pages: "教材 p283–288",
    sources: [
      "教材 第六章第三节 p283–288",
      "武忠祥讲义 第3章第四节 物理应用 p144，题型二 例1–例4 p147–148",
      "武忠祥严选题 第6章 选择5（p48），解答5、6（p51–52）",
      "张宇30讲 第12讲 物理应用 p295–303",
      "吉米 第6章 §2【631】–【639】"
    ],
    updated: "2026-12-08",

    framework: {
      main: R`物理应用还是元素法，只是==先建坐标系==，再在小段 $[x,x+\mathrm dx]$ 上把"变的量当成不变"：==做功 $\mathrm dW=F(x)\,\mathrm dx$；抽水是每一薄层水的重力 × 提升距离；水压力是压强 $\rho gx$ × 小条面积；引力是质点间引力公式，再按分量积分==。最容易错的是==距离、深度用错变量==和==引力直接积大小==。期末这一节可以跳，会列式就够。`,
      nodes: [
        { id: "SYS", go: "p1", col: 0, row: 0, kind: "build", label: "建坐标系", sub: "原点放在水面或棒的中点" },
        { id: "WORK", go: "p1", col: 1, row: 0, kind: "func", label: "变力做功", sub: R`$\mathrm dW=F(x)\,\mathrm dx$` },
        { id: "PUMP", go: "p2", col: 2, row: 0, kind: "func", label: "抽水做功", sub: R`$\rho g\,A(x)\,x\,\mathrm dx$` },
        { id: "PRESS", go: "p3", col: 1, row: 1, kind: "func", label: "水压力", sub: R`$\rho g\,x\,\cdot$ 宽 $\cdot\,\mathrm dx$` },
        { id: "GRAV", go: "p4", col: 0, row: 1, kind: "func", label: "引力", sub: "分量分别积分" },
        { id: "MASS", go: "p5", col: 2, row: 1, kind: "map", label: "质心、形心", sub: R`$\bar x=\frac{\int x\rho\,\mathrm dx}{\int\rho\,\mathrm dx}$` }
      ],
      edges: [
        { from: "SYS", to: "WORK", label: "力随位置变" },
        { from: "WORK", to: "PUMP", label: "力是重力" },
        { from: "SYS", to: "GRAV", label: "方向在变" },
        { from: "WORK", to: "PRESS", label: "换成压强×面积" },
        { from: "PRESS", to: "MASS", label: "同样按 x 加权" }
      ],
      keys: [
        { q: R`变力做功的元素？`, a: R`物体在变力 $F(x)$ 作用下沿 $x$ 轴从 $a$ 移到 $b$：==$\mathrm dW=F(x)\,\mathrm dx$，$W=\int_a^bF(x)\,\mathrm dx$==（教材 p283）。` },
        { q: R`抽水做功怎么列式？`, a: R`以==水面（或池口）为原点、向下为 $x$ 轴==，深 $x$ 处厚 $\mathrm dx$ 的一层水重 $\rho g A(x)\,\mathrm dx$，要提升的距离是 $x$（到池口），==$\mathrm dW=\rho g\,x\,A(x)\,\mathrm dx$==（教材 例3 p285；张宇30讲 p297）。` },
        { q: R`水压力怎么列式？`, a: R`压强随深度变：深 $x$ 处压强 ==$p=\rho g x$==；水平小条宽 $l(x)$、高 $\mathrm dx$，==$\mathrm dP=\rho g\,x\,l(x)\,\mathrm dx$==（教材 p285）。` },
        { q: R`引力怎么算？`, a: R`小段 $\mathrm dy$ 质量 $\mu\,\mathrm dy$，对质点的引力大小 $G\frac{m\mu\,\mathrm dy}{r^2}$；==方向随位置变，必须分解成 $x$、$y$ 分量分别积分==，对称的分量为 0（教材 例5 p286）。` }
      ]
    },

    points: [
      {
        group: "一、做功",
        items: [
          {
            id: "p1", kind: "方法", name: "变力沿直线做功", page: "教材 p283，例1 p283，例2 p284；张宇30讲 p296",
            body: R`物体在与运动方向一致的变力 $F(x)$ 作用下从 $x=a$ 移到 $x=b$：$$W=\int_a^bF(x)\,\mathrm dx.$$常见的力：弹簧 $F=kx$；点电荷 $F=k\frac{q}{r^2}$；等温气体压力 $F=pS=\frac kx$（$pV=k$）。`,
            notes: [
              R`教材例1：电荷从 $r=a$ 移到 $r=b$ 做功 $kq\left(\frac1a-\frac1b\right)$；移到无穷远就是电位`,
              R`题目常给"阻力与深度成正比""每次做功相等"，==按等功列方程==（张宇30讲 例12.1 p296）`
            ],
            quiz: R`弹簧拉伸 $0\to s$，力 $F=ks$，做功多少？`
          },
          {
            id: "p2", kind: "方法", name: "抽水做功", page: "教材 例3 p285；张宇30讲 p297",
            body: R`把容器里的水抽到顶部：以==顶部为原点、竖直向下为 $x$ 轴==。深 $x$ 处厚 $\mathrm dx$ 的薄层体积 $A(x)\,\mathrm dx$，重 $\rho gA(x)\,\mathrm dx$，提升距离 $x$：$$W=\int_0^H\rho g\,x\,A(x)\,\mathrm dx.$$`,
            notes: [
              R`抽到高出顶部 $c$ 处时，距离改为 $x+c$`,
              R`$A(x)$ 是深 $x$ 处的==水平截面面积==：圆柱 $\pi r^2$；圆锥、球要写成 $x$ 的函数`,
              R`教材例3 圆柱桶高 5 m、半径 3 m：$W=\rho g\cdot9\pi\int_0^5x\,\mathrm dx=112.5\pi\rho g\approx3462\,\mathrm{kJ}$`
            ],
            quiz: R`倒圆锥池深 $H$、口半径 $R$，深 $x$ 处截面面积是多少？`
          }
        ]
      },
      {
        group: "二、水压力和引力",
        items: [
          {
            id: "p3", kind: "方法", name: "水压力", page: "教材 p285，例4 p285",
            body: R`水深 $h$ 处压强 $p=\rho gh$（各方向相同）。竖直放置的平板：以==水面为原点、向下为 $x$ 轴==，深 $x$ 处板宽 $l(x)$，$$P=\int_a^b\rho g\,x\,l(x)\,\mathrm dx.$$`,
            notes: [
              R`压强随深度变，!!不能用"压强 × 面积"一步算!!；只有水平放置的板才可以`,
              R`教材例4：半桶水，端面受压力 $P=2\rho g\int_0^Rx\sqrt{R^2-x^2}\,\mathrm dx=\frac23\rho gR^3$`
            ],
            quiz: R`等腰梯形闸门，上底 10 m 与水面齐、下底 6 m、高 20 m，深 $x$ 处的宽 $l(x)$ 是多少？`
          },
          {
            id: "p4", kind: "方法", name: "引力", page: "教材 p286，例5 p286",
            body: R`质量 $m_1$、$m_2$ 相距 $r$ 的两质点引力 $F=G\frac{m_1m_2}{r^2}$。细棒对质点的引力：取小段 $\mathrm dy$（质量 $\mu\,\mathrm dy$），写出引力元素的==大小和方向==，==分解为分量后分别积分==。教材例5：长 $l$ 的均匀棒对中垂线上距离 $a$ 的质点，$$F_x=-\frac{2Gm\mu l}{a\sqrt{4a^2+l^2}},\quad F_y=0.$$`,
            notes: [
              R`分量 = 大小 × 方向余弦：$\mathrm dF_x=-G\frac{m\mu\,\mathrm dy}{a^2+y^2}\cdot\frac{a}{\sqrt{a^2+y^2}}$`,
              R`$l\to\infty$ 时引力大小 $\frac{2Gm\mu}a$`,
              R`质点在棒的延长线上时方向不变，可以直接积大小（武忠祥严选题 选择5 p48）`
            ],
            quiz: R`为什么不能直接积 $\int G\frac{m\mu}{a^2+y^2}\,\mathrm dy$ 当作引力大小？`
          }
        ]
      },
      {
        group: "三、质心和形心",
        items: [
          {
            id: "p5", kind: "公式", name: "细棒的质心、平面图形的形心", page: "武忠祥讲义 p144、题型二 例4 p148；张宇30讲 p299",
            body: R`线密度 $\rho(x)$ 的细棒占 $[a,b]$：$$\bar x=\frac{\int_a^bx\rho(x)\,\mathrm dx}{\int_a^b\rho(x)\,\mathrm dx}.$$曲边梯形 $0\leqslant y\leqslant f(x)$ 的形心：$\bar x=\dfrac{\int_a^bxf(x)\,\mathrm dx}{\int_a^bf(x)\,\mathrm dx}$，$\bar y=\dfrac{\frac12\int_a^bf^2(x)\,\mathrm dx}{\int_a^bf(x)\,\mathrm dx}$。`,
            notes: [
              R`教材正文不讲，考研数一、数二要求`,
              R`古鲁金定理：平面图形绕不穿过它的轴旋转，体积 = 面积 × 形心走过的圆周长（张宇30讲 p300）`
            ],
            quiz: R`线密度 $\rho=-x^2+2x+1$ 的棒在 $[0,1]$ 上，质心坐标是多少？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", name: "变力做功：按等功列方程", level: "期末",
        signal: R`力随位置变化（弹簧、阻力与深度成正比、电场力），问功，或"每次做功相等"问位置`,
        example: { q: R`用铁锤将一铁钉击入木板，设木板对铁钉的阻力与铁钉击入木板的深度成正比。在击第一次时，将铁钉击入木板 1 cm。如果铁锤每次锤击铁钉所做的功相等，问锤击第二次时，铁钉又击入多少？`, src: "教材 习题6-3 第5题 p287；张宇30讲 例12.1 p296" },
        idea: {
          key: R`阻力 $F=kx$，做功 ==$W=\int kx\,\mathrm dx$==；两次功相等，列出关于第二次深度的方程。`,
          how: [
            R`++写力++ $F(x)=kx$（$x$ 为已击入深度）`,
            R`++写功++：第一次 $\int_0^1kx\,\mathrm dx$，第二次 $\int_1^hkx\,\mathrm dx$`,
            R`++列方程++ 两者相等，解 $h$`
          ],
          refs: [
            { src: "教材 p283", text: R`如果物体在运动过程中所受到的力是变化的，这就会遇到变力对物体做功的问题.` }
          ]
        },
        think: R`第一次功 $\frac k2$，第二次从 1 打到 $h$。`,
        first: R`$\int_0^1kx\,\mathrm dx=\dfrac k2$`,
        steps: [
          R`++第二次++：$\int_1^hkx\,\mathrm dx=\dfrac k2(h^2-1)$`,
          R`++列方程++：$\dfrac k2(h^2-1)=\dfrac k2$，$h=\sqrt2$`,
          R`**++下结论++** 第二次又击入 $(\sqrt2-1)\,\mathrm{cm}$`
        ],
        pitfall: R`答成 $\sqrt2$ cm，!!问的是"又击入多少"，要减去第一次的 1 cm!!`,
        practice: "教材 例1、例2（p283–284）、习题6-3 第1–4题（p287）；武忠祥讲义 题型二 例3（p148）；吉米【631】–【635】"
      },
      {
        id: "t2", name: "抽水做功", level: "期末",
        signal: R`把容器里的水==抽到顶部或高处==，问做多少功`,
        example: { q: R`一圆柱形的贮水桶高为 5 m，底圆半径为 3 m，桶内盛满了水。试问要把桶内的水全部吸出需做多少功？`, src: "教材 例3 p285" },
        idea: {
          key: R`以桶口为原点向下建 $x$ 轴，==一层水的重力 × 这层水被提升的距离 $x$==。`,
          how: [
            R`++建系++：原点在桶口，向下为正`,
            R`++写薄层++：深 $x$ 处厚 $\mathrm dx$，重 $\rho g\,A(x)\,\mathrm dx$`,
            R`++写功元素++ $\mathrm dW=\rho g\,x\,A(x)\,\mathrm dx$，积分`
          ],
          refs: [
            { src: "张宇30讲 p297", text: R`功的微元 $\mathrm dW=\rho gxA(x)\,\mathrm dx$ 为位于 $x$ 处厚度为 $\mathrm dx$，水平截面面积为 $A(x)$ 的一层水被抽出（路程为 $x$）所做的功.` }
          ]
        },
        think: R`截面处处是半径 3 的圆，$A(x)=9\pi$。`,
        first: R`$\mathrm dW=\rho g\cdot9\pi x\,\mathrm dx$（$\rho=10^3\,\mathrm{kg/m^3}$，$g=9.8\,\mathrm{m/s^2}$）`,
        steps: [
          R`++积分++：$W=9\pi\rho g\int_0^5x\,\mathrm dx=\dfrac{225}2\pi\rho g$`,
          R`++代数值++：$112.5\times3.14\times9.8\,\mathrm{kN\cdot m}$`,
          R`**++下结论++** $W\approx3462\,\mathrm{kJ}$`
        ],
        pitfall: R`以桶底为原点向上建系时，!!提升距离是 $5-x$ 不是 $x$!!`,
        practice: "教材 习题6-3 第6题（p287）；武忠祥讲义 题型二 例2（p147）；武忠祥严选题 解答6（p52）；张宇30讲 例12.2（p297）"
      },
      {
        id: "t3", name: "水压力", level: "期末",
        signal: R`平板（闸门、端面）==竖直==放在水中，问一侧所受压力`,
        example: { q: R`一个横放着的圆柱形水桶，桶内盛有半桶水。设桶的底半径为 $R$，水的密度为 $\rho$，计算桶的一个端面上所受的压力。`, src: "教材 例4 p285" },
        idea: {
          key: R`以水面为原点向下建 $x$ 轴，深 $x$ 处==水平小条==压强 $\rho gx$，面积 = 宽 × $\mathrm dx$。`,
          how: [
            R`++建系++：原点在水面与端面圆心，向下为正`,
            R`++写宽++：深 $x$ 处端面的宽 $2\sqrt{R^2-x^2}$`,
            R`++写元素++ $\mathrm dP=\rho g\,x\cdot2\sqrt{R^2-x^2}\,\mathrm dx$，积分`
          ],
          refs: [
            { src: "教材 p285", text: R`从物理学知道，在水深为 $h$ 处的压强为 $p=\rho gh$` }
          ]
        },
        think: R`半桶水，水面过圆心，$x\in[0,R]$。`,
        first: R`$P=\int_0^R2\rho g\,x\sqrt{R^2-x^2}\,\mathrm dx$`,
        steps: [
          R`++凑微分++：$x\sqrt{R^2-x^2}\,\mathrm dx=-\dfrac12\sqrt{R^2-x^2}\,\mathrm d(R^2-x^2)$`,
          R`++积分++：$P=2\rho g\left[-\dfrac13(R^2-x^2)^{3/2}\right]_0^R=2\rho g\cdot\dfrac{R^3}3$`,
          R`**++下结论++** $P=\dfrac23\rho gR^3$`
        ],
        pitfall: R`用"压强 × 面积"$=\rho g\cdot\frac R2\cdot\frac{\pi R^2}2$ 一步算，!!压强随深度变，不能用平均深度乘面积!!（形心深度法要另外证明，期末不要用）`,
        practice: "教材 习题6-3 第7–9题（p287）；武忠祥讲义 题型二 例1（p147）；武忠祥严选题 解答5（p51）；张宇30讲 例12.3（p298）"
      },
      {
        id: "t4", name: "细棒对质点的引力", level: "期末",
        signal: R`细棒（或圆弧）对一个质点的引力`,
        example: { q: R`设有一长度为 $l$、线密度为 $\mu$ 的均匀细直棒，在其中垂线上距棒 $a$ 单位处有一质量为 $m$ 的质点 $M$。试计算该棒对质点 $M$ 的引力。`, src: "教材 例5 p286" },
        idea: {
          key: R`棒放在 $y$ 轴上、中点为原点，质点在 $(a,0)$；引力元素==分解成水平、竖直分量==，竖直分量由对称性为 0。`,
          how: [
            R`++建系++`,
            R`++写元素大小++ $\mathrm dF=G\frac{m\mu\,\mathrm dy}{a^2+y^2}$`,
            R`++乘方向余弦++ $\mathrm dF_x=-\mathrm dF\cdot\frac a{\sqrt{a^2+y^2}}$`,
            R`++积分++，对称分量为 0`
          ],
          refs: [
            { src: "教材 p286", text: R`由对称性知，引力在铅直方向分力为 $F_y=0$.` }
          ]
        },
        think: R`$\int\frac{\mathrm dy}{(a^2+y^2)^{3/2}}$ 用 $y=a\tan t$，得 $\frac{y}{a^2\sqrt{a^2+y^2}}$。`,
        first: R`$F_x=-Gam\mu\int_{-l/2}^{l/2}\dfrac{\mathrm dy}{(a^2+y^2)^{3/2}}$`,
        steps: [
          R`++原函数++：$\int\dfrac{\mathrm dy}{(a^2+y^2)^{3/2}}=\dfrac{y}{a^2\sqrt{a^2+y^2}}$`,
          R`++代限++：$\left[\dfrac{y}{a^2\sqrt{a^2+y^2}}\right]_{-l/2}^{l/2}=\dfrac{2l}{a^2\sqrt{4a^2+l^2}}$`,
          R`**++下结论++** $F_x=-\dfrac{2Gm\mu l}{a\sqrt{4a^2+l^2}}$，$F_y=0$（负号表示指向棒）`
        ],
        pitfall: R`!!直接积引力大小 $\int G\frac{m\mu}{a^2+y^2}\,\mathrm dy$!!，各小段引力方向不同，大小不能直接相加`,
        practice: "教材 习题6-3 第10、11题（p287–288）；武忠祥严选题 选择5（p48）；吉米【636】–【638】"
      },
      {
        id: "t5", name: "细棒的质心", level: "拔高",
        signal: R`给出线密度 $\rho(x)$，问质心坐标`,
        example: { q: R`一根长为 1 的细棒位于 $x$ 轴的区间 $[0,1]$ 上，若其线密度 $\rho=-x^2+2x+1$，则该细棒的质心坐标 $\bar x=$ ____。`, src: "武忠祥讲义 题型二 例4 p148" },
        idea: {
          key: R`==质心 = 静力矩 ÷ 质量==：$\bar x=\int x\rho\,\mathrm dx\big/\int\rho\,\mathrm dx$。`,
          how: [
            R`++算质量++ $\int_0^1\rho\,\mathrm dx$`,
            R`++算静力矩++ $\int_0^1x\rho\,\mathrm dx$`,
            R`++相除++`
          ],
          refs: [
            { src: "武忠祥讲义 p148", text: R`$\bar x=\frac{\int_0^1x\rho(x)\,\mathrm dx}{\int_0^1\rho(x)\,\mathrm dx}$` }
          ]
        },
        think: R`两个都是多项式积分。`,
        first: R`$\int_0^1(-x^2+2x+1)\,\mathrm dx=-\dfrac13+1+1=\dfrac53$`,
        steps: [
          R`++静力矩++：$\int_0^1(-x^3+2x^2+x)\,\mathrm dx=-\dfrac14+\dfrac23+\dfrac12=\dfrac{11}{12}$`,
          R`**++下结论++** $\bar x=\dfrac{11}{12}\Big/\dfrac53=\dfrac{11}{20}$`
        ],
        pitfall: R`!!忘了除以总质量!!，直接把静力矩当质心`,
        practice: "张宇30讲 质心公式和例题（p299–300）"
      }
    ],

    pitfalls: [
      { id: "e1", wrong: R`以池底为原点向上建 $x$ 轴，抽水功 $=\int_0^H\rho g\,x\,A(x)\,\mathrm dx$`, why: R`原点在池底时，高度 $x$ 处的水要提升到池口，距离是 $H-x$ 不是 $x$`, right: R`要么原点放池口向下（距离 $x$），要么原点在池底、距离写 $H-x$（教材 例3 p285）`, test: R`原点在桶底、向上为正，圆柱桶（高 5、半径 3）的功元素是什么？`, ans: R`$\mathrm dW=9\pi\rho g(5-x)\,\mathrm dx$，积分结果相同`, link: "题型 2、知识点 2" },
      { id: "e2", wrong: R`竖直闸门的压力 = $\rho g\cdot$（最大深度）$\cdot$ 面积`, why: R`压强随深度线性增加，各处不同`, right: R`取水平小条，$\mathrm dP=\rho g\,x\,l(x)\,\mathrm dx$ 再积分（教材 p285）`, test: R`宽 $b$、高 $h$ 的矩形闸门顶边与水面齐，压力是多少？`, ans: R`$\int_0^h\rho g\,x\,b\,\mathrm dx=\frac12\rho gbh^2$`, link: "题型 3、知识点 3" },
      { id: "e3", wrong: R`细棒对中垂线上质点的引力 $=\int_{-l/2}^{l/2}G\frac{m\mu}{a^2+y^2}\,\mathrm dy$`, why: R`力是向量，各小段引力方向不同，大小不能直接相加`, right: R`分解成分量：$F_x=-\int G\frac{am\mu}{(a^2+y^2)^{3/2}}\,\mathrm dy$，$F_y=0$（教材 例5 p286）`, test: R`质点在棒的延长线上，可以直接积大小吗？`, ans: R`可以，各小段引力方向相同`, link: "题型 4、知识点 4" }
    ]
  });
})();
