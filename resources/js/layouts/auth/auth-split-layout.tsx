// Importation des composants et utilitaires nécessaires
import AppLogo from '@/components/app-logo';  // Composant du logo personnalisé
import { home } from '@/routes';  // Utilitaire pour générer les URLs
import { type SharedData } from '@/types';  // Types TypeScript partagés
import { Link, usePage } from '@inertiajs/react';  // Gestion des liens et accès aux données de page
import { type PropsWithChildren } from 'react';  // Type utilitaire pour les composants avec enfants

// Définition des propriétés du composant
interface AuthLayoutProps {
    title?: string;        // Titre de la page
    description?: string;  // Description/sous-titre de la page
}

/**
 * Layout d'authentification avec une mise en page divisée
 * Affiche une section latérale avec un fond sombre et une citation,
 * et une section principale avec le formulaire d'authentification
 */
export default function AuthSplitLayout({ children, title, description }: PropsWithChildren<AuthLayoutProps>) {
    // Récupération des données partagées de la page (nom du site et citation)
    const { name, quote } = usePage<SharedData>().props;

    return (
        // Conteneur principal avec mise en page responsive
        // - Sur mobile : une seule colonne
        // - Sur desktop (lg:): deux colonnes côte à côte
        <div className="relative grid h-dvh flex-col items-center justify-center px-8 sm:px-0 lg:max-w-none lg:grid-cols-2 lg:px-0">
            {/* Section latérale (cachée sur mobile, visible sur desktop) */}
            <div className="relative hidden h-full flex-col bg-muted p-10 text-white lg:flex dark:border-r">
                {/* Fond sombre de la section latérale */}
                <div className="absolute inset-0 bg-zinc-900" />
                
                {/* Logo en haut à gauche */}
                <div className="relative z-20 mb-8">
                    <Link href={home()}>
                        <AppLogo className="h-12 w-auto" />
                    </Link>
                </div>
                
                {/* Citation en bas de la section latérale (si disponible) */}
                {quote && (
                    <div className="relative z-20 mt-auto">
                        <blockquote className="space-y-2">
                            <p className="text-lg">&ldquo;{quote.message}&rdquo;</p>
                            <footer className="text-sm text-neutral-300">{quote.author}</footer>
                        </blockquote>
                    </div>
                )}
            </div>
            {/* Section principale (contenu du formulaire) */}
            <div className="w-full lg:p-8">
                <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
                    {/* Logo centré (visible uniquement sur mobile) */}
                    <div className="relative z-20 mb-6 lg:hidden">
                        <Link href={home()} className="flex justify-center">
                            <AppLogo className="h-12 w-auto" />
                        </Link>
                    </div>
                    
                    {/* En-tête avec titre et description */}
                    <div className="flex flex-col items-start gap-2 text-left sm:items-center sm:text-center">
                        <h1 className="text-xl font-medium">{title}</h1>
                        <p className="text-sm text-balance text-muted-foreground">{description}</p>
                    </div>
                    
                    {/* Contenu enfant (formulaire de connexion, inscription, etc.) */}
                    {children}
                </div>
            </div>
        </div>
    );
}
