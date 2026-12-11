import { AgenticPortfolio } from '@/components/agentic-portfolio'
import { cms } from '@/lib/cms'
import './agentic-portfolio.css'

export default async function Page() {
  const [profile, interests] = await Promise.all([
    cms.getEntry('profile', 'laker'),
    cms.getEntries('interests'),
  ])

  if (!profile) return null

  return <AgenticPortfolio profile={profile.data} interests={interests.map((item) => item.data).sort((a, b) => a.order - b.order)} />
}
