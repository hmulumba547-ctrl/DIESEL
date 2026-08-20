export type TrackedActionType =
  | 'LOGIN'
  | 'REGISTER'
  | 'LOGOUT'
  | 'VIEW_MATCH'
  | 'VIEW_LIVE_MATCH'
  | 'VIEW_ANALYSIS'
  | 'ADD_FAVORITE'
  | 'REMOVE_FAVORITE'
  | 'PREMIUM_UPGRADE'
  | 'PREMIUM_EXPIRY'
  | 'SEARCH'
  | 'FEATURE_USE'
  | 'ADMIN_ACTION';

export interface AnalyticsEventPayload {
  actionType: TrackedActionType;
  targetId?: string;
  targetTitle?: string;
  category?: string;
  result?: 'SUCCESS' | 'FAILED' | 'VIEWED' | 'UPDATED';
}

export async function trackEvent(payload: AnalyticsEventPayload): Promise<void> {
  try {
    const token = localStorage.getItem('dx_token');
    await fetch('/api/analytics/event', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      },
      body: JSON.stringify(payload)
    });
  } catch (err) {
    // Fail silently in background to not block user interaction
    console.debug('[Analytics] Silent error:', err);
  }
}
