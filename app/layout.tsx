import './styles.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Edit Your Profile',
    description: 'Update your Professional Brand and personal details.',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    )
}
