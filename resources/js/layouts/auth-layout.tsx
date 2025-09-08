import AuthLayoutTemplate from '@/layouts/auth/auth-simple-layout';

interface AuthLayoutProps {
    children: React.ReactNode;
    title: string;
    description: string;
    hideLogo?: boolean;
    className?: string;
}

export default function AuthLayout({ children, title, description, hideLogo, className = '' }: AuthLayoutProps) {
    return (
        <AuthLayoutTemplate 
            title={title} 
            description={description} 
            hideLogo={hideLogo}
            className={className}
        >
            {children}
        </AuthLayoutTemplate>
    );
}