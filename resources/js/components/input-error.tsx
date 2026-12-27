import * as React from 'react';

interface InputErrorProps extends React.HTMLAttributes<HTMLParagraphElement> {
    message?: string;
}

function InputError({ message, className, ...props }: InputErrorProps) {
    if (!message) {
        return null;
    }
    return <p className={`text-sm text-red-600 ${className}`} {...props}>{message}</p>;
}

export { InputError };
