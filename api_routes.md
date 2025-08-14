# Get Object Route Documentation

## Overview
The `get_object` route is a dynamic API endpoint that retrieves various types of data associated with a specific website. It provides a unified interface to access different website-related objects through a single endpoint.

## Route Definition
```
GET /websites/{website_id}/get_objects/{type}
```

## Parameters

### Path Parameters
- **website_id** (string, required): The unique identifier of the website (UUID format)
- **type** (string, required): The type of object to retrieve

## Complete Input/Output Specifications

### Input Validation
- `website_id` must be a valid UUID that exists in the websites table
- `type` must be one of the supported object types listed below
- Invalid `website_id` will return 404 (handled by Laravel model binding)
- Invalid `type` will return 400 with error message

### Supported Object Types with Database Details

#### 1. **emails** → `website_emails` table
**Input**: `GET /websites/{uuid}/get_objects/emails`
**Output Structure**:
```json
[
  {
    "id": 1,
    "website_id": "uuid",
    "email_address": "contact@example.com",
    "type": "primary|secondary|support",
    "created_at": "2023-01-01T00:00:00.000000Z"
  }
]
```

#### 2. **addresses** → `website_addresses` table
**Input**: `GET /websites/{uuid}/get_objects/addresses`
**Output Structure**:
```json
[
  {
    "id": 1,
    "website_id": "uuid",
    "street_1": "123 Main St",
    "street_2": "Suite 100",
    "city": "New York",
    "state": "NY",
    "postal_code": "10001",
    "country": "USA",
    "created_at": "2023-01-01T00:00:00.000000Z"
  }
]
```

#### 3. **calls_to_action** → `website_calls_to_action` table
**Input**: `GET /websites/{uuid}/get_objects/calls_to_action`
**Output Structure**:
```json
[
  {
    "id": 1,
    "website_id": "uuid",
    "headline": "Get Started Today!",
    "button_text": "Sign Up Now",
    "button_link": "https://example.com/signup",
    "created_at": "2023-01-01T00:00:00.000000Z"
  }
]
```

#### 4. **events** → `website_events` table
**Input**: `GET /websites/{uuid}/get_objects/events`
**Output Structure**:
```json
[
  {
    "id": 1,
    "website_id": "uuid",
    "title": "Product Launch Event",
    "description": "Join us for the launch of our new product",
    "datetime": "2023-12-25T18:00:00",
    "duration": 120,
    "registration_link": "https://example.com/register",
    "created_at": "2023-01-01T00:00:00.000000Z"
  }
]
```

#### 5. **faqs** → `website_faqs` table
**Input**: `GET /websites/{uuid}/get_objects/faqs`
**Output Structure**:
```json
[
  {
    "id": 1,
    "website_id": "uuid",
    "question": "How does your service work?",
    "answer": "Our service works by...",
    "created_at": "2023-01-01T00:00:00.000000Z"
  }
]
```

#### 6. **features** → `website_features` table
**Input**: `GET /websites/{uuid}/get_objects/features`
**Output Structure**:
```json
[
  {
    "id": 1,
    "website_id": "uuid",
    "title": "Advanced Analytics",
    "description": "Get detailed insights about your performance",
    "icon": "chart-bar",
    "created_at": "2023-01-01T00:00:00.000000Z"
  }
]
```

#### 7. **gallery** → `website_gallery` table
**Input**: `GET /websites/{uuid}/get_objects/gallery`
**Output Structure**:
```json
[
  {
    "id": 1,
    "website_id": "uuid",
    "url": "https://example.com/images/photo1.jpg",
    "caption": "Our team at work",
    "created_at": "2023-01-01T00:00:00.000000Z"
  }
]
```

#### 8. **news** → `website_news` table
**Input**: `GET /websites/{uuid}/get_objects/news`
**Output Structure**:
```json
[
  {
    "id": 1,
    "website_id": "uuid",
    "title": "Company Milestone Achieved",
    "content": "We are excited to announce...",
    "summary": "Brief summary of the news",
    "datetime": "2023-01-01T00:00:00",
    "created_at": "2023-01-01T00:00:00.000000Z"
  }
]
```

#### 9. **partners** → `website_partners` table
**Input**: `GET /websites/{uuid}/get_objects/partners`
**Output Structure**:
```json
[
  {
    "id": 1,
    "website_id": "uuid",
    "title": "Tech Corp",
    "url": "https://techcorp.com",
    "logo": "https://example.com/logos/techcorp.png",
    "created_at": "2023-01-01T00:00:00.000000Z"
  }
]
```

#### 10. **projects** → `website_projects` table
**Input**: `GET /websites/{uuid}/get_objects/projects`
**Output Structure**:
```json
[
  {
    "id": 1,
    "website_id": "uuid",
    "title": "E-commerce Platform",
    "description": "Built a comprehensive e-commerce solution",
    "image": "https://example.com/projects/ecommerce.jpg",
    "created_at": "2023-01-01T00:00:00.000000Z"
  }
]
```

#### 11. **reviews** → `website_reviews` table
**Input**: `GET /websites/{uuid}/get_objects/reviews`
**Output Structure**:
```json
[
  {
    "id": 1,
    "website_id": "uuid",
    "author": "John Doe",
    "text": "Excellent service, highly recommended!",
    "photo": "https://example.com/photos/john.jpg",
    "created_at": "2023-01-01T00:00:00.000000Z"
  }
]
```

#### 12. **services** → `website_services` table
**Input**: `GET /websites/{uuid}/get_objects/services`
**Output Structure**:
```json
[
  {
    "id": 1,
    "website_id": "uuid",
    "title": "Web Development",
    "description": "Full-stack web development services",
    "image": "https://example.com/services/webdev.jpg",
    "created_at": "2023-01-01T00:00:00.000000Z"
  }
]
```

#### 13. **social_medias** → `website_social_medias` table
**Input**: `GET /websites/{uuid}/get_objects/social_medias`
**Output Structure**:
```json
[
  {
    "id": 1,
    "website_id": "uuid",
    "social_media": "twitter",
    "username": "@example",
    "created_at": "2023-01-01T00:00:00.000000Z"
  }
]
```

#### 14. **targets** → `website_targets` table
**Input**: `GET /websites/{uuid}/get_objects/targets`
**Output Structure**:
```json
[
  {
    "id": 1,
    "website_id": "uuid",
    "age_range": "25-34",
    "professions": "Software developers, designers",
    "interests": "Technology, innovation, startups",
    "challenges": "Finding reliable tech solutions",
    "created_at": "2023-01-01T00:00:00.000000Z"
  }
]
```

#### 15. **team_members** → `website_team_members` table
**Input**: `GET /websites/{uuid}/get_objects/team_members`
**Output Structure**:
```json
[
  {
    "id": 1,
    "website_id": "uuid",
    "name": "Jane Smith",
    "role": "CEO & Founder",
    "bio": "Jane has 15 years of experience in tech...",
    "photo_url": "https://example.com/team/jane.jpg",
    "created_at": "2023-01-01T00:00:00.000000Z"
  }
]
```

#### 16. **phones** → `website_phones` table
**Input**: `GET /websites/{uuid}/get_objects/phones`
**Output Structure**:
```json
[
  {
    "id": 1,
    "website_id": "uuid",
    "phone_number": "+1-555-123-4567",
    "type": "primary|secondary|fax|mobile",
    "created_at": "2023-01-01T00:00:00.000000Z"
  }
]
```

### Special Object Types

#### 17. **logo** → Supabase Storage Redirect
**Input**: `GET /websites/{uuid}/get_objects/logo`
**Output**: `302 Redirect`
```
Location: https://qfyxqafyglhgjmpyugot.supabase.co/storage/v1/object/public/logos/{website_id}.png
```

#### 18. **general** → `websites` table (complete record)
**Input**: `GET /websites/{uuid}/get_objects/general`
**Output Structure**:
```json
{
  "id": "uuid",
  "user_id": "uuid",
  "subscription_plan": "pro",
  "title": "My Awesome Website",
  "description": "A description of the website",
  "objectives": ["increase_sales", "build_brand"],
  "voice_tone": "warm",
  "brand_values": "Innovation, quality, customer service",
  "brand_story": "Our story began in...",
  "features_selected": ["blog", "ecommerce", "contact_form"],
  "tld": ".com",
  "has_logo": true,
  "domain_name": "example.com",
  "seo_tags": "business, technology, services",
  "desactivated_at": null,
  "creation_year": "2023",
  "legal_status": "LLC",
  "business_sector": "Technology",
  "location": "New York, USA",
  "coverage_zone": "North America",
  "logo_url": "https://example.com/logo.png",
  "domain_type": "primary",
  "unlocked_at": "2023-01-01T10:00:00.000000Z",
  "created_at": "2023-01-01T00:00:00.000000Z",
  "updated_at": "2023-01-01T00:00:00.000000Z"
}
```

#### 19. **website** → Same as `general` (alias)
**Input**: `GET /websites/{uuid}/get_objects/website`
**Output**: Identical to `general` type

#### 20. **design** → `website_designs` table (first record only)
**Input**: `GET /websites/{uuid}/get_objects/design`
**Output Structure**:
```json
{
  "id": 1,
  "website_id": "uuid",
  "primary_color": "#007bff",
  "secondary_color": "#6c757d",
  "accent_color": "#28a745",
  "font": "Inter",
  "voice_tone": "professional",
  "primary_color_contrast": "#ffffff",
  "secondary_color_contrast": "#ffffff",
  "accent_color_contrast": "#ffffff",
  "created_at": "2023-01-01T00:00:00.000000Z"
}

```

## Error Responses

### Invalid Object Type (400)
```json
{
  "error": "Invalid object type requested."
}
```

### Relationship Not Found (404)
```json
{
  "error": "Relationship 'invalid_type' not defined."
}
```

### Website Not Found (404)
Laravel's model binding automatically returns 404 when website_id doesn't exist.

## Complete Input Type Summary

### Valid Input Types (20 total):
1. `emails` - Returns array of email records
2. `addresses` - Returns array of address records
3. `calls_to_action` - Returns array of CTA records
4. `events` - Returns array of event records
5. `faqs` - Returns array of FAQ records
6. `features` - Returns array of feature records
7. `gallery` - Returns array of gallery records
8. `news` - Returns array of news records
9. `partners` - Returns array of partner records
10. `projects` - Returns array of project records
11. `reviews` - Returns array of review records
12. `services` - Returns array of service records
13. `social_medias` - Returns array of social media records
14. `targets` - Returns array of target audience records
15. `team_members` - Returns array of team member records
16. `phones` - Returns array of phone records
17. `logo` - Returns 302 redirect to logo image
18. `general` - Returns complete website object
19. `website` - Returns complete website object (alias)
20. `design` - Returns first design object

### Data Consistency Notes:
- All relationship arrays can be empty `[]` if no records exist
- All timestamps are in ISO 8601 format with timezone
- UUID fields are always strings in standard UUID format
- Nullable fields may contain `null` values
- Array fields (objectives, features_selected) are returned as JSON arrays

## Usage Examples

### Get Website Emails
```bash
curl -X GET "https://api.example.com/websites/123e4567-e89b-12d3-a456-426614174000/get_objects/emails"
```

### Get Website Logo (Redirect)
```bash
curl -X GET "https://api.example.com/websites/123e4567-e89b-12d3-a456-426614174000/get_objects/logo"
```

### Get Complete Website Data
```bash
curl -X GET "https://api.example.com/websites/123e4567-e89b-12d3-a456-426614174000/get_objects/general"
```

### Get Website Design
```bash
curl -X GET "https://api.example.com/websites/123e4567-e89b-12d3-a456-426614174000/get_objects/design"
```

## Implementation Details

### Route Location
- **File**: `routes/api.php`
- **Route Name**: `get_object`
- **Controller**: `App\Http\Controllers\ApiController@get_object`

### Controller Method
- **File**: `app/Http/Controllers/ApiController.php:28`
- **Method**: `get_object(Website $el, $type)`

### Security Considerations
- The route uses Laravel's model binding for automatic website validation
- Only predefined object types are allowed to prevent unauthorized data access
- Invalid types return appropriate error responses

### Database Relationships
The route leverages Eloquent relationships defined in the `Website` model to retrieve associated data efficiently.

## Notes
- The route automatically validates that the requested website exists through Laravel's route model binding
- For relationship data, the method checks if the relationship exists on the model before attempting to access it
- The logo type provides a direct redirect to the Supabase storage URL
- Empty relationships will return an empty array rather than an error