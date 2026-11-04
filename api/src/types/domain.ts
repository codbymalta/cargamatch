export type UserRole = "motorista" | "despachante";

export interface AuthenticatedUser {
  id: number;
  email: string;
  role: UserRole;
}

export interface LoginInput {
  email: string;
  password: string;
  role: UserRole;
}

export interface CreateDriverInput {
  name: string;
  cnh: string;
  email: string;
  password: string;
  city: string;
  truckType: string;
  plate: string;
  renavam: string;
  capacity: number;
}

export interface CreateDispatcherInput {
  companyName: string;
  cnpj: string;
  email: string;
  password: string;
  phone: string;
}

export interface CreateFreightInput {
  origin: string;
  destination: string;
  cargoType: string;
  containerType: string;
  containerQuantity: number;
  weight: number;
  value: number;
  deadline: string;
}

export type UpdateFreightInput = CreateFreightInput;

export interface CreateInterestInput {
  freightId: number;
}

export interface SelectDriverInput {
  driverId: number;
}
