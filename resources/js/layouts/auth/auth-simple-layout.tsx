import { Link } from '@inertiajs/react';
import AppLogoIcon from '@/components/app-logo-icon';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-blue-500 p-6 md:p-10">
            <div className="w-full max-w-sm">
                <div className="flex flex-col gap-8">
                    <div className="flex flex-col items-center gap-4">
                        <Link
                            href={home()}
                            className="flex flex-col items-center gap-2 font-medium"
                        >
                            <span className="text-lg font-extrabold text-white tracking-wide bg-white px-2 py-1 rounded-md shadow-lg italic bold">
                                <span className="text-blue-500 bold text-2xl">KLINIK</span><span className="text-yellow-500 bold text-2xl">SEHAT</span>
                            </span>
                            <span className="sr-only">{title}</span>
                        </Link>

                        
                    </div>
                    {children}
                </div>
            </div>
        </div>
    );
}
