import { notFound } from 'next/navigation'
import { projects } from '@/content/projects'
import { projectMeta } from '@/lib/seo'
import { ProjectPage } from '@/sections/ProjectPage'

type Props = { params: Promise<{ slug: string }> }
const find = async ({ params }: Props) => {
  const { slug } = await params
  return projects.find((p) => p.slug === slug) ?? notFound()
}

export const dynamicParams = false
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }))
export const generateMetadata = async (props: Props) => projectMeta(await find(props))

export default async function Page(props: Props) {
  return <ProjectPage p={await find(props)} />
}
