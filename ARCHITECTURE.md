# Clean Architecture - Visual Overview

## 📐 Layers & Dependencies

```
┌───────────────────────────────────────────────────────────────┐
│                     PRESENTATION LAYER                        │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  React Components (UI)                                   │  │
│  │  - WeddingGallery, MasonryGrid, GalleryItem, Lightbox  │  │
│  │  - HomePage                                              │  │
│  └─────────────────────────────────────────────────────────┘  │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  Custom Hooks                                           │  │
│  │  - useLightbox, useSwipe, useBodyScrollLock            │  │
│  │  - useReducedMotion                                     │  │
│  └─────────────────────────────────────────────────────────┘  │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  Styles                                                 │  │
│  │  - tokens.css, global.css, *.module.css                │  │
│  └─────────────────────────────────────────────────────────┘  │
└───────────────────────────────┬───────────────────────────────┘
                                │ depends on
                                ▼
┌───────────────────────────────────────────────────────────────┐
│                    APPLICATION LAYER                          │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  Use Cases (Business Operations)                        │  │
│  │  - GetGalleryPhotos                                     │  │
│  │  - GetSectionContent                                    │  │
│  └─────────────────────────────────────────────────────────┘  │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  Services (Pure Business Logic)                         │  │
│  │  - SwipeGestureResolver                                 │  │
│  │  - CarouselNavigator                                    │  │
│  └─────────────────────────────────────────────────────────┘  │
└───────────────────────────────┬───────────────────────────────┘
                                │ depends on
                                ▼
┌───────────────────────────────────────────────────────────────┐
│                       DOMAIN LAYER                            │
│                   (No Dependencies)                           │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  Entities                                               │  │
│  │  - Photo, Event, Couple, Section                        │  │
│  └─────────────────────────────────────────────────────────┘  │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  Repository Interfaces                                  │  │
│  │  - PhotoRepository                                      │  │
│  │  - ContentRepository                                    │  │
│  └─────────────────────────────────────────────────────────┘  │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  Value Objects                                          │  │
│  │  - AspectRatio                                          │  │
│  └─────────────────────────────────────────────────────────┘  │
└───────────────────────────────▲───────────────────────────────┘
                                │ implements
                                │
┌───────────────────────────────┴───────────────────────────────┐
│                   INFRASTRUCTURE LAYER                        │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  Repository Implementations                             │  │
│  │  - StaticPhotoRepository                                │  │
│  │  - StaticContentRepository                              │  │
│  └─────────────────────────────────────────────────────────┘  │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  Configuration & Data                                   │  │
│  │  - photos.ts (GALLERY_PHOTOS)                          │  │
│  │  - content.ts (CONTENT_SECTIONS)                       │  │
│  └─────────────────────────────────────────────────────────┘  │
└───────────────────────────────────────────────────────────────┘

                                ▲
                                │ wired in
                                │
┌───────────────────────────────┴───────────────────────────────┐
│                  COMPOSITION ROOT (APP)                       │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  Dependency Injection                                   │  │
│  │  - createDependencies()                                 │  │
│  │  - DependencyProvider (React Context)                   │  │
│  └─────────────────────────────────────────────────────────┘  │
└───────────────────────────────────────────────────────────────┘
```

## 🔄 Data Flow Example: Loading Gallery Photos

```
┌─────────────────┐
│   HomePage      │  1. Component mounts
│   (Component)   │     useEffect calls getGalleryPhotos.execute()
└────────┬────────┘
         │
         │ 2. Calls via DI
         ▼
┌─────────────────┐
│GetGalleryPhotos │  3. Use case receives request
│   (Use Case)    │     Calls photoRepository.getAll()
└────────┬────────┘
         │
         │ 4. Interface call
         ▼
┌─────────────────────┐
│  PhotoRepository    │  5. Interface defines contract
│    (Interface)      │
└─────────┬───────────┘
          │
          │ 6. Implementation
          ▼
┌──────────────────────┐
│StaticPhotoRepository │  7. Returns GALLERY_PHOTOS
│  (Implementation)    │     (from infrastructure/config)
└──────────┬───────────┘
           │
           │ 8. Data flows back
           ▼
┌─────────────────┐
│GetGalleryPhotos │  9. Use case returns Photo[]
│   (Use Case)    │
└────────┬────────┘
         │
         │ 10. Returns to component
         ▼
┌─────────────────┐
│   HomePage      │  11. setState with photos
│   (Component)   │      Triggers re-render
└────────┬────────┘
         │
         │ 12. Pass to presentation
         ▼
┌─────────────────┐
│ WeddingGallery  │  13. Renders gallery with photos
│   (Component)   │
└─────────────────┘
```

## 🎯 SOLID in Practice

### Single Responsibility Principle

```
useSwipe Hook
├─ ❌ Detects swipe gestures
├─ ❌ Manages lightbox state
└─ ✅ ONLY detects swipe gestures

SwipeGestureResolver Service
├─ ✅ ONLY calculates swipe direction/velocity
└─ ❌ Doesn't know about UI or React

CarouselNavigator Service
├─ ✅ ONLY handles navigation logic
└─ ❌ Doesn't know about photos or UI
```

### Open/Closed Principle

```
Want to add API-based photo source?

1. Create new implementation:
   class APIPhotoRepository implements PhotoRepository {
     async getAll(): Promise<Photo[]> {
       const response = await fetch('/api/photos');
       return response.json();
     }
   }

2. Wire in composition root:
   const photoRepository = new APIPhotoRepository();
   
3. ✅ No changes to:
   - GetGalleryPhotos use case
   - WeddingGallery component
   - Any other code
```

### Liskov Substitution Principle

```
PhotoRepository interface contract:
- getAll() must return Photo[]
- getById() must return Photo | null

Both implementations respect contract:
✅ StaticPhotoRepository
✅ APIPhotoRepository (if added)

Any code using PhotoRepository works with both!
```

### Interface Segregation Principle

```
✅ Small, focused interfaces:

interface PhotoRepository {
  getAll(): Promise<Photo[]>;
  getById(id: string): Promise<Photo | null>;
}

interface ContentRepository {
  getSectionById(id: string): Promise<Section | null>;
  getAllSections(): Promise<Section[]>;
}

❌ NOT one giant interface:
interface Repository {
  getPhotos, getContent, getEvents, getUsers, ...
}
```

### Dependency Inversion Principle

```
High-level (Use Case):
class GetGalleryPhotos {
  constructor(
    private photoRepository: PhotoRepository  // ← Interface!
  ) {}
}

Low-level (Implementation):
class StaticPhotoRepository implements PhotoRepository {
  // ... concrete implementation
}

Wiring (Composition Root):
const repository = new StaticPhotoRepository();
const useCase = new GetGalleryPhotos(repository);

✅ Use case depends on abstraction
✅ Implementation injected from outside
```

## 📦 Module Boundaries

```
domain/
  └─ Pure TypeScript
     No React, no DOM, no fetch
     Can be used in Node.js, mobile, anywhere

application/
  └─ Pure TypeScript + Domain
     No React, but uses domain entities
     Business logic only

infrastructure/
  └─ Domain interfaces + External tech
     Implements repositories
     Talks to APIs, files, databases

presentation/
  └─ React + Application
     UI components, hooks
     Consumes use cases via DI

app/
  └─ Wiring everything together
     Dependency injection setup
     React Context provider
```

## 🧪 Testing Strategy

```
┌─────────────────────────────────────────────┐
│          What to Test Where                 │
├─────────────────────────────────────────────┤
│                                             │
│  Domain Layer (Unit Tests)                  │
│  ✅ Entity validation logic                 │
│  ✅ Value object calculations               │
│                                             │
│  Application Layer (Unit Tests)             │
│  ✅ Use case logic                          │
│  ✅ Service calculations                    │
│  ✅ Business rules                          │
│                                             │
│  Infrastructure Layer (Integration Tests)   │
│  ⚠️  Repository implementations             │
│  ⚠️  External API calls                     │
│                                             │
│  Presentation Layer (Component Tests)       │
│  ⚠️  Component rendering                    │
│  ⚠️  User interactions                      │
│                                             │
│  Full App (E2E Tests)                       │
│  ⚠️  Complete user flows                    │
│  ⚠️  Cross-browser testing                  │
│                                             │
└─────────────────────────────────────────────┘

✅ = Included in this project
⚠️  = Can be added later
```

## 🔄 Dependency Injection Flow

```
1. main.tsx
   └─ Renders <App />

2. App.tsx
   └─ Calls createDependencies()
   └─ Wraps in <DependencyProvider>

3. dependencies.ts (Composition Root)
   └─ Creates repositories
   └─ Creates use cases with repositories
   └─ Returns dependency object

4. DependencyContext.tsx
   └─ Provides dependencies via React Context

5. HomePage.tsx
   └─ Calls useDependencies()
   └─ Gets getGalleryPhotos use case
   └─ Executes use case
   └─ Renders with data

✅ Single place to wire dependencies (Composition Root)
✅ Easy to swap implementations
✅ Easy to test (inject mocks)
```

## 🎨 Component Hierarchy

```
<App>
  └─ <DependencyProvider>
      └─ <HomePage>
          └─ <WeddingGallery photos={photos}>
              ├─ <MasonryGrid>
              │   └─ <GalleryItem> (×12)
              │       └─ <img loading="lazy" />
              │
              └─ {isOpen && (
                  <Lightbox
                    currentIndex={index}
                    onClose={...}
                    onNext={...}
                  >
                    ├─ Close Button
                    ├─ Previous Button
                    ├─ <img /> (current photo)
                    ├─ Next Button
                    └─ Dots Indicator
                  </Lightbox>
                )}
```

## 🚀 Build & Runtime Flow

```
Development:
npm run dev
  └─ Vite starts dev server
  └─ Loads src/main.tsx
  └─ Hot Module Replacement (HMR) enabled
  └─ TypeScript compilation on-the-fly

Production Build:
npm run build
  └─ TypeScript compilation (tsc)
  └─ Vite bundles (Rollup)
  └─ Tree shaking
  └─ Minification
  └─ Output to dist/
      ├─ index.html
      ├─ assets/
      │   ├─ index-[hash].js
      │   └─ index-[hash].css
      └─ assets/gallery/ (photos)

Runtime:
Browser loads index.html
  └─ Loads bundled JS
  └─ React mounts to #root
  └─ DI setup runs
  └─ App renders
  └─ Photos load lazily as user scrolls
```

---

This architecture ensures:
- ✅ **Separation of Concerns**: Each layer has clear responsibility
- ✅ **Testability**: Business logic isolated and easy to test
- ✅ **Flexibility**: Easy to swap implementations
- ✅ **Maintainability**: Clear structure, easy to navigate
- ✅ **Scalability**: Add features without breaking existing code
