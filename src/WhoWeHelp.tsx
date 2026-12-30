import WhoStack from './WhoStack'
import { Band, Closing, IconCards, PageHero, Primary, Tertiary, Title } from './PageKit'
import { roles } from './content'

// Who We Help (#/who-we-help, #/who-we-help/<enterprise|firms>).

export default function WhoWeHelpPage() {
  return <main>
    <PageHero icon="who" top="Built for the leaders" accent="who own the outcome." sub="We work with enterprise leaders and with founders of professional services firms. Different scale, the same need: progress you can measure." label="People at the centre"
      actions={<><Primary href="#/contact">Discuss your priority workflow</Primary><Tertiary href="#/solutions">Explore solutions</Tertiary></>} />

    <WhoStack id="who-we-help" />

    <Band id="who-we-help-roles">
      <Title title="What changes, by role." line="Each leader measures progress differently. We start with your numbers." href="#/cases" label="See the results" />
      <IconCards items={roles} columns="sm:grid-cols-2 xl:grid-cols-4" />
    </Band>

    <Closing top="What could your business do with" accent="more capacity?" sub="Let us understand what is holding you back and explore what could change." primary={['Discuss your priority workflow', '#/contact']} secondary={['Read the case studies', '#/cases']} />
  </main>
}
