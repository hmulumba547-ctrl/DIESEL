export type UserRole = 'FREE' | 'PREMIUM' | 'ADMIN';
export type AccountStatus = 'ACTIVE' | 'BLOCKED' | 'PENDING_VERIFICATION';

export interface UserSubscription {
  planId: string;
  planName: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
  autoRenew: boolean;
  pricePaid: number;
  currency: string;
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  countryCode: string;
  profilePhoto?: string;
  emailVerified: boolean;
  phoneVerified: boolean;
  role: UserRole;
  accountStatus: AccountStatus;
  subscription?: UserSubscription;
  createdAt: string;
  updatedAt: string;
  lastLoginAt?: string;
}

export interface AuthSession {
  token: string;
  refreshToken: string;
  expiresAt: number;
  user: User;
}

export interface LoginCredentials {
  identifier: string; // email or phone
  password?: string;
  rememberMe?: boolean;
}

export interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  countryCode: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
}

export interface ResetPasswordData {
  identifier: string;
  code: string;
  newPassword: string;
}

export interface AuthResponse {
  success: boolean;
  message?: string;
  session?: AuthSession;
  user?: User;
  requiresEmailVerification?: boolean;
  requiresPhoneOtp?: boolean;
}
