# Marathon v3.6.2 · DSH 0.4.0-alpha.1

- 支持 DeepSeek Harness 0.4.0-alpha.1，保留此前支持的版本。标准皮肤无需修改桌面程序。
- 修复 0.4.0 界面改版后的错位：设置标题被挤成竖排，插件与自动化页面的双重边距，工作区第二列被滚动槽裁切，菜单快捷键的加号变成虚线并与装饰符号重叠。
- 白天模式下，酸性绿按钮、发送键和分段控件改用深色墨水。卡片、代码块和提示条跟随 PAPER 配色，浅色与深色系统下都能看清。
- 页签下划线保留 0.4.0 的原生样式，不再被套上分段按钮的外框。
- Token 统计跨重启复用历史数据，悬停热力图时不再重建日历。模块样式改为预编译签名，减少切换页面时的重复解析。
- 点按 OPS 徽标可以直接打开对应的会话，或从列表中挑选需要处理的会话。

感谢 #47、#48、#51、#52 的贡献者 @shanshanyeah 和 @FR0Z3。

## 安装与升级

将下方地址粘贴到 Harness 的「插件 → 添加插件」，安装后启用 Marathon。升级后请完全退出并重新启动 DSH。已有用户可沿用原来的皮肤设置。

https://github.com/yasneg616/marathon-like-deepseek-harness-skin/releases/download/v3.6.2/dsh-industrial-acid-skin-3.6.2.tgz

[安装与回退](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/blob/v3.6.2/docs/INSTALL.md) · [观看演示 PV](https://github.com/yasneg616/marathon-like-deepseek-harness-skin#readme)
