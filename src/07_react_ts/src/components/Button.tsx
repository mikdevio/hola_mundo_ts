import type { ReactNode } from "react";

interface ButtonPorps {
    children: ReactNode,
}

export default function Button({children}: ButtonPorps) {
    return (
        <button className="button is-primary"> {children}</button>
    )
}