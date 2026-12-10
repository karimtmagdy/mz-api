export interface CustomerProfileFields {
  accountId: string;
  firstName: string;
  lastName: string;
  phone?: string;
}

export interface CustomerProfileProps extends CustomerProfileFields {}
