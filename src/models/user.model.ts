export interface User {
  id: string;
  name: string;
  email: string;
  tier: 'REGULAR' | 'GOLD' | 'VIP';
}
