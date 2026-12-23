import { delay } from './ui'
import { Band, Closing, IconCards, PageHero, Photo, Primary, Tertiary, Title, light, muted } from './PageKit'
import { audiences, roles, services } from './content'

// Who We Help (#/who-we-help, #/who-we-help/<enterprise|firms>).

export default function WhoWeHelpPage() {
  return <main>
    <PageHero icon="who" top="Built for the leaders" accent="who own the outcome." sub="We work with enterprise leaders and with founders of professional services firms. Different scale, the same need: progress you can measure." label="People at the centre"
      actions={<><Primary href="#/contact">Discuss your priority workflow</Primary><Tertiary href="#/solutions">Explore solutions</Tertiary></>} />

    {audiences.map((a, i) => {
      const solution = services.find((s) => s.slug === a.solution)!
      return <Band key={a.id} id={`who-we-help-${a.id}`} tone={i === 1 ? 'light' : 'dark'}>
        <div className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-20 ${i === 1 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
          <Photo src={a.photo} alt={a.alt} className="aspect-[5/4]" />
          <div data-reveal style={delay(100)} className="grid content-start gap-6">
            <h2 className={`${light} text-[clamp(36px,3.47vw,50px)] leading-[1.08] tracking-[-.02em]`}>{a.title}</h2>
            <p className={`text-lg leading-[1.55] ${i === 1 ? 'text-[#242424]/75' : muted}`}>{a.body}</p>
            <ul className={`grid gap-3 border-t pt-6 text-base ${i === 1 ? 'border-[#242424]/15' : 'border-white/12'}`}>
              {a.needs.map((n) => <li key={n} className="flex gap-3"><span aria-hidden="true" className="text-[#eb5b27]">↗</span>{n}</li>)}
            </ul>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-2 pt-2">
              <Primary href="#/contact">Talk to us</Primary>
              <Tertiary href={`#/solutions/${solution.slug}`} dark={i === 1}>{solution.title}</Tertiary>
            </div>
          </div>
        </div>
      </Band>
    })}

    <Band id="who-we-help-roles">
      <Title title="What changes, by role." line="Each leader measures progress differently. We start with your numbers." href="#/cases" label="See the results" />
      <IconCards items={roles} columns="sm:grid-cols-2 xl:grid-cols-4" />
    </Band>

    <Closing top="What could your business do with" accent="more capacity?" sub="Let us understand what is holding you back and explore what could change." primary={['Discuss your priority workflow', '#/contact']} secondary={['Read the case studies', '#/cases']} />
  </main>
}
