---
layout: page
title: 变量和数据类型
date: 2026-12-01 23:00:00 +0800
permalink: /代码/c++/3/
latest: true
---

上一章讲了如何运行程序，这一章我们要讲如何创建变量，以及一些基本的运算操作

- [1.什么是变量](#1什么是变量)
- [2.创建一个变量](#2创建一个变量)
- [3.基本的数据类型](#3基本的数据类型)
  - [1. 数值类](#1-数值类)
    - [short、int 和 long](#shortint-和-long)
    - [float 与 double](#float-与-double)
    - [浮点数是怎么存的](#浮点数是怎么存的)
  - [2. 非数值类](#2-非数值类)
    - [字符类型（char 以及 string）](#字符类型char-以及-string)
    - [bool（布尔类型）](#bool布尔类型)
    - [void（空类型）](#void空类型)
    - [指针](#指针)
- [4. 调试](#4-调试)

### 1.什么是变量

> 我们写的程序本质上就是一堆数据进行运算。

例如游戏的移动操作，就是检测方向键的按下，从而让角色的位置坐标改变，进一步的再渲染角色显示在屏幕的位置

所以变量就是一个可以进行运算的可以改变的量。

> 感觉像废话 

接下来我们讲一下如何创建变量

### 2.创建一个变量

```cpp
#include <iostream>

int main(){
    int a; //创建一个变量a 这里是未初始化的，值不确定(不推荐这种写法)
    int b{}; //创建一个变量b 赋值为0(建议使用这个进行变量的初始化，同时这个方法只能进行初始化)
    int c = 0; //创建一个变量c 赋值为0(这个也可以)
    int d{10}; //创建一个变量d 赋值为10
    
    std::cout << a << std::endl 
              << b << std::endl
              << c << std::endl
              << d << std::endl;              
    return 0;        
}
```

上述的内容是创建变量的方法，创建变量的格式具体如下

> type(数据类型) name(变量名称) [初始化赋值];

初始化赋值为可选内容，不过建议在创建变量后手动给一个赋值。

### 3.基本的数据类型

#### 1. 数值类

有如下类型 short（短整型），int（整型），long（长整型），float（单精度浮点型），double（双精度浮点型） 

##### short、int 和 long

一个int类型的数据占用4个字节，同时它可以使用类型修饰符short 和 long

尽管有些反人类，short和long的定义本身是基于int的

> short是short int的缩写，long是long int的缩写

而且c++本身并没有规定short和long的占用字节数量，只是规定了short不能大于int，long不能小于int

因为这个原因，导致在32位系统中，long和int占用字节一致，所以想要使用比int大的数，要使用long long（其实是long long int）

在64位中则要分情况：Linux 下 long 是 8 字节，和 long long 一样大（更反人类）；而 Windows 下 long 依然是 4 字节，long long 才是 8 字节

因此，不建议使用short和long这两个玩意，而是使用 int16_t 和 int64_t（对应的头文件为 cstdint）

> 尽管intX_t这种写法也挺反人类的

##### float 与 double

c++用来存放小数的数据类型，如果大家有编程的基础，可能知道float和double存储小数会有精度上的问题，具体来说，float精度为7位有效数字，double能到16位。

```cpp
#include <iostream>

int main() {
    float x{0.11111111}; 
    float y{0.20000009};
    //x和y小数点后均为8位数
    std::cout << x + y << std::endl;
}
```

> 0.311111

上面那个是它的运行结果，很显然是错的，这就是精度所导致的问题。

有人会说，那我把float换成double行不行

```cpp
#include <iostream>

int main() {
    double x{0.11111111}; 
    double y{0.20000009};
    //换成double
    std::cout << x + y << std::endl;
}
```

> 0.311111

???这是为什么，为什么两个程序的结果一样???

因为cout的默认输出精度是6位有效数字。

这个问题的解决方案很简单，只需要使用 std::setprecision(17) 即可，具体如下

```cpp
#include <iomanip> //std::setprecision(17)所需要的头文件
#include <iostream>

int main() {
    double x{0.11111111};
    double y{0.20000009};
    //换成double
    std::cout << std::setprecision(17) << x + y << std::endl; 
    //std::setprecision(17) 意思是显示精度改为17 
}
```

> 0.31111119999999998

尽管还是错的，但这是可以接受的误差。

---

##### 浮点数是怎么存的

前面说 float 只有 7 位有效数字、double 有 16 位，为啥会有这个限制？这就得说到浮点数在内存里到底是怎么存的。

float 和 double 都遵循 IEEE 754 标准，把一个数拆成三部分存：**符号位、指数位、尾数位**。

| 类型   | 总位数 | 符号位 | 指数位 | 尾数位 |
| ------ | ------ | ------ | ------ | ------ |
| float  | 32     | 1      | 8      | 23     |
| double | 64     | 1      | 11     | 52     |

- **符号位**：0 表示正数，1 表示负数
- **指数位**：决定这个数有多大（小数点浮动的范围）
- **尾数位**：决定这个数的精度（有效数字的位数）

float 的尾数位只有 23 位，加上默认的 1 位，大概能表示 24 位二进制有效数字，换算成十进制大约就是 7 位有效数字；double 尾数 52 位，大约 16 位十进制有效数字。这就是最开始那个 7 位、16 位的来源。

那为什么 0.1 + 0.2 会算错？因为**很多十进制小数没法用二进制精确表示**。

就像十进制里 1/3 = 0.3333... 永远写不完一样，二进制里十进制的 0.1 也是一个无限循环小数：

```
0.1(十进制) = 0.000110011001100110011...（二进制）
```

存的时候只能截断，存一个近似值。所以 0.1 存进去的时候就已经有一点点误差了，运算时误差还会累积，最后就出现了 0.31111119999999998 这种结果。

这也解释了为什么换成 double 结果「看起来」一样——因为 cout 默认只显示 6 位有效数字，把差异藏起来了。用 setprecision(17) 才能看到 double 真实的精度。

> 所以浮点数永远不要用来做精确的相等比较，比如 `if (0.1 + 0.2 == 0.3)` ，这种写法是错的，要用一个很小的误差范围来判断。

#### 2. 非数值类

这里主要是 char、string、bool、void 以及指针。

##### 字符类型（char 以及 string）

**char**：用来存单个字符，占 1 个字节。存的是字符对应的 ASCII 码（本质还是个整数）。

```cpp
#include <iostream>

int main() {
    char c = 'A';    // 注意是单引号
    std::cout << c << std::endl;   // 输出 A
    return 0;
}
```

> 注意：char 用单引号 `'A'`，字符串用双引号 `"A"`，搞混了会报错。

char 虽然存的是字符，但本质是整数，可以和整数互相转换：

```cpp
char c = 'A';
std::cout << (int)c << std::endl;   // 输出 65，A 的 ASCII 码
```

**string**：用来存一串字符（字符串），需要 `#include <string>`。

```cpp
#include <iostream>
#include <string>

int main() {
    std::string s = "Hello";   // 双引号
    std::cout << s << std::endl;
    return 0;
}
```

> string 是 C++ 标准库提供的，比 C 语言那种 `char[]` 数组好用很多，后面会专门讲。

##### bool（布尔类型）

只有两个值：`true`（真）和 `false`（假），占 1 个字节。

```cpp
bool flag = true;
bool isDone = false;
```

通常用来存判断的结果，比如比较两个数是否相等。注意 cout 输出 bool 时会显示 1（true）或 0（false）。

> 有意思的是，任意非0整数都可以视为true，是的，负数也是true

```cpp
#include <iostream>

int main() {
    if (-10) {
        std::cout << "true" << std::endl;
    }
    if (10) {
        std::cout << "true" << std::endl;
    }
    if (0) {
        std::cout << "false" << std::endl;
    }
}
```

> true
> true

##### void（空类型）

void 表示「没有类型」，一般用在函数上，表示这个函数不返回任何值。

```cpp
void sayHello() {
    std::cout << "Hello" << std::endl;
    // 没有 return，因为返回类型是 void
}
```

##### 指针

指针是用来存「内存地址」的变量。这是 C++ 里比较难也比较重要的部分，涉及内存操作，先知道有这么个东西，后面我会专门拿一章来讲。

### 4. 调试

> 代码写出来，跑不对，怎么办？这就是调试（debug）要解决的问题。

#### 什么是调试

调试就是**找出程序为什么没按预期运行**的过程。程序出错大致分两类：

- **编译错误**：语法写错，根本编译不过（上一章的常见报错就是这类）
- **运行时错误**：能编译通过，但运行结果不对，或者中途崩溃

编译错误 IDE 会直接标红告诉你哪里错了，比较省心。真正麻烦的是运行时错误——程序不报错，但结果就是不对，这时候就要靠调试来找原因。

#### 方法一：打印调试（最简单）

最土但最管用的办法：在你怀疑的地方用 `cout` 把变量的值打印出来，看程序有没有走到这里、值对不对。

还记得前面那个浮点数精度的例子吗？结果算出来是 0.311111，看着就不对，我们就可以用打印来查：

```cpp
#include <iostream>

int main() {
    float x{0.11111111};
    float y{0.20000009};
    float sum = x + y;
    std::cout << "x=" << x << std::endl;
    std::cout << "y=" << y << std::endl;
    std::cout << "sum=" << sum << std::endl;
    return 0;
}
```

把 x、y、sum 分别打印出来，就能看到每一步的值对不对。如果发现 sum 和预期不符，再配合前面的 setprecision 看完整精度，就能定位到是浮点精度的问题。

> 这个方法虽然原始，但对付小问题特别有效，而且不需要任何额外工具。

![在 IDE 中设置断点](/assets/images/cpp/debug-breakpoint.jpg)

#### 方法二：断点调试（用 IDE 的调试器）

当代码很长、逻辑复杂时，靠 cout 一行行打印就太累了。这时候可以用 IDE 自带的**调试器**。

核心概念：

- **断点（breakpoint）**：在某一行打个点，程序运行到这里就会**暂停**，让你检查变量
- **单步执行**：暂停后可以一行一行往下走，观察每一步的变化
- **监视（watch）**：盯着某个变量的值，实时看它的变化
- **调用栈**：看当前函数是被谁调用的

在 Visual Studio 里，打断点后调试工具栏可以用这几个按钮：

- **继续（Continue）**：运行到下一个断点
- **单步跳过（Step Over）**：执行当前这一行，不进入函数内部
- **单步进入（Step Into）**：如果当前行是函数调用，会进入函数里面
- **单步跳出（Step Out）**：从当前函数里跳出来

![IDE 调试工具栏](/assets/images/cpp/debug-toolbar.jpg)

![断点暂停后的变量监视](/assets/images/cpp/debug-watch.jpg)

#### 调试的通用思路

1. **先复现问题**：稳定复现，才能稳定调试
2. **缩小范围**：用打印或断点，二分法定位到出问题的代码范围
3. **看变量的实际值**：对照你的预期值和实际值
4. **改一处，验证一处**：别一次性改太多内容，因为每次改动可能会引用新的问题

> 调试能力其实比写代码还重要，因为 bug 是必然会有的，找bug快效率就会高。

---

数据类型和调试就先讲到这里，下一章我们来讲运算符^^

<div class="chapter-nav">
  <a class="chapter-btn prev" href="/代码/c++/2/">← 上一章</a>
  <a class="chapter-btn next" href="/代码/c++/4/">下一章 →</a>
</div>