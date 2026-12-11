---
layout: page
title: 流程控制
date: 2026-12-11 10:00:00 +0800
permalink: /代码/c++/5/
latest: true
---

> 接下来我们就要讲解流程控制的内容了，在这之后，大家就可以写一些简单的程序了

## 目录

- [1. if 语句](#if)
- [2. switch 语句](#switch)
- [3. while 循环](#while)
- [4. do-while 循环](#do-while)
- [5. for 循环](#for)
- [6. break 与 continue](#break)
- [7. goto 为什么尽量别用](#goto)
- [8. 循环嵌套与经典例题](#nested)

### 1. if 语句 {#if}

```cpp
int score = 85;
if (score >= 90) {
    std::cout << "优秀" << std::endl;
} else if (score >= 60) {
    std::cout << "及格" << std::endl;
} else {
    std::cout << "不及格" << std::endl;
}
```

要点：

- 条件为 `true` 时执行对应的代码块。
- `else if` 可以串联多个分支，从上往下依次判断，命中一个就不再往下。
- **即使只有一行也要习惯写大括号**，可以避免“悬挂 else”这类坑。

```cpp
// 不写大括号时的陷阱：else 会和最近的 if 配对
if (a)
    if (b)
        std::cout << "a 和 b" << std::endl;
else
    std::cout << "?" << std::endl;  // 这个 else 其实属于 if(b)
```

这里是一个我个人的习惯和建议，在写代码的时候可能会遇到if语句中的条件为一个bool类型的标志量，具体如下

```cpp
bool flag{false};
// 这里是一系列操作的程序
flag = true;
if (flag == ture) // 建议不要这么写 如果少写了个等号并不会报错!!!
if (flag) //建议这么写 不会因为笔误出现错误
```

### 2. switch 语句 {#switch}

当要针对一个变量的**多个固定值**分支时，`switch` 比一长串 `else if` 更清晰：

```cpp
int day = 3;
switch (day) {
    case 1:
        std::cout << "周一" << std::endl;
        break;
    case 2:
        std::cout << "周二" << std::endl;
        break;
    case 3:
    case 4:                     // case 穿透：3 和 4 执行同一段
        std::cout << "周中" << std::endl;
        break;
    default:
        std::cout << "其他" << std::endl;
}
```

- `switch` 的表达式必须是**整型或枚举**（不能是 `std::string`）。
- 忘了写 `break` 会发生**穿透**（fall-through），继续执行下一个 `case` 的代码——有时是故意利用，多数情况是 bug。
- `default` 一般建议写上，处理所有未匹配情况。

### 3. while 循环 {#while}

`while` 在条件为真时反复执行：

```cpp
int i = 0;
while (i < 5) {
    std::cout << i << std::endl;
    ++i;
}
```

需要在循环体内改变条件相关的变量，否则会变成**死循环**。

```cpp
// 用 while 读取输入直到失败
int n;
while (std::cin >> n) {
    std::cout << n * 2 << std::endl;
}
```

### 4. do-while 循环 {#do-while}

`do-while` 先执行一次，再判断是否继续，**至少执行一次**：

```cpp
int n;
do {
    std::cout << "请输入一个正数：";
    std::cin >> n;
} while (n <= 0);   // 输入非正数就继续让他输
```

注意 `do-while` 结尾的 `while(...)` 后面**要加分号**。

### 5. for 循环 {#for}

`for` 把初始化、条件、更新三部分集中在一行，最适合“已知次数”的循环（例如遍历数组这类的）：

```cpp
for (int i = 0; i < 5; ++i) {
    std::cout << i << std::endl;
}
```

- 三部分都可省略，例如 `for (;;)` 就是无限循环（尽可能不要写无限循环）。
- 循环变量 `i` 的作用域只在 `for` 内（意思是i这个变量出了for循环就没了）。
- C++11 之后还有范围 `for`（后面 STL 章节讲）：`for (int x : arr)`。

### 6. break 与 continue {#break}

- `break`：立即跳出当前循环（或 `switch`）。
- `continue`：跳过本次循环剩余部分，直接进入下一次循环。

```cpp
for (int i = 1; i <= 10; ++i) {
    if (i % 2 == 0) continue;   // 跳过偶数
    if (i > 7) break;           // 超过 7 就结束
    std::cout << i << std::endl; // 输出 1 3 5 7
}
```

### 7. goto 为什么尽量别用 {#goto}

> goto 就是那种自己用的时候非常爽 但之后不论自己还是别人看着都不舒服的玩意

`goto` 可以无条件跳转到同一函数内的标签：

```cpp
	int x = 0;
loop:
	std::cout << x << std::endl;
	++x;
	if (x < 3) goto loop;
```

它能用，但会破坏代码结构、让阅读和调试变难。现代 C++ 几乎不需要 `goto`，用循环、函数和 `break` 就能替代。只有在极少数“跳出多层嵌套”的场景才偶尔使用。

### 8. 循环嵌套与经典例题 {#nested}

嵌套循环就是一个循环里再套循环，常用于表格、图形：

```cpp
// 打印 9x9 乘法表
for (int i = 1; i <= 9; ++i) {
    for (int j = 1; j <= i; ++j) {
        std::cout << j << "x" << i << "=" << i * j << "\t";
    }
    std::cout << std::endl;
}
```

```cpp
// 打印直角三角形
for (int i = 1; i <= 5; ++i) {
    for (int j = 1; j <= i; ++j) {
        std::cout << "*";
    }
    std::cout << std::endl;
}
```

**判断质数的经典写法**：

```cpp
bool isPrime(int n) {
    if (n < 2) return false;
    for (int i = 2; i * i <= n; ++i) {
        if (n % i == 0) return false;
    }
    return true;
}
```

---

流程控制到这里就讲完了，下一章我们会讲函数(0v0)

<div class="chapter-nav">
  <a class="chapter-btn prev" href="/代码/c++/4/">← 上一章</a>
  <a class="chapter-btn next" href="/代码/c++/6/">下一章 →</a>
</div>
