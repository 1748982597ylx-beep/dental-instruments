# 口腔器械图鉴

[打开三维图鉴](https://1748982597ylx-beep.github.io/dental-instruments/) · [上颌左右磨牙钳辨侧](https://1748982597ylx-beep.github.io/dental-instruments/#compare/upper-molar-r/upper-molar-l) · [下颌磨牙钳与牛角钳](https://1748982597ylx-beep.github.io/dental-instruments/#compare/lower-molar/lower-horn) · [识图练习](https://1748982597ylx-beep.github.io/dental-instruments/#quiz) · [手机扫码](docs/qr.png)

第一组是 14 把成人拔牙钳。可以直接用手机或电脑浏览，不需要登录。建议先看器械的侧面轮廓，再放大钳喙，顺着喙缘找尖突、缺口或圆弧。

[![三维牙钳与图鉴目录](docs/overview.webp)](https://1748982597ylx-beep.github.io/dental-instruments/)

## 怎样学习

- **图鉴学习**　拖动模型旋转，用滚轮或双指缩放。按住 Shift 拖动或用双指平移，双击复位。点击「钳喙」标注或「钳喙特写」看工作端。点星标收藏，点分享生成当前学习页的链接和二维码。
- **器械对比**　用两个下拉框任意配对。可以同步旋转、缩放或各自调整。观察左右型时点击「辨侧」，固定视角按面对患者的方向摆放，画面左边对应患者右侧。转动后请再次点「辨侧」校准方向。
- **识图练习**　每轮按随机顺序出题，每把器械出现一次。可限定上颌、下颌、收藏夹或错题本。每题提供提示、正确答案和识别要点。答错的器械进入错题本，重新答对后移出。收藏和错题仅保留在当前浏览器中。
- **按牙位查找**　输入恒牙的 FDI 两位数编号，如 16。蓝色标出本模型对应的示例牙位。根钳按颌别展示，不限定单个牙位。图鉴序号与厂商货号无关。

| 部位 | 收录的器械 | 数量 |
| --- | --- | ---: |
| 上颌 | 前牙钳、前磨牙钳、右侧及左侧磨牙钳、第三磨牙钳、根钳、右侧及左侧牛角钳 | 8 |
| 下颌 | 前牙钳、前磨牙钳、磨牙钳、第三磨牙钳、根钳、牛角钳 | 6 |

## 参考范围

三维形状以曲线和截面构建，钳喙、关节和防滑钳柄均为程序生成。模型展示有代表性的外形，放大部分特征以便辨认。不同厂家和系列的名称、弯度、开合间隙及钳喙设计均可能不同。内容未经独立临床审校，只用于器械辨认学习，不能作为临床选械、拔牙操作、手术规划或加工依据。

- 《口腔颌面外科学》第 9 版，第 4 章第 1 节，第 66、72 页。核对基本构造、按形态和对称性分类及牛角钳。
- 上海交通大学医学院[《口外实训教材》实验三](https://www.shsmu.edu.cn/__local/9/57/AE/900A08DB0B5E21982403EA3FC99_25C51BF4_D2335.pdf#page=9)。参考牙钳辨认项目。
- 巴士拉大学 [Ahmed Al-Marashi 拔牙钳讲义](https://faculty.uobasrah.edu.iq/uploads/teaching/1663569336.pdf#page=2)，图 1–12。参考上、下颌钳外形及不同设计。
- [Medesy 英式拔牙钳目录](https://www.medesy.it/en/products/english-pattern-tooth-forceps/)和 [HuFriedyGroup 器械目录](https://catalog.hu-friedy.com/surgical/files/basic-html/page66.html)。用于核对根钳和左右型分叉喙钳等实例。另见[拔牙钳分类讲义](https://iunajaf.edu.iq/Gradual/Publicationoflectures/uploadsPdf/7%2B8_General_arrangement_for_extraction_and_Dental_forceps_types%3D%3D7%2B8%3D%3D%3D2022.pdf%20-%202023.04.29%20-%2008.16.17am.pdf#page=18)。

## 维护与扩展

这是静态项目，无需编译。下载并解压后可直接打开 [index.html](index.html)。GitHub Pages 从 main 分支根目录发布。换域名时同步更新 [app.js](app.js) 的 publicBase、说明链接和入口二维码。

1. [catalog.js](catalog.js) 按器械分类组织资料。条目含稳定的英文 id、中英文名、颌别、外形、检索别名、牙位、易混对象、识别要点和练习提示。同组至少准备四件器械，以便生成四选一练习。
2. [forceps.js](forceps.js) 定义拔牙钳的轮廓、喙端、关节与标注位置。增加牙钳时需配好 shape，并将同名透明缩略图放在 images/ 下，文件名为器械 id 加 .webp。
3. 增加其他器械种类时，建立独立的模型文件，在 index.html 中引入。向 ATLAS 数组增加分类，设置名称、量词、练习问题、工作端称谓、标注和模型构造器。第二组加入后，图鉴标题会显示分类选择器。按新类别补充 [app.js](app.js) 的对比组合、练习筛选和资料来源，并在 [viewer.js](viewer.js) 中适配新部件与视角。
4. [studio.js](studio.js) 负责三角网格的投影和金属光照，[graphics.js](graphics.js) 绘制牙位示意及图标。[vendor/qrcode.js](vendor/qrcode.js) 用于本地生成二维码，附 [MIT 许可](vendor/qrcode-LICENSE.txt)。
5. 运行 `node tests/models.cjs` 检查模型、视图、左右、牙位、缩略图及对比配对。可选的 `node tests/browser.cjs` 需要 Playwright 和 Chromium，可用 CHROME_BIN 指定浏览器可执行文件。测试使用独立配置和本地文件，不验证医学准确性。
