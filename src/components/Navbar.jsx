import React from 'react'
import Container from './Container'

export default function Navbar() {
  
  const navLinks = [
    {id:1, title:"Понравилось",href:"#"},
    {id:2, title:"личный кабинет",href:"#"},
    {id:3, title:"настройки",href:"#"},
  ]


    return (
    <nav className='bg-[#0F0F0F]'>
      <Container>
        <div className='flex items-center justify-between  py-8'>
            <img src="/logo.svg" alt="logo" />
            <div className='flex gap-10 items-center'>{navLinks.map((link)=>(
                <a href={link.href} key={link.id} className='uppercase text-[#969696] font-normal text-[14px]'>{link.title}</a>
            ))}</div>
        </div>
      </Container>
    </nav>
  )
}
