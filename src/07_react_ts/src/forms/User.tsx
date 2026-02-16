import { useState, type ChangeEventHandler, type MouseEventHandler } from "react";
import Input from "../components/Input";
import Button from "../components/Button";

export type UserFormState = {
    name: string,
    username: string,
}

const InitialValue: UserFormState = {
    name: '',
    username: '',
}

interface UserFormProps {
    handleSubmit: (user: UserFormState) => void;
}

export default function UserForm ({handleSubmit}: UserFormProps) {

    const [form, setForm] = useState(InitialValue);
    
    const handleInputChange: ChangeEventHandler<HTMLInputElement> = (e) => {
        
        const name = e.target.name as keyof UserFormState;
        setForm({...form, [name]: e.target.value})
    
        console.log(e.target.value);
    };

    const handleClick: MouseEventHandler<HTMLButtonElement> = (e) => {
        e.preventDefault();
        handleSubmit(form);
        // console.log(form);
        setForm(InitialValue);
    };

    return (
    <>
        <Input value={form.name} name="name" placeholder="Name" handleChange={handleInputChange}></Input>
        <Input value={form.username} name="username" placeholder="User Name" handleChange={handleInputChange}></Input>
        <Button handleClick={handleClick}>Send</Button>
    </>
    );
}