export interface Metrics {
  totalUsers: number;
  notificationSubscribers: number;
  todayScans: number;
  languageDistribution: {
    [key: string]: number;
  };
  newUsersToday: number;
  retention: {
    day2: RetentionData;
    day7: RetentionData;
  };
  avgScansPerUser: number;
  usersWith5PlusScans: number;
}

export interface RetentionData {
  registered: number;
  returned: number;
  percentage: number;
}

export interface PromoCode {
  id: string;
  code: string;
  isActive: boolean;
  isUsed: boolean;
  createdAt?: string;
  usedAt?: string;
  [key: string]: any;
}

export interface CreatePromoCodeDto {
  code: string;
  isActive?: boolean;
}
