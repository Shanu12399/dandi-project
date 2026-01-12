export const HTTP_METHODS = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'] as const;

export const METHOD_COLORS = {
  GET: 'bg-green-100 text-green-800',
  POST: 'bg-blue-100 text-blue-800',
  PUT: 'bg-yellow-100 text-yellow-800',
  PATCH: 'bg-orange-100 text-orange-800',
  DELETE: 'bg-red-100 text-red-800',
} as const;

export const API_LIMIT = 1000;
export const TOAST_DURATION = 3000;

export const SIDEBAR_WIDTH = {
  COLLAPSED: 80,
  EXPANDED: 256,
} as const;
