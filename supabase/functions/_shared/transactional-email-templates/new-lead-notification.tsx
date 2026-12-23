import * as React from 'npm:react@18.3.1'
import {
  Body, Container, Head, Heading, Html, Preview, Section, Text, Hr, Link,
} from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'

const SITE_NAME = 'Trinity Studio'

interface NewLeadProps {
  nom?: string
  entreprise?: string
  email?: string
  telephone?: string
  source?: string
  createdAt?: string
}

const NewLeadEmail = ({
  nom = '—',
  entreprise = '—',
  email = '—',
  telephone = '—',
  source = '—',
  createdAt = new Date().toISOString(),
}: NewLeadProps) => {
  const date = new Date(createdAt).toLocaleString('fr-FR', {
    dateStyle: 'long',
    timeStyle: 'short',
    timeZone: 'Europe/Paris',
  })

  return (
    <Html lang="fr" dir="ltr">
      <Head />
      <Preview>{`Nouveau lead : ${nom} (${entreprise})`}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>🎯 Nouveau lead reçu</Heading>
          <Text style={text}>
            Un nouveau prospect vient de remplir le formulaire sur {SITE_NAME}.
          </Text>

          <Section style={card}>
            <Row label="Nom" value={nom} />
            <Row label="Entreprise" value={entreprise} />
            <Row label="Email" value={email} isEmail />
            <Row label="Téléphone" value={telephone} isPhone />
            <Row label="Source" value={source} />
            <Row label="Reçu le" value={date} />
          </Section>

          <Hr style={hr} />
          <Text style={footer}>
            {SITE_NAME} — Notification automatique
          </Text>
        </Container>
      </Body>
    </Html>
  )
}

const Row = ({ label, value, isEmail, isPhone }: { label: string; value: string; isEmail?: boolean; isPhone?: boolean }) => (
  <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '8px' }}>
    <tbody>
      <tr>
        <td style={labelStyle}>{label}</td>
        <td style={valueStyle}>
          {isEmail && value !== '—' ? (
            <Link href={`mailto:${value}`} style={link}>{value}</Link>
          ) : isPhone && value !== '—' ? (
            <Link href={`tel:${value}`} style={link}>{value}</Link>
          ) : (
            value
          )}
        </td>
      </tr>
    </tbody>
  </table>
)

export const template = {
  component: NewLeadEmail,
  subject: (data: Record<string, any>) =>
    `Nouveau lead : ${data?.nom ?? 'inconnu'}${data?.entreprise ? ` (${data.entreprise})` : ''}`,
  displayName: 'Notification nouveau lead',
  previewData: {
    nom: 'Jean Dupont',
    entreprise: 'Acme SARL',
    email: 'jean@acme.fr',
    telephone: '+33 6 12 34 56 78',
    source: '/contact',
    createdAt: new Date().toISOString(),
  },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', padding: '20px 0' }
const container = { maxWidth: '560px', margin: '0 auto', padding: '24px' }
const h1 = { fontSize: '24px', fontWeight: 'bold', color: '#0f172a', margin: '0 0 16px' }
const text = { fontSize: '15px', color: '#475569', lineHeight: '1.6', margin: '0 0 24px' }
const card = { backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '20px', margin: '0 0 24px' }
const labelStyle = { fontSize: '13px', color: '#64748b', fontWeight: 600 as const, padding: '6px 12px 6px 0', verticalAlign: 'top' as const, width: '110px' }
const valueStyle = { fontSize: '14px', color: '#0f172a', padding: '6px 0', wordBreak: 'break-word' as const }
const link = { color: '#2563eb', textDecoration: 'none' }
const hr = { borderColor: '#e2e8f0', margin: '24px 0' }
const footer = { fontSize: '12px', color: '#94a3b8', textAlign: 'center' as const, margin: 0 }
