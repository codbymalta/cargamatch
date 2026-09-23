export interface DriverRegisterFormData{
    name: string;
    email: string;
    cnh: string;
    renavam: string;
    plate: string;
    city: string;
    truckType: string;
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