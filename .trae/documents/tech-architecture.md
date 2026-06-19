## 1. 架构设计

纯前端单页应用，无后端服务，数据使用本地Mock。

```mermaid
flowchart TD
    A["浏览器"] --> B["React SPA"]
    B --> C["筛选器组件"]
    B --> D["卡片列表组件"]
    B --> E["详情弹窗组件"]
    B --> F["Zustand Store"]
    F --> G["Mock数据"]
    C --> F
    D --> F
    E --> F
```

## 2. 技术说明

- **前端框架**：React@18 + TypeScript
- **样式方案**：Tailwind CSS@3
- **构建工具**：Vite
- **状态管理**：Zustand
- **路由**：React Router DOM（单页，仅用于可能的URL参数同步）
- **图标**：lucide-react
- **后端**：无（纯前端）
- **数据**：本地Mock JSON数据

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| `/` | 筛选页主界面（含卡片列表） |

## 4. 数据模型

### 4.1 数据模型定义

```mermaid
erDiagram
    DM {
        string id
        string name
        string avatar
        string style
        string city
        string district
    }
    Session {
        string id
        string dmId
        string scriptName
        string scriptType
        string scriptIntro
        string scriptWarnings
        string city
        string district
        string date
        string startTime
        string estimatedEndTime
        string meetingMethod
        string playerRequirement
        int totalSeats
        int currentPlayers
        int budget
        string deadline
        float distance
    }
    DM ||--o{ Session : "发布"
```

### 4.2 核心类型定义

```typescript
interface DM {
  id: string;
  name: string;
  avatar: string;
  style: string;
  city: string;
  district: string;
}

interface Session {
  id: string;
  dmId: string;
  dm: DM;
  scriptName: string;
  scriptType: ScriptType[];
  scriptIntro: string;
  scriptWarnings: string;
  city: string;
  district: string;
  date: string;
  startTime: string;
  estimatedEndTime: string;
  meetingMethod: string;
  playerRequirement: string;
  totalSeats: number;
  currentPlayers: number;
  budget: number;
  deadline: string;
  distance: number;
}

type ScriptType = '硬核推理' | '欢乐机制' | '情感沉浸' | '微恐还原';

interface FilterState {
  city: string;
  date: string;
  radius: number;
  budgetRange: [number, number];
  scriptTypes: ScriptType[];
}
```

## 5. 组件架构

```
App
├── FilterSidebar          # 左侧筛选栏（桌面端）/ 顶部筛选条（移动端）
│   ├── CitySelector       # 城市选择
│   ├── DateSelector       # 日期选择
│   ├── RadiusSlider       # 出行半径滑块
│   ├── BudgetSlider       # 预算滑块
│   └── TypeTags           # 剧本类型标签
├── SessionCardList        # 邀约卡片列表
│   └── SessionCard        # 单张邀约卡片
└── SessionDetailModal     # 详情弹窗
    ├── ScriptInfo         # 剧本简介与避雷
    ├── SessionInfo        # 场次信息
    └── SignupSection      # 报名话术生成区
```

## 6. 状态管理设计（Zustand Store）

```typescript
interface AppStore {
  filter: FilterState;
  setFilter: (partial: Partial<FilterState>) => void;
  sessions: Session[];
  filteredSessions: Session[];
  selectedSession: Session | null;
  setSelectedSession: (session: Session | null) => void;
  signupForm: {
    nickname: string;
    playerCount: number;
    arrivalTime: string;
    rolePreference: string;
  };
  setSignupForm: (partial: Partial<SignupForm>) => void;
  generatedMessage: string;
}
```
