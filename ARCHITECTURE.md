# Vinyl Playlist Application - Architecture Overview

## System Architecture Diagram

```mermaid
graph TB
    subgraph "Client Layer"
        Browser[Web Browser]
        Mobile[Mobile Browser]
    end
    
    subgraph "Frontend - React + TypeScript"
        Router[React Router]
        Pages[Pages/Components]
        State[Context API State]
        API_Client[API Client]
    end
    
    subgraph "Backend - Node.js + Express"
        API[REST API]
        Controllers[Controllers]
        Services[Services]
        ImageGen[Image Generator]
    end
    
    subgraph "Data Layer"
        DB[(PostgreSQL)]
        Cloudinary[Cloudinary Storage]
        Cache[Redis Cache]
    end
    
    Browser --> Router
    Mobile --> Router
    Router --> Pages
    Pages --> State
    Pages --> API_Client
    API_Client --> API
    API --> Controllers
    Controllers --> Services
    Services --> ImageGen
    Services --> DB
    Services --> Cloudinary
    ImageGen --> Cloudinary
    API --> Cache
```

## Application Flow

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend
    participant Database
    participant Storage
    
    User->>Frontend: Visit Landing Page
    User->>Frontend: Click "Create a vinyl"
    
    User->>Frontend: Enter Name & Playlist (Step 1)
    Frontend->>Frontend: Update State & Preview
    
    User->>Frontend: Upload Cover Image (Step 2)
    Frontend->>Frontend: Process & Preview (35% opacity)
    
    User->>Frontend: Add Stickers (Step 3)
    Frontend->>Frontend: Update Preview
    
    User->>Frontend: Click Next (Step 4)
    Frontend->>Backend: POST /api/vinyls (vinyl data)
    Backend->>Storage: Upload cover image
    Storage-->>Backend: Image URL
    Backend->>Backend: Generate vinyl composite
    Backend->>Storage: Upload final vinyl
    Storage-->>Backend: Final vinyl URL
    Backend->>Database: Save vinyl record
    Database-->>Backend: Vinyl ID & Share Code
    Backend-->>Frontend: Share code & URLs
    Frontend->>User: Display final vinyl + share link
    
    User->>Frontend: Copy share link
    User->>User: Share with friends
    
    Note over User,Storage: Friend visits shared link
    User->>Frontend: Visit /vinyl/:shareCode
    Frontend->>Backend: GET /api/vinyls/:shareCode
    Backend->>Database: Query vinyl by share code
    Database-->>Backend: Vinyl data
    Backend-->>Frontend: Vinyl details
    Frontend->>User: Display shared vinyl
```

## Component Hierarchy

```mermaid
graph TD
    App[App.tsx]
    App --> Router[React Router]
    
    Router --> Landing[LandingPage]
    Router --> Step1[StepOne]
    Router --> Step2[StepTwo]
    Router --> Step3[StepThree]
    Router --> Step4[StepFour]
    Router --> Shared[SharedVinyl]
    
    Landing --> Header1[Header]
    Landing --> VinylDisplay[VinylDisplay]
    Landing --> TapeBtn1[TapeButton]
    
    Step1 --> Header2[Header]
    Step1 --> StepInd1[StepIndicator]
    Step1 --> VinylPrev1[VinylPreview]
    Step1 --> InputForm[InputForm]
    Step1 --> NavBtns1[NavigationButtons]
    
    Step2 --> Header3[Header]
    Step2 --> StepInd2[StepIndicator]
    Step2 --> ImageUpload[ImageUpload]
    Step2 --> CoverPrev[CoverPreview]
    Step2 --> NavBtns2[NavigationButtons]
    
    Step3 --> Header4[Header]
    Step3 --> StepInd3[StepIndicator]
    Step3 --> StickerPal[StickerPalette]
    Step3 --> VinylCoverPrev[VinylCoverPreview]
    Step3 --> NavBtns3[NavigationButtons]
    
    Step4 --> Header5[Header]
    Step4 --> StepInd4[StepIndicator]
    Step4 --> FinalVinyl[FinalVinylDisplay]
    Step4 --> TrackList[TrackList]
    Step4 --> ShareSec[ShareSection]
    
    Shared --> Header6[Header]
    Shared --> SharedDisplay[SharedVinylDisplay]
    Shared --> CreateCTA[CreateYourOwnCTA]
```

## State Management Flow

```mermaid
stateDiagram-v2
    [*] --> Landing: Initial Load
    Landing --> Step1: Click Create
    
    state Step1 {
        [*] --> EnterName
        EnterName --> EnterPlaylist
        EnterPlaylist --> ValidateInputs
        ValidateInputs --> [*]: Valid
    }
    
    Step1 --> Step2: Click Next
    Step1 --> Landing: Click Back
    
    state Step2 {
        [*] --> UploadImage
        UploadImage --> ProcessImage
        ProcessImage --> PreviewImage
        PreviewImage --> [*]
    }
    
    Step2 --> Step3: Click Next
    Step2 --> Step1: Click Back
    
    state Step3 {
        [*] --> SelectSticker
        SelectSticker --> PlaceSticker
        PlaceSticker --> UpdatePreview
        UpdatePreview --> SelectSticker: Add More
        UpdatePreview --> [*]: Done
    }
    
    Step3 --> Step4: Click Next
    Step3 --> Step2: Click Back
    
    state Step4 {
        [*] --> GenerateVinyl
        GenerateVinyl --> CreateShareLink
        CreateShareLink --> DisplayFinal
        DisplayFinal --> [*]
    }
    
    Step4 --> [*]: Complete
```

## Data Flow Architecture

```mermaid
flowchart LR
    subgraph "User Input"
        A[Name Input]
        B[Playlist Input]
        C[Image Upload]
        D[Sticker Selection]
    end
    
    subgraph "Frontend State"
        E[VinylContext]
        F[Local Storage]
    end
    
    subgraph "API Layer"
        G[POST /api/vinyls]
        H[POST /api/upload]
        I[GET /api/vinyls/:code]
    end
    
    subgraph "Backend Processing"
        J[Image Compositor]
        K[Share Code Generator]
        L[Database Service]
    end
    
    subgraph "Storage"
        M[(PostgreSQL)]
        N[S3/Cloudinary]
    end
    
    A --> E
    B --> E
    C --> E
    D --> E
    E --> F
    E --> G
    C --> H
    H --> N
    G --> J
    J --> N
    G --> K
    K --> L
    L --> M
    I --> L
    L --> M
```

## Database Entity Relationship

```mermaid
erDiagram
    VINYLS ||--o{ STICKERS : contains
    VINYLS {
        uuid id PK
        varchar share_code UK
        varchar user_name
        varchar playlist_name
        text cover_image_url
        jsonb stickers
        text generated_image_url
        timestamp created_at
        timestamp updated_at
    }
    
    STICKERS {
        string type
        string position
    }
    
    USERS ||--o{ VINYLS : creates
    USERS {
        uuid id PK
        varchar spotify_id UK
        varchar email
        timestamp created_at
    }
```

## Technology Stack Overview

```mermaid
graph LR
    subgraph "Frontend Stack"
        A[React 18]
        B[TypeScript]
        C[Tailwind CSS]
        D[React Router]
        E[Vite]
    end
    
    subgraph "Backend Stack"
        F[Node.js]
        G[Express]
        H[TypeScript]
        I[Sharp]
        J[Multer]
    end
    
    subgraph "Database & Storage"
        K[PostgreSQL]
        L[AWS S3]
        M[Redis]
    end
    
    subgraph "DevOps"
        N[GitHub Actions]
        O[Vercel]
        P[Railway]
        Q[Docker]
    end
    
    A --> E
    B --> A
    C --> A
    D --> A
    
    F --> G
    H --> F
    I --> F
    J --> F
    
    G --> K
    G --> L
    G --> M
    
    N --> O
    N --> P
    Q --> P
```

## Deployment Architecture

```mermaid
graph TB
    subgraph "Development"
        Dev[Local Development]
        Git[Git Repository]
    end
    
    subgraph "CI/CD Pipeline"
        GHA[GitHub Actions]
        Tests[Automated Tests]
        Build[Build Process]
    end
    
    subgraph "Staging Environment"
        StageF[Staging Frontend]
        StageB[Staging Backend]
        StageDB[(Staging DB)]
    end
    
    subgraph "Production Environment"
        CDN[Vercel CDN]
        Frontend[Frontend App]
        LB[Load Balancer]
        Backend1[Backend Instance 1]
        Backend2[Backend Instance 2]
        ProdDB[(Production DB)]
        S3[S3 Storage]
        Redis[Redis Cache]
    end
    
    Dev --> Git
    Git --> GHA
    GHA --> Tests
    Tests --> Build
    Build --> StageF
    Build --> StageB
    StageF --> Frontend
    StageB --> Backend1
    StageB --> Backend2
    
    Frontend --> CDN
    CDN --> Users[End Users]
    Users --> LB
    LB --> Backend1
    LB --> Backend2
    Backend1 --> ProdDB
    Backend2 --> ProdDB
    Backend1 --> S3
    Backend2 --> S3
    Backend1 --> Redis
    Backend2 --> Redis
```

## Security Architecture

```mermaid
flowchart TD
    A[User Request] --> B{HTTPS}
    B --> C[Rate Limiter]
    C --> D[Input Validation]
    D --> E[CORS Check]
    E --> F[API Gateway]
    
    F --> G{Authenticated?}
    G -->|No| H[Public Endpoints]
    G -->|Yes| I[Protected Endpoints]
    
    H --> J[Get Shared Vinyl]
    H --> K[Create Vinyl]
    
    I --> L[User Dashboard]
    I --> M[Delete Vinyl]
    
    K --> N[File Upload Validation]
    N --> O[Virus Scan]
    O --> P[Image Processing]
    P --> Q[Secure Storage]
    
    J --> R[Database Query]
    R --> S[Sanitized Response]
    
    Q --> T[Signed URLs]
    T --> U[CDN Delivery]
```

## Image Processing Pipeline

```mermaid
flowchart LR
    A[User Upload] --> B[Validate File]
    B --> C{Valid?}
    C -->|No| D[Error Response]
    C -->|Yes| E[Upload to Temp Storage]
    
    E --> F[Resize Image]
    F --> G[Load Base Cover]
    G --> H[Apply 35% Opacity]
    H --> I[Composite Layers]
    
    I --> J[Add Stickers]
    J --> K[Add Text Overlays]
    K --> L[Generate Final Image]
    
    L --> M[Optimize PNG]
    M --> N[Upload to S3]
    N --> O[Generate CDN URL]
    O --> P[Save to Database]
    P --> Q[Return to Client]
```

## Scalability Strategy

```mermaid
graph TB
    subgraph "Current v1.0"
        A[Single Frontend Instance]
        B[Single Backend Instance]
        C[Single Database]
    end
    
    subgraph "Future Scaling"
        D[CDN Distribution]
        E[Multiple Backend Instances]
        F[Load Balancer]
        G[Database Read Replicas]
        H[Image Processing Queue]
        I[Caching Layer]
    end
    
    A --> D
    B --> E
    B --> F
    C --> G
    B --> H
    B --> I
    
    style D fill:#90EE90
    style E fill:#90EE90
    style F fill:#90EE90
    style G fill:#90EE90
    style H fill:#90EE90
    style I fill:#90EE90
```

---

## Key Architectural Decisions

### 1. **Monorepo vs Multi-repo**
**Decision:** Multi-repo (separate frontend and backend)
- **Rationale:** Independent deployment cycles, clearer separation of concerns
- **Trade-off:** Slightly more complex dependency management

### 2. **State Management**
**Decision:** React Context API + useReducer
- **Rationale:** Sufficient for v1.0 complexity, no external dependencies
- **Future:** Can migrate to Redux/Zustand if state becomes more complex

### 3. **Image Processing Location**
**Decision:** Server-side with Sharp
- **Rationale:** Consistent output, better performance, security
- **Trade-off:** Server load, but manageable with queue system

### 4. **Database Choice**
**Decision:** PostgreSQL
- **Rationale:** ACID compliance, JSON support, mature ecosystem
- **Alternative considered:** MongoDB (rejected due to relational data structure)

### 5. **File Storage**
**Decision:** AWS S3 or Cloudinary
- **Rationale:** Scalable, CDN integration, cost-effective
- **Trade-off:** External dependency, but industry standard

### 6. **Authentication Strategy**
**Decision:** Deferred to v2.0
- **Rationale:** v1.0 focuses on core functionality
- **Future:** OAuth 2.0 with Spotify integration

---

## Performance Targets

| Metric | Target | Measurement |
|--------|--------|-------------|
| Page Load Time | < 3s | Lighthouse |
| Vinyl Generation | < 5s | Backend logs |
| API Response Time | < 500ms | APM tools |
| Image Upload | < 2s | Frontend timing |
| Database Query | < 100ms | Query logs |
| Uptime | 99.9% | Monitoring |

---

## Monitoring & Observability

```mermaid
graph LR
    A[Application] --> B[Logs]
    A --> C[Metrics]
    A --> D[Traces]
    
    B --> E[Winston/Pino]
    C --> F[Prometheus]
    D --> G[Jaeger]
    
    E --> H[Log Aggregation]
    F --> I[Grafana]
    G --> I
    
    I --> J[Alerts]
    J --> K[PagerDuty/Slack]
```

---

*This architecture is designed to be simple for v1.0 while allowing for future growth and feature additions.*