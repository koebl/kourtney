import React from 'react'
import profileData from '@data/profile.yaml'
import publicationsData from '@data/publications.yaml'
import Profile from '../components/Profile'
import RecentWork from '../components/RecentWork'

function Home() {
  const { profile, degrees, social, settings } = profileData
  
  // Filter recent publications based on date
  const recentPublications = publicationsData.publications
    .filter(pub => new Date(pub.date) >= new Date(settings.recent_work_date))
    .sort((a, b) => new Date(b.date) - new Date(a.date))

  return (
    <div className="home">
      <div className="hero-section">
        <img 
          src="/img/headpic/home.jpg" 
          alt="Academic background" 
          className="hero-image"
        />
      </div>
      
      <div className="container">
        <Profile 
          profile={profile} 
          degrees={degrees} 
          social={social} 
        />
        
        <section className="bio-section">
          <h2>About</h2>
          <p>
            I am an Assistant Professor at the Centre for Industrial Relations and Human Resources at the University of Toronto. I am an industrial relations scholar who also works in labour economics. My research focuses on poverty, gender equality, and the intersection of tax, social, and labour market policy, using causal methods to study how public policies and economic shocks affect low-wage workers, mothers, and children. A central strand of my work is guaranteed basic income (GBI) and its potential to reduce poverty and improve economic security in Canada.
          </p>
        </section>

        {recentPublications.length > 0 && (
          <RecentWork publications={recentPublications} />
        )}
      </div>
    </div>
  )
}

export default Home
