import type { Metadata } from 'next'
import type { PageProps } from '@/app/types'
import { APP_NAME } from '@/lib/const'
import { OG_IMAGE } from '@/lib/site'
import ReleasePageClient from './page.client'

type Params = {
  username: string
  repo: string
}

type SearchParams = {
  tag?: string
}

export async function generateMetadata({
  params,
}: PageProps<Params, SearchParams>): Promise<Metadata> {
  const { username, repo } = await params
  const title = `${username}/${repo}`
  const description = `Read and discover release notes of ${username}/${repo} repository with ease.`
  const repoPath = `/${username}/${repo}`

  return {
    title,
    description,
    alternates: {
      canonical: repoPath,
    },
    openGraph: {
      siteName: APP_NAME,
      title,
      description,
      url: repoPath,
      images: OG_IMAGE,
    },
    twitter: {
      card: 'summary_large_image',
      site: APP_NAME,
      title,
      description,
      images: OG_IMAGE,
    },
  }
}

export default async function ReleasePage({ params }: PageProps<Params>) {
  const { username, repo } = await params

  return <ReleasePageClient repoFullName={`${username}/${repo}`} />
}
