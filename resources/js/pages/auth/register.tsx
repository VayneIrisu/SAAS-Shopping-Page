import { Head } from '@inertiajs/react';
import TextLink from '@/components/text-link';
import { login } from '@/routes';

export default function Register() {
    return (
        <>
            <Head title="Register" />
            <div className="text-center">
                <p className="text-sm text-muted-foreground">
                    Registrasi tidak tersedia. Silakan hubungi admin.
                </p>
                <TextLink href={login()} className="mt-4">
                    Kembali ke Login
                </TextLink>
            </div>
        </>
    );
}

Register.layout = {
    title: 'Registrasi Tidak Tersedia',
    description: 'Registrasi hanya untuk admin',
};
