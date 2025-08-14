# 🚀 Complete Website Generation Guide

You are now in a website project folder that has been pre-configured with all API infrastructure from website-base.

## ⚡ Quick Start (COMPLETE AUTOMATION)

```bash
# 1. Install dependencies & fetch website configuration
npm install && npm run fetch-json

# 2. Use the complete generator prompt below with the JSON
# 3. Website will be ready instantly!
```

Your project already includes all API integrations and data fetching capabilities! Just generate the UI components and you're ready to go.

## 📋 COMPLETE Generator Prompt (Copy-Paste for Perfect Results)

<details>
<summary>👆 Click to expand the COMPLETE generator prompt</summary>

```
**COMPLETE WEBSITE GENERATION - READY TO DEPLOY**

Build the complete website according to project_init.md. Execute these steps in order:

1. **INSTALL DEPENDENCIES FIRST**: Run `npm install lucide-react` to install required icons
2. **UPDATE LAYOUT**: Modify src/app/layout.tsx with WebsiteProvider and proper metadata
3. **UPDATE STYLES**: Update src/app/globals.css with brand colors from JSON
4. **CREATE ALL COMPONENTS**: Generate all required components for enabled sections
5. **UPDATE MAIN PAGE**: Replace src/app/page.tsx with complete layout

**CRITICAL REQUIREMENTS:**
- ✅ Use exact brand colors from JSON: primary, secondary, accent
- ✅ Use lucide-react for all icons (install with npm install lucide-react)
- ✅ Fix LoadingSpinner component: Replace Math.random() with static array to prevent hydration errors
- ✅ Use WebsiteProvider with correct website_id in layout.tsx
- ✅ Create responsive design with Tailwind CSS
- ✅ NO FAKE DATA: Only show real API data or return null for empty sections
- ✅ Use proper TypeScript types from @/types/website
- ✅ Handle loading states with SectionLoader
- ✅ Use Inter font (already configured in Next.js)
- ✅ Fix API error handling to ignore expected 404/500 errors from missing endpoints

**SECTIONS TO IMPLEMENT** (based on content.sections_enabled in JSON):
- Header with navigation & contact info
- Hero section with company description 
- FAQ with business-relevant questions
- News with company updates
- Events with upcoming conferences/workshops
- Gallery with project/company images
- Partners with technology/business partners
- Footer with company info & links

**HYDRATION FIX REQUIRED:**
```typescript
// In LoadingSpinner.tsx, replace Math.random() with:
const widths = ['75%', '85%', '65%', '90%', '70%', '80%'];
style={{ width: widths[i % widths.length] }}
```

**API ERROR HANDLING FIX:**
```typescript
// In websiteContext.tsx, ignore 404/500 errors from optional endpoints:
const error = websiteError && websiteError.includes('Website not found') ? websiteError : null;
```

**NO FAKE DATA PATTERN:**
```typescript
// Every component should follow this pattern:
const dataToDisplay = realApiData || [];
if (loading) return <SectionLoader title="Loading..." />;
if (error) return <div className="text-red-600 text-center py-8">Erreur: {error}</div>;
if (!dataToDisplay || dataToDisplay.length === 0) return null;
```

**METADATA SETUP:**
```typescript
export const metadata: Metadata = {
  title: "[WEBSITE_TITLE] - [DESCRIPTION]",
  description: "[FULL_DESCRIPTION_FROM_JSON]",
  keywords: "[RELEVANT_KEYWORDS]",
};
```

**LAYOUT STRUCTURE:**
```typescript
<html lang="fr"> {/* Use language from JSON */}
  <body className={`${inter.className} antialiased`}>
    <ErrorBoundary>
      <WebsiteProvider websiteId="[WEBSITE_ID_FROM_JSON]">
        {children}
      </WebsiteProvider>
    </ErrorBoundary>
  </body>
</html>
```

**COMPONENT IMPORTS:**
```typescript
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
// ... import only components for enabled sections
```

**KEY SUCCESS FACTORS:**
1. Install lucide-react BEFORE creating components
2. Use static arrays instead of Math.random() for hydration
3. NO fake/fallback data - only show real API data or nothing
4. Handle missing API endpoints gracefully (404/500 errors are normal)
5. Test with `npm run dev` after generation
6. Ensure all TypeScript imports are correct

Here's the JSON configuration:

[INSERT JSON HERE]

Generate the complete, working website now!
```

</details>

## 🔄 Step-by-Step Process

### Step 1: Get JSON Configuration
```bash
npm run fetch-json
```
✅ This automatically detects your website ID and fetches the configuration

### Step 2: Generate Website Components
1. Copy the generator prompt above (click to expand)
2. Replace `[INSERT JSON HERE]` with the JSON from Step 1
3. Send to Claude
4. Claude generates only UI components (API is pre-built!)

### Step 3: Launch Your Website
```bash
npm run dev
```
✅ Your website should be running at `http://localhost:3000`

## 🐛 Troubleshooting (COMPLETE SOLUTIONS)

<details>
<summary>⚠️ Critical Issues & Exact Fixes</summary>

**❌ "Module not found: Can't resolve 'lucide-react'"**
```bash
# SOLUTION: Install missing dependency
npm install lucide-react
```

**❌ "Hydration error - server/client HTML mismatch"**
```typescript
// SOLUTION: Fix LoadingSpinner component
// Replace Math.random() with static array:
const widths = ['75%', '85%', '65%', '90%', '70%', '80%'];
style={{ width: widths[i % widths.length] }}
```

**❌ "Erreur: Internal Server Error" displayed on website**
```typescript
// SOLUTION: Fix API error handling in websiteContext.tsx
// Only show critical errors, ignore 404/500 from missing endpoints:
const error = websiteError && websiteError.includes('Website not found') ? websiteError : null;
```

**❌ Website showing fake/placeholder data**
```typescript
// SOLUTION: Remove all fake data arrays from components
// Replace with: const dataToDisplay = realApiData || [];
// Add: if (!dataToDisplay || dataToDisplay.length === 0) return null;
```

**❌ React Hook errors (useState called conditionally)**
```typescript
// SOLUTION: Move all useState calls to the top of components
// Before any conditional returns or if statements
const [state, setState] = useState(); // ✅ At the top
if (loading) return ...; // ✅ After hooks
```

**❌ "Could not determine website_id"**
- Make sure you're in a folder with UUID format name
- Or run: `node fetch-json.js YOUR_WEBSITE_ID`

**❌ "Network error" when fetching JSON**
- Check your internet connection
- Verify the website ID exists in the API

**❌ Build errors after generation**
- Run `npm run lint` to check for syntax errors
- Ensure all imports are correct
- Check that WebsiteProvider is properly wrapped

**❌ "Hook Errors" in console**
- Verify layout includes `<WebsiteProvider websiteId="...">`
- Check that the website ID matches your folder name

**❌ API data not loading**
- Check `.env.local` exists (copy from `.env.example`)
- Verify API token is included
- Check browser network tab for failed requests
- 404/500 errors are normal for missing endpoints (addresses, faqs, etc.)

**❌ Console shows API 500 errors**
- This is normal! Missing endpoints return 500 errors
- The website handles them gracefully
- Only sections with real data will be displayed

**❌ "Still seeing Next.js default page"**
- Ensure src/app/page.tsx was completely replaced
- Check all component imports are correct
- Restart development server: `npm run dev`

**❌ "TypeScript errors in components"**
- Verify all imports from '@/hooks/useWebsiteData'
- Check component props match TypeScript interfaces
- Ensure useState imports are included where needed

</details>

## 🚀 Performance Features

✅ **Build-time Data Fetching**: Pre-fetch all data during build for faster loading  
✅ **API Caching**: In-memory cache reduces redundant API calls  
✅ **Error Boundaries**: Graceful error handling with recovery options  
✅ **Loading States**: Beautiful loading skeletons and spinners  
✅ **Auto-configuration**: Website ID detected from folder name

## 📚 Reference

<details>
<summary>📦 Available npm Scripts</summary>

```bash
# Development
npm run dev              # Start development server
npm run fetch-json       # Fetch website JSON configuration

# Building  
npm run build           # Build with pre-fetching (recommended)
npm run build:fast      # Build without pre-fetching
npm run prefetch        # Pre-fetch data only

# Utilities
npm run clean           # Clean build artifacts
npm run deploy          # Build and start production server
npm run lint            # Check code quality
```

</details>

<details>
<summary>🎣 All Available Data Hooks</summary>

```typescript
// Website Info
useWebsite()             // General website data
useWebsiteDesign()       // Colors, fonts, branding

// Content Sections  
useWebsiteServices()     // Services offered
useWebsiteProjects()     // Portfolio/projects
useWebsiteFeatures()     // Product features
useWebsiteReviews()      // Customer testimonials
useWebsiteTeamMembers()  // Team/staff info
useWebsitePartners()     // Partner logos/info
useWebsiteFaqs()         // FAQ section
useWebsiteNews()         // News/blog posts
useWebsiteEvents()       // Upcoming events
useWebsiteGallery()      // Image gallery

// Contact & CTA
useWebsiteEmails()       // Contact emails
useWebsitePhones()       // Contact phones  
useWebsiteAddresses()    // Physical addresses
useWebsiteSocialMedias() // Social media links
useWebsiteCallsToAction() // CTA buttons
useWebsiteTargets()      // Target audience info
```

</details>

<details>
<summary>🎨 Pre-built UI Components</summary>

```typescript
// Error Handling
import ErrorBoundary from '@/components/ErrorBoundary';

// Loading States
import { LoadingSpinner, LoadingSkeleton, SectionLoader } from '@/components/LoadingSpinner';

// Usage Example
<ErrorBoundary>
    <SectionLoader title="Loading Services..." />
    </ErrorBoundary>
```

</details>

## Project Structure

This project includes all API infrastructure pre-built:

```
src/
├── app/
│   ├── layout.tsx          # ⚠️ TO BE GENERATED: Root layout with WebsiteProvider
│   ├── page.tsx           # ⚠️ TO BE GENERATED: Main page with components
│   ├── globals.css        # ⚠️ TO BE GENERATED: Brand colors and styles
│   └── api/               # ✅ READY: Complete API routes
│       └── websites/[website_id]/get_objects/[type]/
├── components/             # ⚠️ TO BE GENERATED:
│   ├── Header.tsx         # Navigation header
│   ├── Footer.tsx         # Site footer  
│   ├── Hero.tsx          # Hero section with brand story
│   ├── Services.tsx      # Services using useWebsiteServices()
│   ├── Projects.tsx      # Portfolio using useWebsiteProjects()
│   ├── Team.tsx          # Team using useWebsiteTeamMembers()
│   ├── Partners.tsx      # Partners using useWebsitePartners()
│   ├── Reviews.tsx       # Testimonials using useWebsiteReviews()
│   ├── Features.tsx      # Features using useWebsiteFeatures()
│   ├── FAQ.tsx           # FAQ using useWebsiteFaqs()
│   ├── News.tsx          # News/Blog using useWebsiteNews()
│   ├── Events.tsx        # Events using useWebsiteEvents()
│   ├── Gallery.tsx       # Gallery using useWebsiteGallery()
│   ├── Pricing.tsx       # Pricing plans (custom implementation)
│   └── ContactCTA.tsx    # Contact form and CTA
├── lib/                   # ✅ READY:
│   ├── api.ts            # API client with all methods
│   └── websiteContext.tsx # React context provider
├── hooks/                 # ✅ READY:
│   └── useWebsiteData.ts # All data fetching hooks
├── types/                 # ✅ READY:
│   └── website.ts        # Complete TypeScript types
├── .env.example           # ✅ READY: API configuration
└── package.json          # ✅ READY: Dependencies
```

## Generator Focus

The website generator creates:
✅ **UI Components**: Responsive React components for all sections  
✅ **Brand Styling**: Colors, fonts, and design from JSON  
✅ **Layout Structure**: Professional layouts matching business  
✅ **Data Integration**: Components use pre-built hooks  
✅ **SEO Optimization**: Meta tags and semantic HTML

## What's Already Built

✅ **Complete API Infrastructure**: All 20 endpoints from api_routes.md  
✅ **Type Safety**: Full TypeScript implementation  
✅ **Data Fetching**: React hooks with loading/error states  
✅ **Context Provider**: Centralized data management  
✅ **Error Handling**: Graceful API failure fallbacks  
✅ **Modern Stack**: Next.js 15, React 19, Tailwind CSS 4

## Troubleshooting

**Hook Errors**: Ensure layout is wrapped with `<WebsiteProvider websiteId={websiteId}>`  
**API Issues**: Check `.env.local` has correct `API_TOKEN` if needed  
**Build Errors**: Check for unescaped quotes in JSX  
**TypeScript Errors**: Import types from `@/types/website`

## Example Component Usage

```tsx
import { useWebsiteServices } from '@/hooks/useWebsiteData';
import { WebsiteService } from '@/types/website';

export function Services({ websiteId }: { websiteId: string }) {
    const { data: services, loading, error } = useWebsiteServices(websiteId);

    if (loading) return <div>Loading services...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <section>
      {services?.map((service: WebsiteService) => (
          <div key={service.id}>
          <h3>{service.title}</h3>
          <p>{service.description}</p>
        </div>
      ))}
    </section>
    );
}
```

The generated website is production-ready and optimized for deployment on platforms like Vercel, Netlify, or any Node.js hosting service.