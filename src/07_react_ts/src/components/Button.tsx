import type { ReactNode, MouseEventHandler } from "react";

interface ButtonPorps {
    children: ReactNode,
    handleClick: MouseEventHandler<HTMLButtonElement>;
}

export default function Button({children, handleClick}: ButtonPorps) {
    return (
        <button 
            onClick={handleClick}
            className="button is-primary"
        >
            {children}
        </button>
    )
}