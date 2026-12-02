"use client";

import { Search } from "lucide-react";
import { Input } from "./input";

interface InputSearchProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
}

export default function InputSearch({
    value,
    onChange,
    placeholder = "Rechercher...",
}: InputSearchProps) {
    return (
        <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
                placeholder={placeholder}
                className="pl-10"
                value={value}
                onChange={(e) => onChange(e.target.value)}
            />
        </div>
    );
}