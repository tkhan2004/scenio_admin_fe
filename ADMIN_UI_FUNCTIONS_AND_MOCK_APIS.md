# Scenio Admin - UI Functions And Mock APIs

**Mục tiêu:** liệt kê các chức năng admin để frontend làm UI trước, đồng thời chỉ rõ phần nào đã có backend thật và phần nào nên mock tạm.  
**Cập nhật:** 2026-04-20

---

## 1. Kết luận nhanh

Hiện tại backend admin của Scenio mới có **1 chức năng thật đã triển khai**:

- `GET /api/admin/users`

Nhưng để frontend có thể làm UI admin bài bản ngay từ bây giờ, mình đề xuất chia ra 2 nhóm:

- **Nhóm A - Có backend thật, làm UI thật ngay**
- **Nhóm B - Chưa có backend, nhưng nên mock để dựng màn hình trước**

---

## 2. Nhóm A - Chức năng đã có backend thật

## 2.1. Admin Login Gate

### Mục đích UI

Chặn user thường truy cập admin panel.

### Logic hiện tại

- Admin không có route login riêng.
- Dùng auth chung của hệ thống.
- Sau khi login, nếu `user.isAdmin = true` thì cho vào admin panel.

### API backend liên quan

- `POST /api/auth/login`
- `GET /api/auth/verify-token`

### Dữ liệu cần dùng cho FE

- `accessToken`
- `user.isAdmin`

### UI gợi ý

- màn login chung hoặc admin gate screen
- nếu không phải admin:
  - hiện `403 / Không có quyền truy cập`

---

## 2.2. Learners Table

### Mục đích UI

Đây là chức năng admin thật sự đã dùng được.

Admin có thể:

- xem danh sách learner
- search learner
- phân trang learner

### API backend thật

#### `GET /api/admin/users`

### Query params

| Param | Kiểu | Mô tả |
|---|---|---|
| `search` | `string` | Tìm theo `email` hoặc `displayName` |
| `page` | `number` | Trang hiện tại |
| `limit` | `number` | Số item mỗi trang |

### Ví dụ request

```http
GET /api/admin/users?search=learner&page=1&limit=10
Authorization: Bearer <access_token_admin>
```

### Response thật từ backend

```json
{
  "success": true,
  "status": 200,
  "data": {
    "summary": {
      "totalUsers": 12,
      "returnedUsers": 10,
      "search": "learner"
    },
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 12,
      "totalPages": 2,
      "hasNext": true,
      "hasPrevious": false
    },
    "users": [
      {
        "id": "uuid",
        "email": "learner@scenio.dev",
        "displayName": "Scenio Learner",
        "avatarUrl": null,
        "level": "A2",
        "learningGoal": "TRAVEL",
        "studyFrequency": "REGULAR",
        "selfAssessment": "GRAMMAR",
        "needsLevelTest": false,
        "totalXp": 320,
        "streakDays": 7,
        "lastActiveDate": "2026-04-18T00:00:00.000Z",
        "createdAt": "2026-04-01T08:00:00.000Z",
        "updatedAt": "2026-04-18T08:10:00.000Z",
        "sessionsCount": 5
      }
    ]
  }
}
```

### Cột bảng FE có thể làm ngay

- Avatar
- Display name
- Email
- Level
- Learning goal
- Study frequency
- Self assessment
- Needs level test
- Total XP
- Streak days
- Last active date
- Sessions count
- Created at

### Action FE có thể chuẩn bị nút ngay

- `View detail`
- `View sessions`
- `View progress`

Ghi chú:

- 3 action này hiện chưa có backend riêng, nhưng FE nên chuẩn bị nút để gắn mock trước.

---

## 3. Nhóm B - Chức năng nên mock để FE làm UI trước

Phần dưới đây **chưa có backend thật**, nhưng rất đáng làm UI trước vì đúng với admin panel của Scenio.

---

## 3.1. Admin Overview Dashboard

### Mục tiêu UI

Trang tổng quan cho admin khi vừa vào dashboard.

### Widget đề xuất

- KPI cards:
  - tổng learner
  - learner active hôm nay
  - tổng scene
  - tổng custom practice session
  - tổng vocabulary saved
- chart:
  - sessions theo ngày
  - XP granted theo ngày
  - phân bố level learner
- quick sections:
  - recent learners
  - recent sessions
  - top scenes

### Mock API đề xuất

#### `GET /mock/admin/overview`

### Mock response

```json
{
  "success": true,
  "status": 200,
  "data": {
    "summary": {
      "totalLearners": 128,
      "activeToday": 34,
      "totalScenes": 18,
      "totalCustomPracticeSessions": 42,
      "totalVocabularySaved": 964
    },
    "levelDistribution": [
      { "level": "A1", "count": 18 },
      { "level": "A2", "count": 57 },
      { "level": "B1", "count": 39 },
      { "level": "B2", "count": 14 }
    ],
    "recentLearners": [
      {
        "id": "u_01",
        "displayName": "Nguyen Khang",
        "email": "khang@example.com",
        "level": "A2",
        "createdAt": "2026-04-20T08:00:00.000Z"
      },
      {
        "id": "u_02",
        "displayName": "Linh Tran",
        "email": "linh@example.com",
        "level": "B1",
        "createdAt": "2026-04-20T09:00:00.000Z"
      }
    ],
    "sessionsByDay": [
      { "date": "2026-04-14", "count": 12 },
      { "date": "2026-04-15", "count": 17 },
      { "date": "2026-04-16", "count": 20 },
      { "date": "2026-04-17", "count": 15 },
      { "date": "2026-04-18", "count": 23 },
      { "date": "2026-04-19", "count": 19 },
      { "date": "2026-04-20", "count": 11 }
    ]
  }
}
```

---

## 3.2. Learner Detail

### Mục tiêu UI

Mở từ bảng learner để xem hồ sơ học tập chi tiết hơn.

### Component đề xuất

- profile summary card
- learning preferences
- onboarding snapshot
- progress summary
- badges
- recent sessions
- saved vocabulary stats

### Mock API đề xuất

#### `GET /mock/admin/users/:id`

### Mock response

```json
{
  "success": true,
  "status": 200,
  "data": {
    "user": {
      "id": "u_01",
      "email": "learner@scenio.dev",
      "displayName": "Scenio Learner",
      "avatarUrl": null,
      "level": "A2",
      "learningGoal": "TRAVEL",
      "studyFrequency": "REGULAR",
      "selfAssessment": "GRAMMAR",
      "needsLevelTest": false,
      "levelTestedAt": "2026-04-02T09:00:00.000Z",
      "totalXp": 320,
      "streakDays": 7,
      "lastActiveDate": "2026-04-19T00:00:00.000Z",
      "createdAt": "2026-04-01T08:00:00.000Z"
    },
    "summary": {
      "completedSessions": 5,
      "abandonedSessions": 1,
      "customPracticeSessions": 2,
      "savedVocabularyCount": 18,
      "earnedBadgesCount": 3
    }
  }
}
```

---

## 3.3. Learner Session History

### Mục tiêu UI

Cho admin xem learner đã học gì, scene nào, có dùng custom practice không, điểm ra sao.

### Mock API đề xuất

#### `GET /mock/admin/users/:id/sessions`

### Mock response

```json
{
  "success": true,
  "status": 200,
  "data": {
    "sessions": [
      {
        "id": "s_001",
        "sourceType": "CURATED_SCENE",
        "title": "Airport Check-in",
        "status": "COMPLETED",
        "modality": "VOICE",
        "grammarScore": 85,
        "vocabularyScore": 78,
        "naturalnessScore": 82,
        "xpEarned": 60,
        "hintCount": 1,
        "startedAt": "2026-04-18T08:00:00.000Z",
        "endedAt": "2026-04-18T08:12:00.000Z"
      },
      {
        "id": "s_002",
        "sourceType": "CUSTOM_PRACTICE",
        "title": "Frontend Interview Practice",
        "status": "COMPLETED",
        "modality": "TEXT",
        "grammarScore": 80,
        "vocabularyScore": 75,
        "naturalnessScore": 79,
        "xpEarned": 55,
        "hintCount": 0,
        "startedAt": "2026-04-19T10:00:00.000Z",
        "endedAt": "2026-04-19T10:14:00.000Z"
      }
    ],
    "total": 2
  }
}
```

---

## 3.4. Scene Management

### Mục tiêu UI

Admin cần về lâu dài quản lý:

- danh sách scene
- create scene
- edit scene
- activate/deactivate scene
- scene vocabulary
- default voice preset

### Màn nên làm trước

- scenes table
- scene detail drawer
- create/edit scene form

### Mock API đề xuất

#### `GET /mock/admin/scenes`

```json
{
  "success": true,
  "status": 200,
  "data": {
    "summary": {
      "totalScenes": 18,
      "activeScenes": 16
    },
    "scenes": [
      {
        "id": "scene_001",
        "title": "Airport Check-in",
        "category": "TRAVEL",
        "difficulty": "A2",
        "estimatedMinutes": 7,
        "characterName": "David",
        "characterRole": "Check-in Staff",
        "isActive": true,
        "sessionsCount": 24
      },
      {
        "id": "scene_002",
        "title": "Coffee Shop Order",
        "category": "DAILY",
        "difficulty": "A1",
        "estimatedMinutes": 5,
        "characterName": "Mia",
        "characterRole": "Barista",
        "isActive": true,
        "sessionsCount": 31
      }
    ]
  }
}
```

#### `GET /mock/admin/scenes/:id`

```json
{
  "success": true,
  "status": 200,
  "data": {
    "scene": {
      "id": "scene_001",
      "title": "Airport Check-in",
      "category": "TRAVEL",
      "difficulty": "A2",
      "description": "Check in luggage and ask about gate, boarding time, and seat.",
      "missionText": "Complete the airport check-in conversation naturally.",
      "estimatedMinutes": 7,
      "characterName": "David",
      "characterRole": "Check-in Staff",
      "systemPrompt": "You are a polite airport check-in staff..."
    },
    "vocabulary": [
      {
        "id": "sv_01",
        "word": "boarding pass",
        "definition": "thẻ lên máy bay",
        "example": "Can I see your boarding pass, please?",
        "sortOrder": 1
      }
    ],
    "voicePreset": {
      "defaultVoiceId": "voice_01",
      "defaultMaleVoiceId": "voice_02",
      "defaultFemaleVoiceId": "voice_03"
    }
  }
}
```

---

## 3.5. Mission Management

### Mục tiêu UI

Admin về lâu dài cần quản lý daily mission:

- xem mission list
- create / edit mission
- bật/tắt mission

### Mock API đề xuất

#### `GET /mock/admin/missions`

```json
{
  "success": true,
  "status": 200,
  "data": {
    "missions": [
      {
        "id": "m_001",
        "title": "Complete 1 scene today",
        "description": "Finish one practice session.",
        "missionType": "COMPLETE_SCENE",
        "targetValue": 1,
        "xpReward": 50,
        "isActive": true
      },
      {
        "id": "m_002",
        "title": "Save 3 new words",
        "description": "Add three vocabulary items to your dictionary.",
        "missionType": "SAVE_VOCABULARY",
        "targetValue": 3,
        "xpReward": 40,
        "isActive": true
      }
    ]
  }
}
```

---

## 3.6. Badge Management

### Mục tiêu UI

Admin có thể cần quản lý achievement / badge.

### Mock API đề xuất

#### `GET /mock/admin/badges`

```json
{
  "success": true,
  "status": 200,
  "data": {
    "badges": [
      {
        "id": "b_001",
        "title": "First Session",
        "description": "Complete your first practice session.",
        "iconKey": "first_session",
        "conditionType": "FIRST_SESSION",
        "conditionValue": 1,
        "xpReward": 30,
        "isActive": true
      },
      {
        "id": "b_002",
        "title": "Vocabulary Builder",
        "description": "Save 20 words to your dictionary.",
        "iconKey": "vocab_builder",
        "conditionType": "VOCAB_SAVED",
        "conditionValue": 20,
        "xpReward": 60,
        "isActive": true
      }
    ]
  }
}
```

---

## 3.7. Voice Management

### Mục tiêu UI

Admin có thể cần:

- xem voice catalog
- bật/tắt voice
- gán voice preset cho scene

### Mock API đề xuất

#### `GET /mock/admin/voices`

```json
{
  "success": true,
  "status": 200,
  "data": {
    "voices": [
      {
        "id": "voice_01",
        "displayName": "Emma HR Warm",
        "description": "Professional, warm, confident",
        "gender": "FEMALE",
        "locale": "en-US",
        "accent": "American",
        "provider": "ELEVENLABS",
        "realtimeProvider": "OPENAI",
        "latencyTier": "LOW",
        "isActive": true
      },
      {
        "id": "voice_02",
        "displayName": "David Airport Calm",
        "description": "Calm, helpful, polite",
        "gender": "MALE",
        "locale": "en-GB",
        "accent": "British",
        "provider": "ELEVENLABS",
        "realtimeProvider": "OPENAI",
        "latencyTier": "LOW",
        "isActive": true
      }
    ]
  }
}
```

---

## 4. Thứ tự ưu tiên làm UI

### P1 - Làm ngay

- Admin shell layout
- Admin login gate
- Learners table
- Search + pagination
- Learner detail drawer bằng mock

### P2 - Nên làm tiếp

- Overview dashboard bằng mock
- Learner session history bằng mock
- Scene management list bằng mock

### P3 - Làm sau

- Mission management
- Badge management
- Voice management

---

## 5. Gợi ý route FE

| FE Route | Mục đích |
|---|---|
| `/admin` | redirect sang dashboard |
| `/admin/dashboard` | overview |
| `/admin/users` | learners table |
| `/admin/users/:id` | learner detail |
| `/admin/scenes` | scene management |
| `/admin/scenes/:id` | scene detail |
| `/admin/missions` | mission management |
| `/admin/badges` | badge management |
| `/admin/voices` | voice management |

---

## 6. Kết luận thực dụng cho FE

Nếu frontend cần bắt đầu ngay, hãy coi admin panel hiện tại như sau:

- **dữ liệu thật đã có:** learner list
- **mọi phần còn lại:** dựng UI bằng mock data trước

Như vậy team FE vẫn có thể làm gần như toàn bộ skeleton admin mà không phải chờ backend full.

Khi backend bổ sung tiếp:

- learner detail
- scene CRUD
- mission CRUD
- badge CRUD
- voice CRUD

thì chỉ cần thay mock adapter bằng API adapter thật.
