import { SiteNav } from '@/components/site-nav'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Schedule } from '@/components/schedule'
import { BringList } from '@/components/bring-list'
import { ReserveForm } from '@/components/reserve-form'
import { Faq } from '@/components/faq'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <About />
        <Schedule />
        <BringList />
        <ReserveForm />
        <Faq />
      </main>
      <SiteFooter />
    </>
  )
}
