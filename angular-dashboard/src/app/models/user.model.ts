export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
}

export interface RegisteredUser extends User {
  password: string;
}
