/*
类型: 题型
标题: 高等数学 第7章 第10节 常系数线性微分方程组解法举例 —— 知识点和题型梳理
科目: 高等数学
写入者: 高等数学科目项目
创建日期: 2026-12-08
更新日期: 2026-12-08
状态: 完成

页码一律是印刷页，转换稿页码标记在每页末尾（标记前面的内容属于该页）。
教材 = 同济第八版上册（*7.10 在 p349–352：定义和第一、二步 p349，第三步和例1 p350，D 记号和例2 p350–351，行列式与阶数 p352，习题7-10 p352）。
武忠祥讲义、张宇30讲均未讲微分方程组（已搜转换稿）。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "7.10",
    chapter: 7,
    title: "常系数线性微分方程组解法举例",
    pages: "教材 p349–352",
    sources: [
      "教材 第七章第十节 p349–352（教材标 *）",
      "武忠祥讲义、张宇30讲：未讲"
    ],
    updated: "2026-12-08",

    framework: {
      main: R`每个方程都是常系数线性方程的方程组叫常系数线性微分方程组。解法是==消元==：像解代数方程组一样==消去一个未知函数==，得到另一个未知函数的高阶常系数方程，解出后==代回原方程组（不再积分）==求其余未知函数。`,
      nodes: [
        { id: "SYS", go: "p1", col: 0, row: 0, kind: "func", label: "方程组", sub: R`$y'=3y-2z$，$z'=2y-z$` },
        { id: "ELIM", go: "p2", col: 1, row: 0, kind: "build", label: "消元", sub: R`用 D 记号，像代数方程组` },
        { id: "HIGH", go: "p2", col: 2, row: 0, kind: "build", label: "高阶常系数方程", sub: "按 7.7、7.8 求解" },
        { id: "BACK", go: "p3", col: 2, row: 1, kind: "prop", label: "代回求另一个", sub: "不再积分" }
      ],
      edges: [
        { from: "SYS", to: "ELIM", label: "第一步" },
        { from: "ELIM", to: "HIGH", label: "第二步" },
        { from: "HIGH", to: "BACK", label: "第三步" }
      ],
      keys: [
        { q: "解常系数线性微分方程组的三步？", a: R`①==消去一些未知函数==，得到只含一个未知函数的高阶常系数线性方程；②解这个方程；③==代入原方程组求其余未知函数，一般不必积分==（教材 p349–350）。` },
        { q: "通解里有几个任意常数？", a: R`等于"系数行列式"关于 D 的次数，即方程组的阶数（教材 p352）。` }
      ]
    },

    points: [
      {
        group: "一、概念和解法",
        items: [
          {
            id: "p1", kind: "定义", name: "常系数线性微分方程组", page: "教材 p349",
            body: R`几个微分方程联立起来，共同确定几个具有同一自变量的函数，叫==微分方程组==；其中每个方程都是常系数线性微分方程时，叫==常系数线性微分方程组==。`,
            notes: [
              R`例：$\begin{cases}y'=3y-2z\\z'=2y-z\end{cases}$，两个未知函数 $y(x),z(x)$`,
              R`教材标 *，期末不考微分方程，了解即可`
            ],
            quiz: R`$\begin{cases}x'=y\\y'=-x\end{cases}$ 是常系数线性微分方程组吗？`
          },
          {
            id: "p2", kind: "方法", name: "消元法与 D 记号", page: "教材 p349–351",
            body: R`记 $\mathrm D=\frac{\mathrm d}{\mathrm dt}$，方程组写成 D 的"代数方程组"，例如$$\begin{cases}(\mathrm D^2-1)x+\mathrm Dy=\mathrm e^t\\\mathrm Dx+(\mathrm D^2+1)y=0\end{cases}$$可以==像解代数方程组那样消去一个未知数==，得到一个未知函数的高阶常系数线性方程。`,
            notes: [
              R`简单情形直接从一个方程解出 $y$（如 $y=\frac12(z'+z)$），求导后代入另一个`,
              R`D 的多项式可以相乘、交换次序（常系数），所以能像代数式一样消元`
            ],
            quiz: R`由 $z'=2y-z$ 解出 $y$ 等于什么？`
          },
          {
            id: "p3", kind: "注意", name: "代回求另一个未知函数", page: "教材 p350–352",
            body: R`求出一个未知函数后，==代入原方程组==求另一个，==一般不再积分==；积分会多出新的任意常数，而两个函数中的常数之间有确定关系。通解中任意常数的个数 = ==系数行列式关于 D 的次数==。`,
            notes: [
              R`求另一个也不宜再用行列式（克拉默法则），否则要另外说明两组常数的关系（教材 p352）`,
              R`教材例 2 的系数行列式是 $\mathrm D^4-\mathrm D^2-1$，四次，通解恰含四个任意常数`
            ],
            quiz: R`为什么求另一个未知函数时不再积分？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", name: "消元法求方程组的通解", level: "期末",
        signal: "两个未知函数、两个一阶常系数线性方程",
        example: { q: R`解微分方程组 $\begin{cases}\dfrac{\mathrm dy}{\mathrm dx}=3y-2z,\\[2pt]\dfrac{\mathrm dz}{\mathrm dx}=2y-z.\end{cases}$`, src: "教材 例1 p350（教材标 *）" },
        idea: {
          key: R`从第二个方程解出 $y$，求导后代入第一个，消去 $y$，得到 $z$ 的二阶方程。`,
          how: [R`++解出++ 一个未知函数`, R`++求导代入++ 消元`, R`++解高阶方程++`, R`++代回++ 求另一个`],
          refs: [{ src: "教材 p350", text: R`把已求得的函数代入原方程组,一般说来,不必经过积分就可求出其余的未知函数.` }]
        },
        think: R`$y=\frac12(z'+z)$，$y'=\frac12(z''+z')$，代入 $y'=3y-2z$。`,
        first: R`$y=\dfrac12\left(\dfrac{\mathrm dz}{\mathrm dx}+z\right)$`,
        steps: [
          R`++代入化简++：$z''-2z'+z=0$`,
          R`++解++：$r=1$（二重），$z=(C_1+C_2x)\mathrm e^x$`,
          R`++代回++：$y=\frac12(z'+z)=\frac12(2C_1+C_2+2C_2x)\mathrm e^x$`,
          R`**++下结论++** 通解 $z=(C_1+C_2x)\mathrm e^x$，$y=\frac12(2C_1+C_2+2C_2x)\mathrm e^x$`
        ],
        pitfall: R`!!求 $y$ 时又去积分!!，多出常数`,
        practice: "教材 习题7-10 第1题（p352）"
      },
      {
        id: "t2", name: "方程组满足初值条件的特解", level: "期末",
        signal: R`方程组后面给了 $x|_{t=0}$、$y|_{t=0}$`,
        example: { q: R`求 $\begin{cases}\dfrac{\mathrm dx}{\mathrm dt}=y,\ x|_{t=0}=0,\\[2pt]\dfrac{\mathrm dy}{\mathrm dt}=-x,\ y|_{t=0}=1\end{cases}$ 的特解。`, src: "教材 习题7-10 第2(1)题 p352" },
        idea: {
          key: R`先求通解（消元、代回），再把两个初值代入，定出常数。`,
          how: [R`++求通解++`, R`++代初值++ 解常数`],
          refs: [{ src: "教材 p350", text: R`只需将此条件代入(10-6)和(10-5)式` }]
        },
        think: R`$x''=y'=-x$，$x''+x=0$。`,
        first: R`消去 $y$：$\dfrac{\mathrm d^2x}{\mathrm dt^2}+x=0$`,
        steps: [
          R`++通解++：$x=C_1\cos t+C_2\sin t$，$y=x'=-C_1\sin t+C_2\cos t$`,
          R`++代初值++：$C_1=0$，$C_2=1$`,
          R`**++下结论++** $x=\sin t$，$y=\cos t$`
        ],
        pitfall: R`!!$y$ 另设一组常数!!，再代初值会解不出唯一值`,
        practice: "教材 例1 初值部分（p350）；习题7-10 第2题（p352）"
      }
    ],

    pitfalls: [
      { id: "e1", wrong: R`求出 $z$ 后，把 $z$ 代入 $y'=3y-2z$ 再解一个一阶方程求 $y$`, why: R`会出现新的任意常数，和 $C_1,C_2$ 不独立`, right: R`用不含 $y'$ 的关系 $y=\frac12(z'+z)$ 直接代回（教材 p351）`, test: R`$\begin{cases}y'=z\\z'=y\end{cases}$ 已得 $y=C_1\mathrm e^x+C_2\mathrm e^{-x}$，$z$ 是？`, ans: R`$z=y'=C_1\mathrm e^x-C_2\mathrm e^{-x}$`, link: "题型 1、知识点 3" },
      { id: "e2", wrong: R`两个未知函数各用行列式解，各写一组常数`, why: "两组常数之间有确定关系，不能各自任意", right: R`行列式只用来求一个，另一个代回求（教材 p352）`, test: R`教材例 2 方程组的阶数是几？`, ans: R`系数行列式 $\mathrm D^4-\mathrm D^2-1$ 四次，阶数 4`, link: "知识点 3" }
    ]
  });
})();
