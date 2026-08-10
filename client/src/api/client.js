/**
 * API fetch wrappers for I Rent U Rent REST backend
 */

const BASE_URL = '/api';

export async function fetchProperties(filters = {}) {
  const queryParams = new URLSearchParams();
  
  if (filters.status && filters.status !== 'All') queryParams.append('status', filters.status);
  if (filters.city && filters.city !== 'All') queryParams.append('city', filters.city);
  if (filters.type && filters.type !== 'All') queryParams.append('type', filters.type);
  if (filters.minBeds) queryParams.append('minBeds', filters.minBeds);
  if (filters.maxRent) queryParams.append('maxRent', filters.maxRent);
  if (filters.minBaths) queryParams.append('minBaths', filters.minBaths);
  if (filters.search) queryParams.append('search', filters.search);
  if (filters.page) queryParams.append('page', filters.page);
  if (filters.limit) queryParams.append('limit', filters.limit);
  if (filters.sortBy) queryParams.append('sortBy', filters.sortBy);

  const response = await fetch(`${BASE_URL}/properties?${queryParams.toString()}`);
  if (!response.ok) {
    throw new Error('Failed to fetch properties');
  }
  return response.json();
}

export async function fetchAvailableProperties() {
  const response = await fetch(`${BASE_URL}/properties/available`);
  if (!response.ok) {
    throw new Error('Failed to fetch available properties');
  }
  return response.json();
}

export async function fetchPropertyById(id) {
  const response = await fetch(`${BASE_URL}/properties/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch property details');
  }
  return response.json();
}

export async function fetchStats() {
  const response = await fetch(`${BASE_URL}/properties/stats`);
  if (!response.ok) {
    throw new Error('Failed to fetch portfolio stats');
  }
  return response.json();
}

export async function fetchCities() {
  const response = await fetch(`${BASE_URL}/cities`);
  if (!response.ok) {
    throw new Error('Failed to fetch cities list');
  }
  return response.json();
}
