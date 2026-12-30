import { delay } from './ui'
import { Band, BlueprintClosing, Lead, PageHero, Photo, Primary, Tertiary, light, muted } from './PageKit'
import { audiences, services } from './content'

// Who We Help (#/who-we-help, #/who-we-help/<enterprise|firms>). Copy from the client's V2 document.

export default function WhoWeHelpPage() {
  return <main>
    <PageHero icon="who" top="Different businesses. Different challenges." accent="One opportunity to work better." />

    <Lead text="An enterprise leader may be working to turn AI investments into organizational value. A professional services founder may be trying to grow without becoming the center of every decision.">
      <Primary href="#who-we-help-enterprise">Find Your Starting Point</Primary>
    </Lead>

    {audiences.map((a, i) => {
      const solution = services.find((s) => s.slug === a.solution)!
      const pale = i === 1
      const rule = pale ? 'border-[#242424]/18' : 'border-[#f0eee9]/16'
      return <Band key={a.id} id={`who-we-help-${a.id}`} tone={pale ? 'light' : 'dark'}>
        <div className="grid gap-[clamp(40px,5vw,72px)]">
          <div className="grid items-end gap-x-20 gap-y-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)]">
            <div data-reveal className="grid gap-5">
              <h2 className={`${light} text-[clamp(34px,3.75vw,54px)] leading-[1.08] tracking-[-.02em]`}>{a.headline}</h2>
              <p className="text-lg text-[#eb5b27]">{a.title}</p>
            </div>
            <Photo src={a.photo} alt={a.alt} className="aspect-[16/9]" />
          </div>
          <div className={`grid gap-x-20 gap-y-12 border-t pt-[clamp(28px,3vw,44px)] lg:grid-cols-2 ${rule}`}>
            <div data-reveal className="grid content-start gap-5">
              <h3 className="text-xl">{a.listTitle}</h3>
              <ul className={`border-t ${rule}`}>{a.list.map((n) => <li key={n} className={`${light} border-b py-4 text-[clamp(19px,1.6vw,23px)] leading-[1.35] ${rule}`}>{n}</li>)}</ul>
            </div>
            <div data-reveal style={delay(100)} className="grid content-start gap-5">
              <h3 className="text-xl">{a.answerTitle}</h3>
              <p className={`text-lg leading-[1.55] ${pale ? 'text-[#242424]/75' : muted}`}>{a.answer}</p>
              <div className="flex flex-wrap items-center gap-x-7 gap-y-2 pt-3">
                <Primary href="#/contact">{a.cta}</Primary>
                <Tertiary href={`#/solutions/${solution.slug}`} dark={pale}>{solution.title}</Tertiary>
              </div>
            </div>
          </div>
        </div>
      </Band>
    })}

    <BlueprintClosing secondary={['Explore Our Case Studies', '#/cases']} />
  </main>
}
