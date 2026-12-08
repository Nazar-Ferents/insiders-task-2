import React from 'react';
import {Metadata} from "next";

export const metadata: Metadata = {
    title: 'Register Page'
}
type Props = { children: React.ReactNode }
const RegisterLayout = ({children}: Props) => {
    return (
        <>

            {children}

        </>
    );
};

export default RegisterLayout;