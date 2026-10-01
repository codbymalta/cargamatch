'use client';

import { useRouter } from 'next/navigation';
import { DispatcherNetwork } from '@/src/features/company/pages/DispatcherNetwork/DispatcherNetwork';

export default function DispatcherNetWorkPage() {
    const router = useRouter();

    return (
        <DispatcherNetwork
        onLoginClick={() => router.push('/login')}
        onTerminalClick={() => router.push('/terminal')}
        onRegisterClick={() => router.push('/register')}
        />
    );
}