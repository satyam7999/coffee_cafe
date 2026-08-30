/* eslint-disable react/no-unknown-property */
/* eslint-disable no-unused-vars */
// eslint-disable-next-line no-unused-vars
import React from 'react';
import { FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa6';

// eslint-disable-next-line no-unused-vars
const FooterLinks = [
    {
        title: "Home",
        link: "/#",
    },
    {
        title: "About",
        link: "/#about",
    },
    {
        title: "Contact",
        link: "/#contact",
    },
    {
        title: "Blog",
        link: "/#blog",
    },
];

const bgImage = {
    backgroundImage: `url('/assets/website/coffee-footer.jpg')`,
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    backgroundSize: "cover",
    minHeight: "400px",
    width: "100%",
  };

const Footer = () => {
  return (
    <div style={bgImage} className='text-white'>
      <div className='bg-black/40 min-h-[400px]'>
        <div className='container grid md:grid-cols-3 pb-20 pt-5'>
            {/* company details */}
             <div className='py-8 px-4'>
                 <a href='#' className='font-semiblod tracking-widest text-2xl sm:text-3xl font-cursive'>Coffee Point</a>
                 <p className='pt-4'> {" "} Crafted Coffee, Cozy Vibes, Unforgettable Moments - your prefect Espresso Escape </p>
                 <a href="https://www.youtube.com/channel/UCtYilzfoCR7-XksD3_zSUgQ" target="_blank" rel="noreferrer" 
                 className="inline-block bg-[#3d2517] py-2 px-4 mt-5 text-sm rounded-full">Visit our Youtube Channel</a>
             </div>

             {/* Footer links */}
              <div className='col-span-2 grid grid-cols-2 sm:grid-cols-3 md:pl-10'>
                {/* first col links */}
                <div className='py-8 px-4'>
                  <h1 className='text-xl font-semibold sm:text-left mb-3'>Footer links </h1>
                  <ul className='space-y-3'>
                    {
                      FooterLinks.map((data,index) => (
                          <li key={index}>
                            <a href={data.link} className='inline-block hover:scale-105 duration-200'>{data.title}</a>
                          </li>
                      ))
                    }
                  </ul>
                </div>
                {/* second col links */}
                <div className='py-8 px-4'>
                  <h1 className='text-xl font-semibold sm:text-left mb-3'>Quick links </h1>
                  <ul className='space-y-3'>
                    {
                      FooterLinks.map((data,index) => (
                          <li key={index}>
                            <a href={data.link} className='inline-block hover:scale-105 duration-200'>{data.title}</a>
                          </li>
                      ))
                    }
                  </ul>
                </div>
                {/* Company address section */}
                <div className='py-8 px-4 col-span-2 sm:col-auto'>
                  <h1 className='text-xl font-semibold sm:text-left mb-3'>Address</h1>
                  <div>
                    <p className='mb-3'>
                      12 Anand Nagar Gwalior [M.P], Gwalior
                    </p>
                    <p>+91 1234567890</p>
                    {/* social Link */}
                    <div className='space-x-3 mt-6'>
                      <a href="#">
                        <FaFacebook className='text-3xl inline-block hover:scale-105 duration-200'/>
                      </a>
                      <a href="#">
                        <FaInstagram className='text-3xl inline-block hover:scale-105 duration-200'/>
                      </a>
                      <a href="#">
                        <FaLinkedin className='text-3xl inline-block hover:scale-105 duration-200'/>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
        </div>
      </div>
    </div>
  )
}

export default Footer
