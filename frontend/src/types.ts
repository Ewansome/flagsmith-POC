export interface Feature {
  enabled: boolean;
  value: string | number | boolean | null;
}

export interface FeaturesResponse {
  features: Record<string, Feature>;
}

export interface LoginResponse {
  user_id: string;
  display_name: string;
}
