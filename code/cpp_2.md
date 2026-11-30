---
layout: page
title: 构建环境以及如何运行程序
date: 2026-11-30 14:00:00 +0800
permalink: /code/cpp/2/
latest: true
---

> 上一章里我们写了一个简单的hello world程序，但我们该如何运行它呢？

这里我会讲一些简单的环境构建

---

## 目录
- [1. c++的编译器] {#cpp-compiler}
- [2. 什么是编译器] {#what-is-compiler}
- [3. 怎么选编译器] {#how-to-choose-compiler}
- [4. 环境搭建] {#make-path}
- [5. 编译并运行程序] {#run}
- [6. 常见问题] {#Q-and-A}
- [7. 常见报错] {#error}

### 1. c++的编译器 {#cpp-compiler}

c++里最难受的就是它有一堆编译器，而且每种编译器所擅长的内容也不同

- **GCC**：一个可以跨平台的开源编译器，这个编译器一般用于linux端的开发、嵌入式开发以及开源项目
- **Clang**：默认是Mac的c++编译器，同时它也可以跨平台开发，错误诊断比GCC优秀，同时编译速度与内存占用比较低，一般用它来开发Mac端的项目，也可以用于一般的开发
- **MSVC**：这个是微软的c++编译器（它的全名为Microsoft Visual C++），不能跨平台，但它与Windows API、MFC、.NET 生态深度集成，所以它在开发Windows桌面应用以及游戏、驱动开发十分的方便
- **MinGW**：具体与GCC差不多，唯一的区别是他是Windows的移植版，因此没有了跨平台特性

### 2. 什么是编译器 {#what-is-compiler}

在讲怎么搭建环境之前，先搞清楚编译器到底是个什么东西。

我们写的 c++ 代码是给人看的，但电脑只认识机器码（一堆 0 和 1）。**编译器的作用就是把我们写的源代码翻译成电脑能直接运行的机器码**，这个翻译的过程就叫「编译」。

像 Python 这种语言是边解释边运行的，所以写完了直接就能跑；而 c++ 是编译型语言，必须先编译出可执行文件，才能运行。这也是为什么 c++ 运行速度快，但开发起来比 Python 麻烦一点。

### 3. 怎么选编译器 {#how-to-choose-compiler}

编译器这么多，选哪个好？我的建议是看你要干什么：

- **Windows 桌面应用 / 游戏 / 驱动开发** → 选 **MSVC**，配合 Visual Studio 用，和 Windows 生态深度绑定，写起来比较舒服
- **Linux 开发 / 嵌入式 / 开源项目** → 选 **GCC**，这是 Linux 上的常用编译器
- **Mac 开发** → 选 **Clang**，Mac 自带的编译器就是它
- **只是学习 / 写点小工具** → 选 **MinGW**，轻量，配 VS Code 就够用了

其实对于初学者来说，选哪个差别不大，语法都是一样的，只是编译命令和报错风格不同。先选一个用起来，后面再慢慢了解其他的。

### 4. 环境搭建 {#make-path}

#### Windows

**方案一：Visual Studio（推荐，自带 MSVC）**

去官网下载 Visual Studio Community（免费），安装时勾选「使用 C++ 的桌面开发」工作负载。装完直接新建项目就能写代码，点一下运行按钮就编译运行了，对新手最友好。

**方案二：VS Code + MinGW（轻量）**

[MinGW-w64 下载](https://github.com/niXman/mingw-builds-binaries/releases)

1. 上述的连接中下载最新版本即可 x86_64-xxx-release-win32-seh-ucrt 版本即可 （如果电脑或者运行端版本有点老，ucrt换为msvcrt；seh和dwarf为异常处理模型）
2. 下载安装 MinGW-w64，把它的 `bin` 目录加到系统 PATH 环境变量
3. 安装 VS Code，装 C/C++ 扩展
4. 在终端里就能用 `g++` 命令编译了

#### Linux

Debian/Ubuntu 系一行命令搞定：

```bash
sudo apt install g++
```

装完在终端直接 `g++` 就能用。

#### Mac

安装 Xcode Command Line Tools：

```bash
xcode-select --install
```

装完自带 `clang++`。

### 5. 编译并运行程序 {#run}

假设我们有一个 `hello.cpp`：

```cpp
#include <iostream>

int main() {
    std::cout << "Hello, World!" << std::endl;
    return 0;
}
```

在终端里编译：

```bash
# Linux / Mac
g++ hello.cpp -o hello
./hello

# Windows (MinGW)
g++ hello.cpp -o hello.exe
hello.exe
```

`-o` 后面的名字是输出的可执行文件名。编译成功后，运行它就能看到 `Hello, World!` 了。

> Windows下需要带有后缀 .exe

如果你用的是 Visual Studio 这类 IDE，那就简单了，直接点绿色的「运行」按钮，IDE 会帮你完成编译和运行。
 
### 6. 常见问题 {#Q-and-A}

**Q：编译时报错 `g++: command not found`？**

说明编译器没装好，或者没加到 PATH 环境变量里。检查一下安装步骤。

> Windows下 cmd输入 gcc -v即可查看版本以及是否安装、环境变量是否成功设定 Linux上的指令同理也为 gcc -v

**Q：编译报错一大堆看不懂？**

从第一条错误开始看，编译器报错一般会告诉你「哪个文件、哪一行、什么错误」。修完第一条再编译，往往后面的错误也会消失（因为很多错误是连锁反应）。

**Q：运行程序时中文乱码？**

Windows 下终端默认编码和源文件编码不一致导致的，把源文件保存为 UTF-8，或者在代码开头加 `system("chcp 65001");` 试试。

### 7. 常见报错 {#error}

> 这些内容现代的IDE就会提示你出错了 

写完代码一编译，终端里蹦出红色的一大串，第一次见确实吓人。但其实最常见的就那么几种，下面列一些新手几乎必踩的坑。

**1. `error: 'cout' was not declared in this scope`**

```cpp
cout << "Hello";   // 报错
```

原因：要么忘了 `#include <iostream>`，要么忘了写 `std::`（或者 `using namespace std;`）。改成 `std::cout` 或加上命名空间就好了。

**2. `error: expected ';' before ...`**

> 这个错误很容易犯 但是IDE会立马告诉你 顺便说一句 全角字符也是常出错的地方

```cpp
int a = 10   // 少了分号
```

原因：上一行结尾忘了写分号。c++ 要求每条语句结尾都得有 `;`。

**3. `error: expected '}' at end of input`**

原因：大括号没配对，少了一个 `}`。IDE 一般会把光标定位到文件末尾，往上找找哪里少写了。

**4. `error: 'xxx' does not name a type`**

原因：拼写错误，或者用了没 include 的类型。比如把 `int` 打成了 `Int`，c++ 是区分大小写的。

**5. `undefined reference to 'main'`**

原因：没写 `main` 函数，或者把 `main` 拼错了（比如写成 `mian`）。程序必须有一个 `int main()` 作为入口。

**6. `multiple definition of 'main'`**

原因：一个项目里写了两个 `main` 函数，或者同一个文件被重复编译了。程序只能有一个入口。

**7. `error: stray '\357' in program`（类似一串奇怪数字）**

原因：代码里混进了中文标点！比如中文的逗号 `，`、分号 `；`、引号 `“ ”`。c++ 只认英文半角符号。把中文符号换成英文的即可。

这个坑新手特别容易踩，输入法切换没注意就会打出来，而且报错信息还特别诡异。

**8. `lvalue required as left operand of assignment`**

```cpp
10 = a;   // 报错
```

原因：赋值号 `=` 左边必须是变量，不能是常量或表达式。写反了，应该是 `a = 10;`。

---

小提示：报错信息虽然吓人，但大部分都指向很具体的问题。**养成从第一条报错开始看的习惯**，因为后面的报错常常是第一条引起的连锁反应，改掉第一条，一堆错误就一起消失了。

---

环境搭好之后，就可以正式开始写 c++ 了，下一章我们来讲讲变量和数据类型（还有debug）^^

<div class="chapter-nav">
  <a class="chapter-btn prev" href="/code/cpp/1/">← 上一章</a>
  <a class="chapter-btn next" href="/code/cpp/3/">下一章 →</a>
</div>
