export default function AppLogo({ className = '' }: { className?: string }) {
    return (
        <div className={`flex items-center mb-2 justify-center w-max ${className}`}>
            <img 
                src="/assets/logo.png" 
                alt="Logo" 
                className="h-30 w-auto"
            />
        </div>
    );
}
