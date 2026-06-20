import  { IconMinimalContact } from '@/components/ContactSection'
import EditorialHeader from '@/components/PortfolioHeader'
import ProjectSection from '@/components/ProjectsSection'
import  DockDemo  from '@/components/SkillsSection'
import  { IconExperienceList } from '@/components/WorkExperience'
import React from 'react'

const page = () => {
  return (
    <>


<main className="min-h-screen bg-white">
      <EditorialHeader />
      <br />
      <br />
      <IconExperienceList />
      <ProjectSection />
      <DockDemo/>
      <IconMinimalContact /> 


    </main>


    </>
  )
}

export default page