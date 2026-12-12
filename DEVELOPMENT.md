# Development Guide

## 🛠️ Getting Started

### Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open browser
# http://localhost:5173
```

### Development Workflow

```bash
# Run tests in watch mode
npm run test

# Run tests with UI
npm run test:ui

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Adding New Features

### 1. Adding a New Section Component

Following Clean Architecture pattern:

#### Step 1: Define Domain Entity (if needed)
```typescript
// src/domain/entities/YourEntity.ts
export interface YourEntity {
  id: string;
  // ... properties
}
```

#### Step 2: Add Content Configuration
```typescript
// src/infrastructure/config/content.ts
new SectionEntity('your-section', 'your-section-type', 'Title', {
  // ... section data
}),
```

#### Step 3: Create Presentation Component
```typescript
// src/presentation/components/YourSection/YourSection.tsx
import React from 'react';
import styles from './YourSection.module.css';

interface YourSectionProps {
  // ... props
}

export function YourSection({ ... }: YourSectionProps): JSX.Element {
  return (
    <section className={styles.section}>
      {/* ... markup */}
    </section>
  );
}
```

#### Step 4: Add Styles
```css
/* src/presentation/components/YourSection/YourSection.module.css */
.section {
  /* Use design tokens */
  padding: var(--spacing-4);
  background: var(--color-primary);
}
```

#### Step 5: Use in Page
```typescript
// src/presentation/pages/HomePage.tsx
import { YourSection } from '../components/YourSection/YourSection';

// Add to render
<YourSection {...data} />
```

### 2. Adding New Business Logic

#### Use Case Pattern
```typescript
// src/application/use-cases/YourUseCase.ts
import { YourRepository } from '../../domain/repositories/YourRepository';

export class YourUseCase {
  constructor(private readonly repository: YourRepository) {}

  async execute(params: Params): Promise<Result> {
    return await this.repository.yourMethod(params);
  }
}
```

#### Service Pattern (Pure Logic)
```typescript
// src/application/services/YourService.ts
export class YourService {
  calculate(input: Input): Output {
    // Pure business logic
    return result;
  }
}
```

#### Add to DI Container
```typescript
// src/app/dependencies.ts
export function createDependencies() {
  const yourRepository = new YourRepositoryImpl();
  
  return {
    // ... existing
    yourUseCase: new YourUseCase(yourRepository),
  };
}
```

### 3. Adding Custom Hooks

```typescript
// src/presentation/hooks/useYourHook.ts
import { useState, useEffect } from 'react';

export function useYourHook(): YourResult {
  const [state, setState] = useState<YourState>(initialState);

  useEffect(() => {
    // ... effect logic
  }, []);

  return { state };
}
```

### 4. Adding Tests

```typescript
// src/test/services/YourService.test.ts
import { describe, it, expect } from 'vitest';
import { YourService } from '../../application/services/YourService';

describe('YourService', () => {
  const service = new YourService();

  it('should do something', () => {
    const result = service.calculate(input);
    expect(result).toBe(expected);
  });
});
```

## 🎨 Styling Guidelines

### Use Design Tokens

```css
/* ✅ Good */
.component {
  color: var(--color-secondary);
  padding: var(--spacing-3);
  border-radius: var(--radius-lg);
  transition: transform var(--duration-normal) var(--ease-out);
}

/* ❌ Avoid */
.component {
  color: #382014;
  padding: 24px;
  border-radius: 14px;
  transition: transform 300ms cubic-bezier(0, 0, 0.2, 1);
}
```

### CSS Modules Pattern

```css
/* YourComponent.module.css */
.container {
  /* Container styles */
}

.item {
  /* Item styles */
}

.item:hover {
  /* Hover state */
}

.item.active {
  /* Active state */
}

@media (min-width: 1024px) {
  .container {
    /* Desktop overrides */
  }
}
```

### Responsive Breakpoints

```css
/* Mobile first */
.element {
  /* Mobile styles (default) */
}

@media (min-width: 640px) {
  /* Tablet */
}

@media (min-width: 1024px) {
  /* Desktop */
}

@media (min-width: 1440px) {
  /* Wide desktop */
}
```

## 🧪 Testing Guidelines

### What to Test

✅ **Test:**
- Business logic (use cases, services)
- Calculations and transformations
- Navigation logic
- State management logic

❌ **Don't Test:**
- UI rendering (leave to E2E)
- CSS styles
- Third-party libraries

### Test Structure

```typescript
describe('ComponentOrService', () => {
  describe('method/feature name', () => {
    it('should handle normal case', () => {
      // Arrange
      const input = createInput();
      
      // Act
      const result = service.method(input);
      
      // Assert
      expect(result).toBe(expected);
    });

    it('should handle edge case', () => {
      // ...
    });

    it('should throw error for invalid input', () => {
      expect(() => service.method(invalid)).toThrow();
    });
  });
});
```

## 🔍 Debugging Tips

### React DevTools

Install React DevTools browser extension for component inspection.

### TypeScript Errors

```bash
# Check TypeScript errors
npx tsc --noEmit
```

### Common Issues

#### Issue: "Module not found"
**Solution:** Check import paths, ensure file exists, restart dev server

#### Issue: CSS not updating
**Solution:** Clear Vite cache, restart dev server
```bash
rm -rf node_modules/.vite
npm run dev
```

#### Issue: Tests failing
**Solution:** Check test setup file exists
```bash
# Should exist: src/test/setup.ts
```

## 📦 Build & Deploy

### Production Build

```bash
# Build
npm run build

# Output: dist/
# - Optimized and minified
# - Ready for static hosting
```

### Preview Production Build

```bash
npm run preview
# http://localhost:4173
```

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Netlify

```bash
# Build command: npm run build
# Publish directory: dist
```

## 🎯 Code Quality Checklist

Before committing:

- [ ] TypeScript compiles without errors
- [ ] All tests passing
- [ ] No console.log() in code
- [ ] Components have proper TypeScript interfaces
- [ ] CSS uses design tokens, not hardcoded values
- [ ] New features have tests (if business logic)
- [ ] README updated (if needed)
- [ ] Accessibility considered (ARIA, keyboard nav)

## 📐 Architecture Rules

### Dependency Flow

```
Presentation → Application → Domain
                ↑
           Infrastructure
```

**Rules:**
1. Domain has NO dependencies (pure business logic)
2. Application depends only on Domain
3. Infrastructure implements Domain/Application interfaces
4. Presentation depends on Application (via DI)
5. All dependencies injected at Composition Root (app/)

### File Naming

- **Components**: PascalCase (e.g., `WeddingGallery.tsx`)
- **Hooks**: camelCase with 'use' prefix (e.g., `useLightbox.ts`)
- **Services**: PascalCase (e.g., `CarouselNavigator.ts`)
- **CSS Modules**: Component name + `.module.css`
- **Tests**: Same name as file + `.test.ts`

## 🚀 Performance Tips

### Image Optimization

```typescript
// Use lazy loading
<img loading="lazy" ... />

// Provide aspect-ratio to prevent layout shift
<img 
  style={{ aspectRatio: '800 / 1200' }}
  ... 
/>
```

### Code Splitting (Future)

```typescript
// Lazy load heavy components
const HeavyComponent = React.lazy(() => import('./HeavyComponent'));

<Suspense fallback={<Loader />}>
  <HeavyComponent />
</Suspense>
```

### Bundle Analysis

```bash
# Install
npm install --save-dev rollup-plugin-visualizer

# Add to vite.config.ts and build
# Opens bundle visualization
```

## 🎨 Design Token Reference

Quick reference for most-used tokens:

```css
/* Colors */
var(--color-primary)      /* #f2f1eb - cream background */
var(--color-secondary)    /* #382014 - dark brown text */
var(--color-white)        /* #ffffff */

/* Spacing */
var(--spacing-1)          /* 8px */
var(--spacing-2)          /* 16px */
var(--spacing-3)          /* 24px */
var(--spacing-4)          /* 32px */

/* Typography */
var(--font-script)        /* Great Vibes */
var(--font-body)          /* Glacial Indifference */
var(--font-size-2xl)      /* 24px */
var(--font-size-3xl)      /* 32px */

/* Border Radius */
var(--radius-lg)          /* 14px - for gallery photos */
var(--radius-2xl)         /* 24px - for containers */

/* Animation */
var(--duration-normal)    /* 300ms */
var(--ease-out)          /* cubic-bezier(0, 0, 0.2, 1) */
```

## 📚 Learning Resources

### Clean Architecture
- [Clean Architecture by Uncle Bob](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [Domain-Driven Design](https://martinfowler.com/bliki/DomainDrivenDesign.html)

### React Best Practices
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)
- [React Hooks Documentation](https://react.dev/reference/react)

### Testing
- [Vitest Documentation](https://vitest.dev/)
- [Testing Library](https://testing-library.com/docs/react-testing-library/intro/)

---

Happy coding! 🎉
