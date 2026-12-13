window.PROJECTS = [
  {
    "id": "amphion-diarization",
    "title": "端侧流式说话人日志",
    "category": "industry",
    "label": "语音工程 / EXPERIENCE",
    "description": "面向中文多人对话，负责说话人活动检测与身份跟踪模型研发，推进模型压缩、ONNX 导出和 SDK 集成。",
    "tags": [
      "流式语音",
      "模型压缩",
      "ONNX",
      "SDK"
    ],
    "highlights": [
      "深圳安菲翁科技有限公司 · 算法实习经历。"
    ],
    "boundary": "企业项目仅展示职责概要，不提供源码、模型权重、内部数据或内部文档。",
    "status": "企业项目 · 不开源",
    "group": "speech"
  },
  {
    "id": "amphion-ts-asr",
    "title": "端侧流式目标说话人 ASR",
    "category": "industry",
    "label": "语音工程 / EXPERIENCE",
    "description": "基于注册声纹转写指定说话人的内容，结合说话人活动跟踪与流式识别，处理重叠语音及目标缺席场景。",
    "tags": [
      "TS-ASR",
      "声纹",
      "流式识别"
    ],
    "highlights": [
      "深圳安菲翁科技有限公司 · 算法实习经历。"
    ],
    "boundary": "企业项目仅展示职责概要，不提供源码、模型权重、内部数据或内部文档。",
    "status": "企业项目 · 不开源",
    "group": "speech"
  },
  {
    "id": "amphion-hotwords",
    "title": "云端 RAG-ASR 热词识别",
    "category": "industry",
    "label": "语音工程 / EXPERIENCE",
    "description": "与同事协作推进热词检索与语音识别链路，完成检索服务集成及样例验证。",
    "tags": [
      "RAG-ASR",
      "热词检索",
      "Triton"
    ],
    "highlights": [
      "深圳安菲翁科技有限公司 · 算法实习经历。"
    ],
    "boundary": "企业项目仅展示职责概要，不提供源码、模型权重、内部数据或内部文档。",
    "status": "企业项目 · 不开源",
    "group": "speech"
  },
  {
    "id": "amphion-npu",
    "title": "HarmonyOS 语音模型 NPU 适配",
    "category": "industry",
    "label": "语音工程 / EXPERIENCE",
    "description": "负责端侧语音模型部署适配，通过算子改写、混合精度处理、CPU/NPU 对照和性能分析解决兼容及精度问题。",
    "tags": [
      "HarmonyOS",
      "C++",
      "NNRT",
      "HiAI"
    ],
    "highlights": [
      "深圳安菲翁科技有限公司 · 算法实习经历。"
    ],
    "boundary": "企业项目仅展示职责概要，不提供源码、模型权重、内部数据或内部文档。",
    "status": "企业项目 · 不开源",
    "group": "speech"
  },
  {
    "id": "virtual-array-speech-separation",
    "title": "虚拟阵列与 MoE 多通道语音分离",
    "category": "speech",
    "label": "语音分离 / RESEARCH",
    "description": "将无人机感知中的虚拟阵列和球谐空间建模方法应用于双说话人语音分离，探索空间特征与混合专家网络的结合。",
    "tags": [
      "WSJ0-2mix",
      "SHT",
      "MoE",
      "语音分离"
    ],
    "highlights": [
      "基于 WSJ0-2mix 构建虚拟阵列并提取球谐空间特征。",
      "围绕双说话人混合语音进行分离建模，复用跨任务的空间表示方法。"
    ],
    "boundary": "当前展示研究思路与任务范围，量化评测结果待补充。",
    "status": "项目展示 · 源码入口待补充",
    "group": "speech"
  },
  {
    "id": "sht_mamba",
    "title": "SHT-Mamba",
    "category": "research",
    "label": "状态空间模型 / RESEARCH",
    "art": "sequence",
    "kicker": "SELECTIVE STATE SPACE",
    "caption": "SPATIAL SIGNALS · SEQUENCE MODELING",
    "description": "将球谐空间表示与 Mamba 序列建模结合，探索音频无人机跟踪与分类，并保留多种结构变体。",
    "tags": [
      "Mamba",
      "PyTorch",
      "CUDA",
      "SHT"
    ],
    "flow": [
      "音频输入",
      "球谐表示",
      "Mamba 建模",
      "分类 / 跟踪"
    ],
    "highlights": [
      "README 提供 PyTorch、CUDA、mamba-ssm 与 causal-conv1d 的环境配置说明。",
      "SHTM-parallel 目录提供 train.py 与 evaluate.py 入口。",
      "仓库保留并行结构及多种研究变体，适合比较不同建模路径。",
      "简历报告：分类准确率由 98.3% 提升至 99.6%，APE 由 0.533 m 降至 0.268 m。"
    ],
    "boundary": "依赖 CUDA 与自定义算子环境；本作品集未执行训练或核验结果图，不将仓库中的实验素材转换为未经核实的性能宣传。",
    "evidence": "README.md",
    "repoUrl": "https://github.com/lpl969/sht_mamba",
    "sourceUrl": "https://github.com/lpl969/sht_mamba/blob/HEAD/README.md",
    "status": "公开源码",
    "group": "speech"
  },
  {
    "id": "S2-MoENet",
    "title": "S2-MoENet",
    "category": "research",
    "label": "混合专家 / RESEARCH",
    "art": "experts",
    "kicker": "MIXTURE OF EXPERTS",
    "caption": "SPECIALIZED PATHS · SHARED TASK",
    "description": "面向音频无人机分类与三维位置估计的混合专家网络，提供独立训练、评估和显式数据路径配置。",
    "tags": [
      "PyTorch",
      "MoE",
      "Audio"
    ],
    "flow": [
      "音频特征",
      "球谐 / 融合模块",
      "专家建模",
      "分类 + 定位"
    ],
    "highlights": [
      "模型目录包含 Conformer、ReLU 专家与球谐融合模块。",
      "训练与评估入口分离，可显式指定音频、标签和划分路径。",
      "发布版本排除数据集、检查点和实验中间产物。",
      "简历报告：约 1.88M 参数，分类准确率 99.98%，APE 为 0.168 m。"
    ],
    "boundary": "相关论文按简历为第一作者在投 Information Fusion。仓库 README 使用 SS-MoeNet 名称；公开代码与简历中报告指标对应的完整实验版本可能存在差异。",
    "evidence": "README.md",
    "repoUrl": "https://github.com/lpl969/S2-MoENet",
    "sourceUrl": "https://github.com/lpl969/S2-MoENet/blob/HEAD/README.md",
    "status": "公开源码",
    "group": "speech"
  },
  {
    "id": "audio-visual-tfnet",
    "title": "Audio-Visual TFNet",
    "category": "research",
    "label": "多模态感知 / FEATURED",
    "art": "fusion",
    "kicker": "AUDIO × VISION",
    "caption": "CROSS-MODAL REPRESENTATION",
    "description": "融合四通道音频与图像信息，联合建模目标分类和三维位置。探索从时频表示到双曲空间的跨模态表达。",
    "tags": [
      "PyTorch",
      "Conformer",
      "Cross-attention"
    ],
    "flow": [
      "音频 + 图像",
      "时频 / 视觉编码",
      "交叉注意力",
      "分类 + 3D 定位"
    ],
    "highlights": [
      "四阶球谐投影与 STFT 特征融合，构成 9 通道音频输入。",
      "时间 Conformer 使用 ReLU 路由与低秩专家；视觉编码器与音频上下文交互。",
      "融合特征结合双曲空间相似度，分别输出类别与三维坐标。"
    ],
    "boundary": "简历将相关工作列为第一作者在投稿件（AAAI 2027）。公开仓库 README 记录合成数据验证，未记录论文完整真实数据训练；公开版本与论文实验可能不同。",
    "evidence": "README.md",
    "repoUrl": "https://github.com/lpl969/audio-visual-tfnet",
    "sourceUrl": "https://github.com/lpl969/audio-visual-tfnet/blob/HEAD/README.md",
    "status": "公开源码",
    "group": "speech"
  },
  {
    "id": "phone-agent",
    "title": "PhoneAgent · 手机语音控制智能体",
    "category": "agent",
    "label": "语音交互 / ENGINEERING",
    "description": "结合端侧语音交互、多模态大模型和手机控制接口，探索 iOS / Android 的“语音指令—屏幕感知—自动操作”闭环。",
    "tags": [
      "语音交互",
      "多模态 Agent",
      "iOS",
      "Android"
    ],
    "highlights": [
      "完成真机截图、触控、计算器操作和中文输入验证。",
      "iOS 与 Android 采用各自的设备控制链路，围绕屏幕感知和工具调用组织任务执行。",
      "简历记录通过 510 项双端测试；测试覆盖不等同于 510 个真实任务的成功率。"
    ],
    "boundary": "当前为技术原型；持续后台运行与不同设备的兼容性仍需分别验证。",
    "status": "项目展示 · 源码入口待补充",
    "group": "agent",
    "video": {
      "src": "phone-agent-demo.mp4",
      "poster": "phone-agent-poster.jpg",
      "caption": "手机实机操作演示 · 原片约 81 秒，2× 播放约 40 秒",
      "defaultRate": 2
    }
  },
  {
    "id": "agent",
    "title": "Agent Workspace",
    "category": "agent",
    "label": "智能体应用 / ENGINEERING",
    "art": "agent",
    "kicker": "PLAN · RETRIEVE · GENERATE",
    "caption": "KNOWLEDGE INTO WORKFLOWS",
    "description": "面向论文检索与企业知识问答，使用 LLM、RAG、LangGraph 和前后端接口组织可扩展的 Agent 工作流原型。",
    "tags": [
      "FastAPI",
      "Vue 3",
      "RAG",
      "LangGraph"
    ],
    "flow": [
      "用户任务",
      "检索 / 编排",
      "LLM 处理",
      "摘要 / 问答"
    ],
    "highlights": [
      "Paper Digest Assistant 提供论文订阅、候选筛选、摘要与邮件投递预览流程。",
      "Vue 3 前端展示处理结果，FastAPI 提供业务接口。",
      "RAG 子项目包含文档处理、检索和生成流程，并预留 Milvus、Redis、PostgreSQL 接入结构。"
    ],
    "boundary": "论文助手与 RAG 位于同一个仓库，按一个项目计数。RAG README 将其定位为后端脚手架，不能等同于已上线的企业产品。",
    "evidence": "paper_email/README.md",
    "extraEvidence": "rag/README.md",
    "repoUrl": "https://github.com/lpl969/agent",
    "sourceUrl": "https://github.com/lpl969/agent/blob/HEAD/paper_email/README.md",
    "status": "公开源码",
    "group": "agent"
  },
  {
    "id": "SHT-CTNet",
    "title": "SHT-CTNet",
    "category": "research",
    "label": "射频感知 / RESEARCH",
    "art": "acoustic",
    "kicker": "SPHERICAL HARMONICS",
    "caption": "I/Q → SPATIAL REPRESENTATION",
    "description": "基于虚拟阵列与球谐变换的无人机射频指纹分类，结合多通道去噪与 CNN-Transformer。相关成果发表于 ICASSP 2026。",
    "tags": [
      "PyTorch",
      "SHT",
      "RF / I-Q",
      "CNN-Transformer"
    ],
    "flow": [
      "I/Q 信号",
      "球谐空间表示",
      "网络建模",
      "射频指纹分类"
    ],
    "highlights": [
      "简历说明该项目处理 Hovering UAV RF 数据集中的 I/Q 样本，构造虚拟多天线阵列。",
      "通过球谐空间映射及时域、频域噪声增强，学习无人机射频特征。",
      "简历报告 0.06M 参数下平均准确率为 97.64%，相关论文发表于 ICASSP 2026。"
    ],
    "boundary": "任务定义与论文状态以本人提供的简历为准。公开 README 仍使用 audio-based 标题，与简历存在命名差异；论文实验版本和公开仓库不应直接等同。",
    "evidence": "README.md",
    "repoUrl": "https://github.com/lpl969/SHT-CTNet",
    "sourceUrl": "https://github.com/lpl969/SHT-CTNet/blob/HEAD/README.md",
    "status": "公开源码",
    "group": "development"
  },
  {
    "id": "eeg",
    "title": "EEG Signal Lab",
    "category": "signal",
    "label": "脑电分析 / SIGNAL PROCESSING",
    "art": "eeg",
    "kicker": "READING NEURAL SIGNALS",
    "caption": "PREPROCESS → FEATURES → DECODE",
    "description": "围绕 P300 拼写器与 ERP 分析，研究空间滤波、特征标准化和线性分类，连接脑电信号与字符预测。",
    "tags": [
      "NumPy",
      "SciPy",
      "PyTorch",
      "P300"
    ],
    "flow": [
      "EEG 信号",
      "CAR / CSD",
      "特征标准化",
      "线性分类"
    ],
    "highlights": [
      "CAR_CSD.py 实现平均参考、球面样条 CSD 与 z-score 相关处理。",
      "分类模块包含逐步线性模型；部分脚本提供 PyTorch 线性回归实现。",
      "包含 P300 拼写器预测及 ERP 可视化脚本。"
    ],
    "boundary": "仓库没有顶层 README，分析来自公开脚本及目录。网页不展示被试级日志、原始数据、预测文本或本地路径，不作医疗效果声明。",
    "evidence": "CAR_CSD.py",
    "repoUrl": "https://github.com/lpl969/eeg",
    "sourceUrl": "https://github.com/lpl969/eeg/blob/HEAD/CAR_CSD.py",
    "status": "公开源码",
    "group": "development"
  },
  {
    "id": "fire-monitoring-system",
    "title": "Fire Monitoring",
    "category": "embedded",
    "label": "视觉 × 嵌入式 / ENGINEERING",
    "art": "fire",
    "kicker": "PERCEPTION MEETS HARDWARE",
    "caption": "VISION · SENSORS · INTERFACE",
    "description": "以火灾监测为场景，整理 YOLOv5 桌面检测、STM32 传感器固件与 uni-app 移动面板三个模块。",
    "tags": [
      "YOLOv5",
      "STM32",
      "C",
      "uni-app"
    ],
    "flow": [
      "视觉 / 传感器",
      "检测 / 固件",
      "设备属性",
      "界面展示"
    ],
    "highlights": [
      "PyQt5 界面支持图片、视频与摄像头检测。",
      "STM32F103 固件包含 DHT11、OLED、蜂鸣器和舵机控制。",
      "手机端读取 OneNET 设备属性，使用本地令牌配置并处理轮询生命周期。"
    ],
    "boundary": "简历描述完整项目曾实现 STM32 / ESP8266 / OneNET 联动；当前公开仓库只保留三个独立模块，未包含完整串口和云端桥接代码。公开代码不能直接当作完整闭环交付。",
    "evidence": "README.md",
    "repoUrl": "https://github.com/lpl969/fire-monitoring-system",
    "sourceUrl": "https://github.com/lpl969/fire-monitoring-system/blob/HEAD/README.md",
    "status": "公开源码",
    "group": "development"
  }
];
