import type { Metadata } from 'next';
import './globals.css';
import { FilmGrain } from '@/components/kinetic/film-grain';
import { MagneticCursor } from '@/components/kinetic/magnetic-cursor';

export const metadata: Metadata = {
  title: 'Angel Macwan | Data Systems, Biological AI & Agentic Architectures',
  description:
    'Data Engineer at IBM working on cloud data pipelines and governance across Snowflake, Databricks, and AWS. Researching applied ML in clinical ophthalmology imaging and biomedical literature mining, and building tooling for visual ML workflows, enterprise RAG, and multi-agent simulation.',
  keywords: [
    'Angel Macwan',
    'Data Engineer',
    'IBM',
    'Google Hackathon Pune',
    'Computational Biology',
    'Meibomian Gland',
    'Ocular Morphometrics',
    'Grad-CAM',
    'Biomedical NLP',
    'Disease Gene Association',
    'Snowflake',
    'Databricks',
    'Thallus',
    'OASIS Engine',
    'Pluto',
    'PrivateRAG'
  ]
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-mode="dark">
      <body className="antialiased selection:bg-[#FF3B00] selection:text-white">
        <FilmGrain />
        <MagneticCursor />
        {children}
      </body>
    </html>
  );
}
