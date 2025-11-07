# Backend API Integration

This directory contains all the backend API integration logic for the T-shirt e-commerce application.

## Configuration

### Environment Variables

Create a `.env.local` file in the root of the project with the following:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

For production, update this to your production backend URL:
```env
NEXT_PUBLIC_API_URL=https://your-backend-domain.com/api
```

## API Structure

### Core Files

- `config.ts` - API configuration and URL management
- `api.ts` - Base API client with HTTP methods (GET, POST, PUT, PATCH, DELETE)
- `types.ts` - TypeScript type definitions for API responses

### API Modules

- `api/tshirts.ts` - T-shirt related API calls
- `api/cart.ts` - Shopping cart API calls
- `api/designs.ts` - Design/customization API calls

## Usage

### Using API Clients Directly

```typescript
import { tshirtsApi } from '@/lib/api/tshirts';
import { cartApi } from '@/lib/api/cart';

// Get all T-shirts
const tshirts = await tshirtsApi.getAll();

// Add to cart
await cartApi.addToCart({
  tshirtId: '123',
  color: '#ffffff',
  size: 'M',
  quantity: 1,
});
```

### Using React Hooks

```typescript
import { useCart } from '@/hooks/useCart';
import { useApi } from '@/hooks/useApi';

// In a component
const { cart, itemCount, addToCart, loading, error } = useCart();

// Add item to cart
await addToCart({
  tshirtId: '123',
  color: '#ffffff',
  size: 'M',
  quantity: 1,
});
```

## API Endpoints

### T-Shirts
- `GET /api/tshirts` - Get all T-shirts
- `GET /api/tshirts/:id` - Get T-shirt by ID
- `POST /api/tshirts` - Create T-shirt (admin)
- `PUT /api/tshirts/:id` - Update T-shirt (admin)
- `DELETE /api/tshirts/:id` - Delete T-shirt (admin)

### Cart
- `GET /api/cart` - Get current cart
- `POST /api/cart/items` - Add item to cart
- `PATCH /api/cart/items/:id` - Update cart item
- `DELETE /api/cart/items/:id` - Remove item from cart
- `DELETE /api/cart` - Clear cart
- `GET /api/cart/count` - Get cart item count

### Designs
- `GET /api/designs` - Get all user designs
- `GET /api/designs/:id` - Get design by ID
- `POST /api/designs` - Save design
- `PUT /api/designs/:id` - Update design
- `DELETE /api/designs/:id` - Delete design
- `GET /api/designs/:id/download` - Download design as image

## Error Handling

All API calls return standardized error objects:

```typescript
interface ApiError {
  message: string;
  status?: number;
  errors?: Record<string, string[]>;
}
```

The API client automatically handles:
- Request timeouts (30 seconds)
- HTTP error responses
- JSON parsing errors
- Network errors

## Authentication

Authentication tokens are automatically included in requests from `localStorage.getItem('authToken')`. Make sure to set the token when the user logs in:

```typescript
localStorage.setItem('authToken', 'your-jwt-token');
```

## Fallback Behavior

If the backend is not available or returns an error, the application will:
1. Show appropriate error messages
2. Fall back to empty states
3. Allow retry actions
4. Log errors to console for debugging

