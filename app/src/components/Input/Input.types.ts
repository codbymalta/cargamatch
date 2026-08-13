import type { HtmlHTMLAttributes, InputHTMLAttributes } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement>{
    
    type?: string;
    placeholder?: string;
    value?: string;
    onCharge?: (event: React.ChangeEvent<HTMLImageElement>) => void;
}