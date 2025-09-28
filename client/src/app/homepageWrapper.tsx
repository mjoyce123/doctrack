"use client"

import React from 'react'
import StoreProvider from './redux';
import Navbar from './(components)/Navbar';

const HomepageLayout = ( {children} : {children: React.ReactNode } ) => {
  return (
    <div>
          <Navbar />
          <section className="bg-bannerImg bg-cover bg-top bg-fixed">
            <div className="w-full min-h-screen bg-whiteOverlay">
              {children}
            </div>
          </section>
    </div>

  )
}

const HomepageWrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <StoreProvider>
      <HomepageLayout>
        {children}
      </HomepageLayout>
    </StoreProvider>
  )
}

export default HomepageWrapper