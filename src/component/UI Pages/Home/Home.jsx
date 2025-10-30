import Banner from "./Banner"
import AppDevelopmentProcess from "./DevelopmentProcess"
import Feature from "./Feature"
import InnovationProjects from "./InnovationProject"
import ProjectFeature from "./ProjectFeature"
import ServicesSection from "./Services"
import TrustedPartner from "./TrustedPartner"
import ViewCounter from "./ViweCounter"
import WhatDo from "./WhatDo"
import WorkCulture from "./WorkCulture"
import AboutappDost from "./AboutappDost"

function App() {
 
  return (
    <>
      <Banner/>
      <ViewCounter/>
      <TrustedPartner/>
      <AboutappDost/>
      <WhatDo/>
      <Feature/>
      <WorkCulture/>
      <ServicesSection/>
      <AppDevelopmentProcess/>
      <ProjectFeature/>
      <InnovationProjects/>
    </>
  )
}

export default App