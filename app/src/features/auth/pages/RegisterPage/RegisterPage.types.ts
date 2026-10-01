export interface DriverRegisterFormData {
    name: string;
    email: string;
    cnh: string;
    city: string;
    truckType: string;
    plate: string;
    renavam: string;
    capacity: string;
    password: string;
    confirmPassword: string;
}

export interface DispatcherRegisterFormData {
    companyName: string;
    cnpj: string;
    email: string;
    phone: string;
    password: string;
    confirmPassword: string;
}
