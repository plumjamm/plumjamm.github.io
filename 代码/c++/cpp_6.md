---
layout: page
title: 函数
date: 2026-12-10 10:00:00 +0800
permalink: /代码/c++/6/
latest: true
---

> 在前面我们说了变量 运算符与流程控制，这之后我们便能做些简单的项目了，但当项目越来越大，一个`main` 似乎装不下，而且我们还会有很多功能一样的内容会重复使用，这是便需要函数了

## 目录

- [1. 函数的定义与调用](#define)
- [2. 返回值与 void](#return)
- [3. 参数传递：值与引用](#pass)
- [4. 默认参数与函数重载](#overload)
- [5. 函数原型与头文件](#prototype)
- [6. 变量的作用域与生命周期](#scope)
- [7. 递归入门](#recursion)
- [8. 常见坑](#pitfall)

### 1. 函数的定义与调用 {#define}

```cpp
#include <iostream>

int add(int a, int b) {   // 返回类型 名字(参数列表)
    return a + b;
}

int main() {
    int s = add(2, 3);    // 调用
    std::cout << s << std::endl;   // 5
    return 0;
}
```

一个函数由四部分组成：**返回类型、函数名、参数列表、函数体**。

### 2. 返回值与 void {#return}

- 函数用 `return` 返回一个值，类型要与返回类型匹配。
- 如果函数什么都不返回，返回类型写 `void`。

```cpp
void sayHello() {
    std::cout << "Hello" << std::endl;
    // 没有 return
}
```

> 注意：返回类型不是 `void` 的函数，**每条执行路径都要有 return**，否则是未定义行为。现代编译器会给出警告。

### 3. 参数传递：值与引用 {#pass}

> 引用相关的内容在后面还会单开一单元，这里只是简单讲一下

**按值传递**：传入的是副本，函数内修改不影响外面的变量。

```cpp
void addOne(int x) {
    ++x;                 // 只改了副本
}

int main() {
    int a = 10;
    addOne(a);
    std::cout << a;      // 仍是 10
}
```

**按引用传递**：参数名前加 `&`，函数内直接操作原变量。

```cpp
void addOneRef(int& x) {
    ++x;                 // 直接改原变量
}

int main() {
    int a = 10;
    addOneRef(a);
    std::cout << a;      // 变成 11
}
```

经典例子——用引用交换两个数：

```cpp
void swap(int& a, int& b) {
    int temp = a;
    a = b;
    b = temp;
}
```

> 小结：想修改实参、或传递大对象（如 `std::string`、大结构体）避免复制（这也是c++相对于其他语言性能上优秀的一点），就用引用；否则用值传递。

### 4. 默认参数与函数重载 {#overload}

**默认参数**：调用时可以省略，使用默认值。

```cpp
void greet(const std::string& name, const std::string& prefix = "你好") {
    std::cout << prefix << "，" << name << std::endl;
}

greet("小明");          // 你好，小明
greet("小明", "早上好"); // 早上好，小明
```

> 默认参数只能从右往左连续设置，不能中间跳过。

**函数重载**：同一函数名，参数列表不同（类型或个数不同），编译器按实参自动匹配。

```cpp
int add(int a, int b)        { return a + b; }
double add(double a, double b) { return a + b; }

add(1, 2);       // 调用 int 版本
add(1.5, 2.5);   // 调用 double 版本
```

> 重载靠“参数列表”区分，**仅返回类型不同不能重载**。

### 5. 函数原型与头文件 {#prototype}

如果函数定义在调用之后，编译器会不认识它，所以可以先写**声明（原型）**：

```cpp
int add(int a, int b);   // 声明，只写类型不写函数体

int main() {
    std::cout << add(1, 2);
}

int add(int a, int b) {  // 定义
    return a + b;
}
```

多文件工程里，通常把声明放进 `.h`（头文件），把定义放进 `.cpp`，再由主文件 `#include` 头文件——后面第 18 章会详讲。

> 关于头文件，又涉及到后缀的名字了，比较常用的是`.h` 和 `.hpp` 

### 6. 变量的作用域与生命周期 {#scope}

- **局部变量**：定义在函数/代码块内，出了作用域就销毁。
- **全局变量**：定义在所有函数外，整个程序都能访问（不推荐滥用）。
- **static 局部变量**：只在第一次进入时初始化，函数结束后仍保留值。

```cpp
int counter() {
    static int n = 0;   // 只初始化一次
    return ++n;
}
```

### 7. 递归入门 {#recursion}

函数调用自己就是递归。要点是**必须有终止条件**，否则会无限递归导致栈溢出（递归的性能开销比正常循环要大些，好处是减少了程序员的思考难度）。

```cpp
int factorial(int n) {
    if (n <= 1) return 1;       // 终止条件
    return n * factorial(n - 1);
}
```

```cpp
// 斐波那契（朴素递归，效率低，仅作理解）
int fib(int n) {
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
}
```

```cpp
// 汉诺塔
void hanoi(int n, char from, char to, char via) {
    if (n == 1) {
        std::cout << from << " -> " << to << std::endl;
        return;
    }
    hanoi(n - 1, from, via, to);
    std::cout << from << " -> " << to << std::endl;
    hanoi(n - 1, via, to, from);
}
```

### 8. 常见坑 {#pitfall}

1. **有返回值却没 return**：部分路径漏写 `return`。
2. **传值改不了实参**：想修改记得用 `&`。
3. **重载歧义**：调用时实参类型能匹配多个重载，编译器报 ambiguous。
4. **递归无终止条件**：栈溢出崩溃。

---

下一章我们会将数组和字符串相关的内容@w@

<div class="chapter-nav">
  <a class="chapter-btn prev" href="/代码/c++/5/">← 上一章</a>
  <a class="chapter-btn next" href="/代码/c++/7/">下一章 →</a>
</div>
