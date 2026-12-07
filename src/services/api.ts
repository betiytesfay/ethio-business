import { Business, Category } from '../types';
import { BUSINESSES } from '../data/businesses';
import { CATEGORIES } from '../data/categories';

const API_BASE_URL = 'http://10.0.2.2:5000/api'; // Android emulator / default API host

export interface BusinessListResponse {
  businesses: Business[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export const ApiService = {
  // Health check
  checkHealth: async (): Promise<{ status: string }> => {
    try {
      const res = await fetch(`${API_BASE_URL}/health`, { signal: AbortSignal.timeout(3000) });
      return await res.json();
    } catch {
      return { status: 'offline-mode' };
    }
  },

  // Get categories
  getCategories: async (): Promise<Category[]> => {
    try {
      const res = await fetch(`${API_BASE_URL}/categories`, { signal: AbortSignal.timeout(3000) });
      if (res.ok) {
        return await res.json();
      }
    } catch {
      // fallback to offline seed
    }
    return CATEGORIES;
  },

  // Query businesses with search, category, city, pagination
  getBusinesses: async (params?: {
    search?: string;
    category?: string;
    city?: string;
    page?: number;
    limit?: number;
  }): Promise<BusinessListResponse> => {
    const { search = '', category = '', city = '', page = 1, limit = 12 } = params || {};

    try {
      const query = new URLSearchParams();
      if (search) query.append('search', search);
      if (category && category !== 'ሁሉም ዘርፎች (All)') query.append('category', category);
      if (city && city !== 'ሁሉም ከተሞች (All Cities)') query.append('city', city);
      query.append('page', String(page));
      query.append('limit', String(limit));

      const res = await fetch(`${API_BASE_URL}/businesses?${query.toString()}`, {
        signal: AbortSignal.timeout(3000),
      });

      if (res.ok) {
        const data = await res.json();
        return data;
      }
    } catch {
      // Fallback to local high-fidelity whitelist
    }

    // Local filtering
    let filtered = [...BUSINESSES];

    if (search.trim()) {
      const q = search.toLowerCase().trim();
      filtered = filtered.filter(
        b =>
          b.name.toLowerCase().includes(q) ||
          b.description.toLowerCase().includes(q) ||
          (b.englishName && b.englishName.toLowerCase().includes(q))
      );
    }

    if (category && category !== 'ሁሉም ዘርፎች (All)') {
      filtered = filtered.filter(b => b.category.includes(category) || category.includes(b.category));
    }

    if (city && city !== 'ሁሉም ከተሞች (All Cities)') {
      filtered = filtered.filter(b => b.city.includes(city) || city.includes(b.city));
    }

    const total = filtered.length;
    const startIndex = (page - 1) * limit;
    const paginated = filtered.slice(startIndex, startIndex + limit);

    return {
      businesses: paginated,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit) || 1,
      },
    };
  },

  // Get business by ID
  getBusinessById: async (id: number): Promise<Business | null> => {
    try {
      const res = await fetch(`${API_BASE_URL}/businesses/${id}`, { signal: AbortSignal.timeout(3000) });
      if (res.ok) {
        return await res.json();
      }
    } catch {
      // Fallback
    }

    const found = BUSINESSES.find(b => b.id === Number(id));
    return found || null;
  },
};

