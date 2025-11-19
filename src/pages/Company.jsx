import React, { useState, useEffect } from 'react';
import '../components/styles/FlipCard.css';
import Footer from '../components/layout/Footer';
import Seo from '../components/Seo';
import { companyData } from '../data/siteContent';

const Company = () => {
  const { seo, featuredLogos, projectIdeas, testimonials, workingSteps, faqs, blogPosts } = companyData;

  useEffect(() => {
    if (seo?.title) {
      document.title = seo.title;
    }
    if (seo?.description) {
      let descriptionTag = document.querySelector('meta[name="description"]');
      if (!descriptionTag) {
        descriptionTag = document.createElement('meta');
        descriptionTag.setAttribute('name', 'description');
        document.head.appendChild(descriptionTag);
      }
      descriptionTag.setAttribute('content', seo.description);
    }
  }, [seo]);

  const [projectIndex, setProjectIndex] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [logoIndex, setLogoIndex] = useState(0);
  const [blogIndex, setBlogIndex] = useState(0);

  const getVisibleItems = (items, startIndex, count) =>
    Array.from({ length: count }, (_, offset) => items[(startIndex + offset) % items.length]);

  const visibleProjects = getVisibleItems(projectIdeas, projectIndex, 3);
  const visibleTestimonials = getVisibleItems(testimonials, testimonialIndex, 3);
  const visibleLogos = getVisibleItems(featuredLogos, logoIndex, featuredLogos.length);
  const currentLogo = featuredLogos[logoIndex];
  const visibleBlogs = getVisibleItems(blogPosts, blogIndex, 3);
  const currentProject = projectIdeas[projectIndex];
  const currentTestimonial = testimonials[testimonialIndex];
  const currentBlog = blogPosts[blogIndex];

  const [openFaq, setOpenFaq] = useState([]);

  const handleProjectNav = (direction) => {
    setProjectIndex((prev) => (prev + direction + projectIdeas.length) % projectIdeas.length);
  };

  const handleTestimonialNav = (direction) => {
    setTestimonialIndex((prev) => (prev + direction + testimonials.length) % testimonials.length);
  };

  const handleLogoNav = (direction) => {
    setLogoIndex((prev) => (prev + direction + featuredLogos.length) % featuredLogos.length);
  };

  const handleBlogNav = (direction) => {
    setBlogIndex((prev) => (prev + direction + blogPosts.length) % blogPosts.length);
  };

  return (
    <div className="bg-[#041126] min-h-screen">
      <Seo {...seo} />
      {/* Hero Section */}
      <section className="px-4 sm:px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-6">
                <p className="text-sm uppercase tracking-[0.3em] text-green-300 lg:text-left">Smart Talent for your business</p>
                <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white leading-tight">
                  Smart Talent for<br />
                  smart<br />
                  companies
                </h1>
                
                <p className="text-gray-300 text-base leading-relaxed">
                  Cost effective, Timely delivery, Innovative ideas while you help the next generation
                </p>
                
                <p className="text-gray-400 text-base">
                  Talented Teenagers for your company
                </p>
              </div>

              {/* CTA Button */}
              <button className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition-colors flex items-center justify-center gap-3 w-full sm:w-auto">
                <span>Hire Teenlancer</span>
                <span>→</span>
              </button>

              {/* Popular Tags */}
              <div className="space-y-3">
                <p className="text-gray-400 text-sm">Popular:</p>
                <div className="flex flex-wrap gap-3">
                  <span className="bg-gray-800 text-white px-4 py-2 rounded-full text-sm border border-gray-700">
                    Blogs
                  </span>
                  <span className="bg-gray-800 text-white px-4 py-2 rounded-full text-sm border border-gray-700">
                    Social Media
                  </span>
                  <span className="bg-gray-800 text-white px-4 py-2 rounded-full text-sm border border-gray-700">
                    Video Creation
                  </span>
                  <span className="bg-gray-800 text-white px-4 py-2 rounded-full text-sm border border-gray-700">
                    Sales
                  </span>
                </div>
              </div>
            </div>

            {/* Right Content - Funngro App Image */}
            <div className="relative flex justify-center lg:justify-end">
              <div className="relative max-w-lg w-full">
                <img 
                  src="https://cdn.prod.website-files.com/638b48215fd2fd34538fa6bc/63fe05934db7ce0d3580d0dd_Funngro.png" 
                  loading="lazy" 
                  sizes="(max-width: 586px) 100vw, 586px" 
                  srcSet="https://cdn.prod.website-files.com/638b48215fd2fd34538fa6bc/63fe05934db7ce0d3580d0dd_Funngro-p-500.png 500w, https://cdn.prod.website-files.com/638b48215fd2fd34538fa6bc/63fe05934db7ce0d3580d0dd_Funngro.png 586w" 
                  alt="Funngro App" 
                  className="w-full h-auto object-contain"
                />
                
                {/* Floating Elements for Visual Appeal */}
                <div className="absolute -top-4 -left-8 w-16 h-16 bg-green-500/20 rounded-full blur-xl"></div>
                <div className="absolute -bottom-8 -right-4 w-20 h-20 bg-blue-500/20 rounded-full blur-xl"></div>
                <div className="absolute top-1/2 -left-12 w-12 h-12 bg-yellow-500/20 rounded-full blur-lg"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="px-4 sm:px-6 py-16">
        <div className="max-w-7xl mx-auto">
          {/* Stats Cards */}
          <div className="relative rounded-[2rem] p-6 sm:p-10 mb-12 shadow-[0_20px_60px_rgba(2,8,23,0.55)] overflow-hidden">
            <div className="absolute inset-0">
              <div
                className="absolute inset-0 bg-[#1b2533]"
                style={{ clipPath: 'polygon(0 0, 100% 0, 100% 55%, 0 45%)' }}
              ></div>
              <div
                className="absolute inset-0 bg-[#162c33]"
                style={{ clipPath: 'polygon(0 45%, 100% 55%, 100% 100%, 0 100%)' }}
              ></div>
            </div>

            <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Companies */}
              <div className="flex items-center space-x-1">
                <div className="w-24 h-24 min-w-[6rem] min-h-[6rem] rounded-full flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full flex items-center justify-center">
                    <svg
                      width="70"
                      height="70"
                      viewBox="0 0 70 70"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="35" cy="35" r="35" fill="#F9D2CD" />
                      <path
                        d="M38.5896 25.7261C39.5706 24.7796 40.129 23.4842 40.1409 22.1281C40.1526 20.7722 39.6164 19.4679 38.6515 18.5047C37.6869 17.5416 36.3734 17 35.0032 17C33.633 17 32.3195 17.5417 31.355 18.5047C30.3901 19.4679 29.8539 20.7722 29.8655 22.1281C29.8774 23.4842 30.4358 24.7796 31.4169 25.7261C30.3152 26.6192 29.6759 27.954 29.6748 29.3635V32.5101C29.6748 32.8438 29.8087 33.1641 30.0472 33.4001C30.2856 33.6361 30.6093 33.7687 30.9465 33.7687H39.0601C39.3974 33.7687 39.721 33.6361 39.9594 33.4001C40.1979 33.1641 40.3318 32.8438 40.3318 32.5101V29.3635C40.3307 27.954 39.6913 26.6192 38.5896 25.7261ZM35.0032 19.5273C35.6913 19.5273 36.351 19.7979 36.8375 20.2794C37.324 20.761 37.5974 21.4138 37.5974 22.0949C37.5974 22.7759 37.324 23.4288 36.8375 23.9103C36.3509 24.3919 35.6913 24.6624 35.0032 24.6624C34.315 24.6624 33.6553 24.3919 33.1688 23.9103C32.6823 23.4288 32.4089 22.7759 32.4089 22.0949C32.4089 21.4138 32.6823 20.7609 33.1688 20.2794C33.6554 19.7979 34.315 19.5273 35.0032 19.5273ZM37.7882 31.2197H32.2181V29.3317C32.2181 28.7527 32.4506 28.197 32.8642 27.7876C33.2781 27.378 33.8393 27.1479 34.4247 27.1479H35.582C36.1674 27.1479 36.7283 27.378 37.1422 27.7876C37.5558 28.197 37.7883 28.7527 37.7883 29.3317L37.7882 31.2197ZM26.9276 44.9574C27.9064 44.0098 28.4625 42.7149 28.4727 41.3599C28.4827 40.0049 27.9459 38.7019 26.9813 37.7402C26.0168 36.7786 24.7041 36.2374 23.335 36.2374C21.9659 36.2374 20.6533 36.7785 19.6887 37.7402C18.7242 38.7019 18.1873 40.0049 18.1973 41.3599C18.2075 42.7149 18.7636 44.0098 19.7424 44.9574C18.6393 45.8494 17.9995 47.1851 18 48.5948V51.7414C18 52.0754 18.134 52.3954 18.3727 52.6314C18.6112 52.8674 18.9345 53 19.2717 53H27.373C27.7102 53 28.0338 52.8674 28.2723 52.6314C28.5107 52.3954 28.6447 52.0754 28.6447 51.7414V48.5948C28.6515 47.1892 28.0214 45.8544 26.9276 44.9574ZM23.3412 38.7713C24.0293 38.7713 24.6893 39.0418 25.1758 39.5234C25.6624 40.0049 25.9357 40.6578 25.9357 41.3388C25.9357 42.0199 25.6624 42.673 25.1758 43.1546C24.6893 43.6361 24.0293 43.9064 23.3412 43.9064C22.6534 43.9064 21.9934 43.6361 21.5068 43.1546C21.0203 42.673 20.7469 42.0199 20.7469 41.3388C20.7469 40.6578 21.0203 40.0049 21.5068 39.5234C21.9934 39.0418 22.6534 38.7713 23.3412 38.7713ZM26.101 50.4636H20.5499V48.5757C20.5516 47.9972 20.7847 47.4426 21.198 47.0336C21.6113 46.6243 22.1716 46.3936 22.7564 46.3919H23.92C24.5036 46.4003 25.0601 46.6363 25.4685 47.049C25.877 47.4615 26.1044 48.0169 26.101 48.5945L26.101 50.4636ZM50.2638 44.9571C51.2466 44.0095 51.8064 42.7127 51.8183 41.3549C51.8302 39.9968 51.2937 38.6904 50.3277 37.7262C49.3617 36.7617 48.0465 36.2192 46.6744 36.2192C45.3024 36.2192 43.987 36.7617 43.021 37.7262C42.0553 38.6904 41.5185 39.9968 41.5304 41.3549C41.5426 42.7127 42.1021 44.0095 43.0849 44.9571C41.9889 45.8528 41.3564 47.1879 41.3618 48.5945V51.7411C41.3618 52.0751 41.4958 52.3951 41.7342 52.6311C41.9727 52.8671 42.2963 52.9997 42.6335 52.9997H50.7283C51.0655 52.9997 51.3891 52.8671 51.6276 52.6311C51.866 52.3951 52 52.0751 52 51.7411V48.5945C52.0023 47.1858 51.3647 45.8505 50.2638 44.9571ZM46.665 38.771C47.3528 38.771 48.0128 39.0416 48.4993 39.5231C48.9859 40.0046 49.2592 40.6575 49.2592 41.3385C49.2592 42.0196 48.9859 42.6728 48.4993 43.1543C48.0128 43.6358 47.3528 43.9061 46.665 43.9061C45.9769 43.9061 45.3169 43.6358 44.8304 43.1543C44.3438 42.6727 44.0704 42.0196 44.0704 41.3385C44.0704 40.6575 44.3438 40.0046 44.8304 39.5231C45.3169 39.0416 45.9769 38.771 46.665 38.771ZM49.4565 50.4763H43.9052V48.5883C43.9069 48.0096 44.1399 47.4553 44.5533 47.046C44.9669 46.6369 45.5269 46.4063 46.1117 46.4046H47.2753C47.86 46.4062 48.4201 46.6369 48.8337 47.046C49.247 47.4553 49.48 48.0096 49.4818 48.5883L49.4565 50.4763ZM39.7849 43.6482C39.616 43.9384 39.3372 44.1499 39.0102 44.2362C38.6832 44.3224 38.3349 44.2761 38.0425 44.1075L35.0032 42.3643L31.951 44.101C31.7571 44.2098 31.538 44.2665 31.3151 44.2648C30.9399 44.2643 30.5839 44.0996 30.3429 43.8147C30.1016 43.5302 30 43.1545 30.0647 42.7887C30.1297 42.4226 30.3545 42.1038 30.6793 41.9175L33.7314 40.1869V36.7069C33.7314 36.2571 33.9738 35.8416 34.3673 35.6168C34.7607 35.3921 35.2456 35.3921 35.639 35.6168C36.0325 35.8416 36.2749 36.2571 36.2749 36.7069V40.1869L39.3208 41.9175C39.6157 42.0847 39.8309 42.3617 39.918 42.6867C40.0052 43.0121 39.9572 43.3582 39.7849 43.6482Z"
                        fill="#121E2C"
                      />
                    </svg>
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white">4,000+</div>
                  <div className="text-gray-300 text-base">Companies</div>
                </div>
              </div>

              {/* Categories */}
              <div className="flex items-center space-x-1">
                <div className="w-24 h-24 min-w-[6rem] min-h-[6rem] rounded-full flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full flex items-center justify-center">
                    <svg
                      width="70"
                      height="70"
                      viewBox="0 0 70 70"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="35" cy="35" r="35" fill="#FFEFC1" />
                      <path
                        d="M24.3616 21.0005C21.3215 21.0005 18.8296 23.7242 18.8296 27.0471C18.8296 28.2452 19.1505 29.3745 19.7074 30.3174C16.9226 31.9671 15 35.0448 15 38.6745C15 39.0443 15.1345 39.3993 15.374 39.6611C15.6132 39.9226 15.938 40.0696 16.2767 40.0699H25.8511C24.1328 42.0769 23.085 44.6613 23.085 47.5116C23.085 47.8817 23.2195 48.2367 23.459 48.4982C23.6986 48.76 24.023 48.907 24.3617 48.907H45.6383C45.977 48.907 46.3014 48.76 46.541 48.4982C46.7805 48.2367 46.915 47.8818 46.915 47.5116C46.915 44.6614 45.8672 42.0769 44.1489 40.0699H53.7233C54.062 40.0696 54.3867 39.9226 54.626 39.6611C54.8655 39.3993 55 39.0444 55 38.6745C55 35.0408 53.0685 31.98 50.2793 30.3315C50.842 29.3851 51.1704 28.2515 51.1704 27.0466C51.1704 23.7237 48.6785 21 45.6384 21C42.5982 21 40.1064 23.7237 40.1064 27.0466C40.1064 27.6695 40.1966 28.282 40.359 28.8488C39.2185 26.9288 37.2381 25.6511 35.0001 25.6511C32.762 25.6511 30.7815 26.9288 29.6412 28.8488C29.8035 28.282 29.8938 27.6695 29.8938 27.0466C29.8938 23.7237 27.4019 21 24.3618 21L24.3616 21.0005ZM24.3616 23.7913C26.0218 23.7913 27.3403 25.2325 27.3403 27.0471C27.3403 28.8617 26.0217 30.3028 24.3616 30.3028C22.7015 30.3028 21.383 28.8616 21.383 27.0471C21.383 25.2325 22.7015 23.7913 24.3616 23.7913V23.7913ZM45.6382 23.7913C47.2984 23.7913 48.6169 25.2325 48.6169 27.0471C48.6169 28.8617 47.2984 30.3028 45.6382 30.3028C43.9781 30.3028 42.6596 28.8616 42.6596 27.0471C42.6596 25.2325 43.9781 23.7913 45.6382 23.7913V23.7913ZM34.9999 28.4425C37.1303 28.4425 38.8296 30.2999 38.8296 32.6283C38.8296 34.1798 38.075 35.5096 36.9414 36.2328C36.842 36.2779 36.7482 36.3366 36.6621 36.4074C36.1614 36.6679 35.5959 36.8142 34.9999 36.8142C32.8696 36.8142 31.1702 34.9568 31.1702 32.6283C31.1702 30.2999 32.8696 28.4425 34.9999 28.4425H34.9999ZM21.7157 32.3669C22.5018 32.8376 23.408 33.0936 24.3619 33.0936C25.3121 33.0936 26.2112 32.8338 26.9948 32.3669C27.5973 32.6242 28.1483 32.9681 28.6439 33.3697C28.7754 34.7175 29.2768 35.9493 30.0135 36.9596C29.7876 37.0618 29.567 37.164 29.3486 37.2795H17.7657C18.2187 35.0539 19.658 33.2481 21.7154 32.3669L21.7157 32.3669ZM43.006 32.3669C43.7896 32.8338 44.6888 33.0936 45.6389 33.0936C46.5848 33.0936 47.4774 32.8302 48.2587 32.3669C48.262 32.3646 48.2685 32.3688 48.2717 32.3669C50.3404 33.2455 51.7826 35.0438 52.2347 37.2795H40.6518C40.4334 37.164 40.2128 37.0618 39.9869 36.9596C40.7263 35.9457 41.2271 34.7086 41.3565 33.3551C41.8513 32.9567 42.4043 32.6209 43.0056 32.3669L43.006 32.3669ZM32.4346 39.0091C33.222 39.3913 34.0876 39.6051 35.0009 39.6051C35.9142 39.6051 36.7798 39.3913 37.5673 39.0091C41.0787 39.9526 43.6724 42.7441 44.243 46.1166H25.7589C26.3294 42.7441 28.9231 39.9526 32.4346 39.0091Z"
                        fill="#121E2C"
                      />
                    </svg>
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white">18</div>
                  <div className="text-gray-300 text-base">Categories</div>
                </div>
              </div>

              {/* Shelancers */}
              <div className="flex items-center space-x-1">
                <div className="w-24 h-24 min-w-[6rem] min-h-[6rem] rounded-full flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full flex items-center justify-center">
                    <svg
                      width="70"
                      height="70"
                      viewBox="0 0 70 70"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="35" cy="35" r="35" fill="#B8EDFC" />
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M23.3 22C22.582 22 22 22.582 22 23.3V32.4C22 33.118 22.582 33.7 23.3 33.7H32.4C33.118 33.7 33.7 33.118 33.7 32.4V23.3C33.7 22.582 33.118 22 32.4 22H23.3ZM24.6 31.1V24.6H31.1V31.1H24.6ZM37.6 22C36.882 22 36.3 22.582 36.3 23.3V32.4C36.3 33.118 36.882 33.7 37.6 33.7H46.7C47.418 33.7 48 33.118 48 32.4V23.3C48 22.582 47.418 22 46.7 22H37.6ZM38.9 31.1V24.6H45.4V31.1H38.9ZM36.3 37.6C36.3 36.882 36.882 36.3 37.6 36.3H46.7C47.418 36.3 48 36.882 48 37.6V46.7C48 47.418 47.418 48 46.7 48H37.6C36.882 48 36.3 47.418 36.3 46.7V37.6ZM38.9 38.9V45.4H45.4V38.9H38.9ZM23.3 36.3C22.582 36.3 22 36.882 22 37.6V46.7C22 47.418 22.582 48 23.3 48H32.4C33.118 48 33.7 47.418 33.7 46.7V37.6C33.7 36.882 33.118 36.3 32.4 36.3H23.3ZM24.6 45.4V38.9H31.1V45.4H24.6Z"
                        fill="#121E2C"
                      />
                    </svg>
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white">40,00,000+</div>
                  <div className="text-gray-300 text-base">Shelancers</div>
                </div>
              </div>

              {/* Live Projects */}
              <div className="flex items-center space-x-1">
                <div className="w-24 h-24 min-w-[6rem] min-h-[6rem] rounded-full flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full flex items-center justify-center">
                    <svg
                      width="70"
                      height="70"
                      viewBox="0 0 70 70"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="35" cy="35" r="35" fill="#DCF8DB" />
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M32.5629 19.7998C32.0958 19.7998 31.717 20.1786 31.717 20.6457V23.6743H22.3583C20.3962 23.6743 18.8 25.2705 18.8 27.2327V43.7663C18.8 45.7284 20.3962 47.3247 22.3583 47.3247H31.717V47.7706C31.717 48.7276 30.939 49.5066 29.9822 49.5081L29.9794 49.5081C29.5124 49.5081 29.1337 49.8869 29.1337 50.3539C29.1337 50.821 29.5125 51.1998 29.9796 51.1998H39.0209C39.2336 51.1998 39.4283 51.121 39.5769 50.9914C39.7542 50.8366 39.8668 50.6083 39.8668 50.3539C39.8668 50.179 39.8134 50.016 39.7222 49.8809C39.5705 49.6564 39.313 49.5081 39.0209 49.5081H39.0183C38.0616 49.5066 37.2835 48.7276 37.2835 47.7706V47.3247H46.6415C48.6036 47.3247 50.1998 45.7284 50.1998 43.7663V41.3269L50.2 41.3141L50.2 41.3095L50.1998 41.2968V27.2327C50.1998 25.3817 48.7794 23.8564 46.9713 23.6894V20.6457C46.9713 20.1786 46.5925 19.7998 46.1255 19.7998H32.5629ZM33.4089 22.3829V21.4918H45.2795V22.3829H33.4089ZM33.4089 30.1334V24.0746H45.2795V24.4923L45.2791 24.5031L45.279 24.5184L45.279 24.5202C45.279 24.5297 45.2792 24.5393 45.2795 24.5488V30.1334H33.4089ZM35.1462 24.9657C34.6791 24.9657 34.3003 25.3445 34.3003 25.8115C34.3003 26.2786 34.6792 26.6574 35.1462 26.6574H40.3128C40.7799 26.6574 41.1587 26.2786 41.1587 25.8115C41.1587 25.3445 40.7799 24.9657 40.3128 24.9657H35.1462ZM20.4917 27.2327C20.4917 26.2035 21.3291 25.366 22.3583 25.366H31.717V30.9792C31.717 31.4463 32.0958 31.8251 32.5629 31.8251H46.1255C46.5925 31.8251 46.9713 31.4462 46.9713 30.9792V25.3952C47.8438 25.5513 48.5082 26.3161 48.5082 27.2327V40.4659H20.4917V27.2327ZM22.2296 26.9032C21.7625 26.9032 21.3838 27.282 21.3838 27.7491V37.4366C21.3838 37.9037 21.7626 38.2825 22.2296 38.2825H29.9796C30.4466 38.2825 30.8254 37.904 30.8254 37.4369V30.0741C30.8254 29.8497 30.7363 29.6346 30.5777 29.476L28.2527 27.1509C28.0941 26.9923 27.879 26.9032 27.6546 26.9032H22.2296ZM35.1456 27.549C34.6785 27.549 34.2997 27.9278 34.2997 28.3949C34.2997 28.862 34.6786 29.2408 35.1456 29.2408H43.5415C44.0086 29.2408 44.3874 28.862 44.3874 28.3949C44.3874 27.9278 44.0086 27.549 43.5415 27.549H35.1456ZM23.0756 36.5908L23.0759 28.5947H27.3046L29.1342 30.4243V36.5908H23.0756ZM24.8126 30.778C24.3456 30.778 23.9668 31.1568 23.9668 31.6238C23.9668 32.0909 24.3456 32.4697 24.8126 32.4697H26.1043C26.5714 32.4697 26.9502 32.0909 26.9502 31.6238C26.9502 31.1568 26.5713 30.778 26.1043 30.778H24.8126ZM24.8129 33.3622C24.3459 33.3622 23.9671 33.741 23.9671 34.2081C23.9671 34.6752 24.3459 35.054 24.8129 35.054H27.3963C27.8633 35.054 28.2421 34.6752 28.2421 34.2081C28.2421 33.741 27.8633 33.3622 27.3963 33.3622H24.8129ZM33.8548 34.0078C33.3878 34.0078 33.009 34.3866 33.009 34.8537C33.009 35.3208 33.3878 35.6995 33.8548 35.6995H46.1255C46.5925 35.6995 46.9713 35.3207 46.9713 34.8537C46.9713 34.3866 46.5925 34.0078 46.1255 34.0078H33.8548ZM33.8548 36.5912C33.3878 36.5912 33.009 36.97 33.009 37.437C33.009 37.9041 33.3878 38.2829 33.8548 38.2829H46.1255C46.5925 38.2829 46.9713 37.9041 46.9713 37.437C46.9713 36.97 46.5925 36.5912 46.1255 36.5912H33.8548ZM20.4917 43.7663V42.1577H48.5082V43.7663C48.5082 44.7956 47.6707 45.633 46.6415 45.633H36.4451L36.4387 45.633L36.4297 45.633H32.5704L32.564 45.633L32.555 45.633H22.3583C21.3291 45.633 20.4917 44.7956 20.4917 43.7663ZM34.1774 43.0499C33.7103 43.0499 33.3315 43.4287 33.3315 43.8958C33.3315 44.3629 33.7103 44.7417 34.1774 44.7417H34.8232C35.2903 44.7417 35.6691 44.3629 35.6691 43.8958C35.6691 43.4287 35.2903 43.0499 34.8232 43.0499H34.1774ZM33.4087 47.7706V47.3247H35.5917V47.7706C35.5917 48.4041 35.7645 48.9983 36.0652 49.5081H32.9352C33.236 48.9983 33.4087 48.4041 33.4087 47.7706Z"
                        fill="#121E2C"
                      />
                    </svg>
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white">1000+</div>
                  <div className="text-gray-300 text-base">Live projects</div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Us Button */}
          <div className="text-center">
            <button className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition-colors flex items-center justify-center gap-3 mx-auto w-full sm:w-auto">
              <span>Contact Us</span>
              <span>→</span>
            </button>
          </div>
        </div>
      </section>

      {/* Project Ideas Section */}
      <section className="px-4 sm:px-6 py-16 bg-gray-600/30">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
              Project Ideas
            </h2>
            <p className="text-gray-300 text-base max-w-3xl mx-auto">
              Cost-effective, innovative and timely delivery of projects by smartest talent on planet (Teenlancers)
            </p>
          </div>

          {/* Service Cards */}
          <div className="mb-16 space-y-8">
            {currentProject && (
              <div className="md:hidden bg-gradient-to-r bg-[#041126] backdrop-blur-sm border border-gray-600/30 rounded-2xl p-8 transition-colors">
                <div className="mb-6">
                  <h3 className="text-2xl font-semibold text-white mb-2">{currentProject.title}</h3>
                  <div className="text-2xl font-bold text-green-400 mb-4">{currentProject.price}</div>
                  <p className="text-gray-300 text-base leading-relaxed">{currentProject.description}</p>
                </div>
                <button className="text-green-400 hover:text-green-300 font-medium flex items-center space-x-2 transition-colors">
                  <span>Start Now</span>
                  <span>→</span>
                </button>
              </div>
            )}

            <div className="hidden md:grid md:grid-cols-3 gap-8">
              {visibleProjects.map((project) => (
                <div
                  key={project.title}
                  className="bg-gradient-to-r bg-[#041126] backdrop-blur-sm border border-gray-600/30 rounded-2xl p-8 transition-colors"
                >
                  <div className="mb-6">
                    <h3 className="text-2xl font-semibold text-white mb-2">{project.title}</h3>
                    <div className="text-2xl font-bold text-green-400 mb-4">{project.price}</div>
                    <p className="text-gray-300 text-base leading-relaxed">{project.description}</p>
                  </div>
                  <button className="text-green-400 hover:text-green-300 font-medium flex items-center space-x-2 transition-colors">
                    <span>Start Now</span>
                    <span>→</span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <div className="flex justify-center items-end space-x-8">
            <button className="hover:opacity-70 transition-opacity" onClick={() => handleProjectNav(-1)}>
              <img 
                src="https://cdn.prod.website-files.com/638b48215fd2fd34538fa6bc/6390183d71afe76c7e7bc767_Vector%2058.svg" 
                loading="lazy" 
                alt="Arrow Left" 
                className="w-12 h-12 custom-arrow-icon"
              />
            </button>
            <button className="hover:opacity-70 transition-opacity transform translate-y-1" onClick={() => handleProjectNav(1)}>
              <img 
                src="https://cdn.prod.website-files.com/638b48215fd2fd34538fa6bc/6390183d1279b312ac061558_Vector%2057.svg" 
                loading="lazy" 
                alt="Arrow Right" 
                className="w-12 h-12 custom-arrow-icon"
              />
            </button>
          </div>
        </div>
      </section>

      {/* Happy Funngro Members Section */}
      <section className="px-4 sm:px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="uppercase tracking-[0.3em] text-sm text-green-400 mb-3">Community Love</p>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">Happy Funngro Members</h2>
            <p className="text-gray-300 text-base max-w-3xl mx-auto">
              Hundreds of companies have worked with Talented Teens on Funngro. Read on for their views.
            </p>
          </div>

          {currentTestimonial && (
            <div className="md:hidden">
              <div className="bg-[#051733] border border-white/10 rounded-3xl p-8 flex flex-col gap-6 shadow-[0_15px_45px_rgba(2,8,23,0.45)]">
                <div className="flex items-center gap-4">
                  <img
                    src={currentTestimonial.avatar}
                    alt={currentTestimonial.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-white/20"
                    loading="lazy"
                  />
                  <div>
                    <h3 className="text-xl font-semibold text-green-400">{currentTestimonial.name}</h3>
                    <p className="text-white text-green-400 text-sm font-medium">{currentTestimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-300 text-base leading-relaxed">{currentTestimonial.quote}</p>
              </div>
            </div>
          )}

          <div className="hidden md:grid md:grid-cols-3 gap-8">
            {visibleTestimonials.map((member) => (
              <div
                key={member.name}
                className="bg-[#051733] border border-white/10 rounded-3xl p-8 flex flex-col gap-6 shadow-[0_15px_45px_rgba(2,8,23,0.45)]"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-white/20"
                    loading="lazy"
                  />
                  <div>
                    <h3 className="text-xl font-semibold text-green-400">{member.name}</h3>
                    <p className="text-white text-green-400 text-sm font-medium">{member.role}</p>
                  </div>
                </div>
                <p className="text-gray-300 text-base leading-relaxed">{member.quote}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <div className="flex justify-center items-end space-x-8">
              <button className="hover:opacity-70 transition-opacity" onClick={() => handleTestimonialNav(-1)}>
                <img 
                  src="https://cdn.prod.website-files.com/638b48215fd2fd34538fa6bc/6390183d71afe76c7e7bc767_Vector%2058.svg" 
                  loading="lazy" 
                  alt="Arrow Left" 
                  className="w-12 h-12 custom-arrow-icon"
                />
              </button>
              <button className="hover:opacity-70 transition-opacity transform translate-y-1" onClick={() => handleTestimonialNav(1)}>
                <img 
                  src="https://cdn.prod.website-files.com/638b48215fd2fd34538fa6bc/6390183d1279b312ac061558_Vector%2057.svg" 
                  loading="lazy" 
                  alt="Arrow Right" 
                  className="w-12 h-12 custom-arrow-icon"
                />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Talent Grid Section */}
      <section className="px-4 sm:px-6 py-20 bg-[#1f2e40]">
        <div className="max-w-7xl mx-auto space-y-10">
          {/* Mobile-only Center Card */}
          <div className="md:hidden">
            <div className="flip-card center-card">
              <div className="flip-card-inner">
                <div className="flip-card-front flex flex-col items-center justify-center">
                  <h3 className="text-2xl font-bold text-white mb-4">Talent for all your needs</h3>
                  <p className="text-gray-300 text-base max-w-2xl">
                    Thousands of Talented Teenagers for all your business needs. Register your interest and start working with smartest talent around.
                  </p>
                </div>
                <div className="flip-card-back">
                  <h4>Why Choose Us?</h4>
                  <p>Access a diverse pool of talented individuals ready to bring fresh perspectives and innovative solutions to your projects. Our platform connects you with the best young talent across various domains.</p>
                  <button className="view-button">
                    Learn More
                    <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-5">
            {[
              { 
                title: 'Social media marketing',
                icon: (
                  <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M49.5398 48.075C49.5398 48.8836 48.8824 49.5397 48.0751 49.5397C47.2679 49.5397 46.6104 48.8837 46.6104 48.075C46.6104 47.266 47.2678 46.6103 48.0751 46.6103C48.8815 46.6103 49.5398 47.266 49.5398 48.075ZM44.7473 48.075C44.7473 48.8836 44.0951 49.5397 43.2826 49.5397C42.4753 49.5397 41.8178 48.8837 41.8178 48.075C41.8178 47.266 42.4753 46.6103 43.2826 46.6103C44.0951 46.6103 44.7473 47.266 44.7473 48.075ZM54.3323 48.075C54.3323 48.8836 53.6749 49.5397 52.8676 49.5397C52.0551 49.5397 51.4029 48.8837 51.4029 48.075C51.4029 47.266 52.055 46.6103 52.8676 46.6103C53.674 46.6103 54.3323 47.266 54.3323 48.075ZM47.6765 17.3635C48.2351 17.6878 48.4284 18.4036 48.1024 18.964C47.8866 19.3401 47.4942 19.5502 47.0912 19.5502C46.8926 19.5502 46.6878 19.4997 46.505 19.3933L43.697 17.7731C43.1385 17.4497 42.9451 16.733 43.2712 16.1726C43.592 15.6128 44.3104 15.4199 44.8685 15.7433L47.6765 17.3635ZM43.2716 8.03326C42.9456 7.47297 43.1389 6.7562 43.6975 6.43277L46.5055 4.8126C47.064 4.48917 47.7825 4.6812 48.1028 5.24193C48.4289 5.80222 48.2355 6.51978 47.677 6.84242L44.869 8.46259C44.6866 8.56938 44.4818 8.61947 44.2828 8.61947C43.8789 8.61859 43.4865 8.40854 43.2716 8.03326ZM46.3169 10.9305H49.3899C50.0363 10.9305 50.5619 11.4556 50.5619 12.1034C50.5619 12.7502 50.0367 13.2754 49.3899 13.2754H46.3169C45.6701 13.2754 45.1449 12.7502 45.1449 12.1034C45.1449 11.4552 45.6701 10.9305 46.3169 10.9305ZM21.2381 23.3186L20.5249 17.8692H21.4982L22.1671 23.1169L21.2381 23.3186ZM14.9471 12.1019C14.9471 10.2141 16.478 8.6782 18.3685 8.6782H21.3589V15.5264H18.3685C16.478 15.526 14.9471 13.9897 14.9471 12.1019ZM36.7432 3.31493C36.7432 2.78014 37.1796 2.34421 37.7166 2.34421C38.2527 2.34421 38.6838 2.78014 38.6838 3.31493V20.8891C38.6838 21.4239 38.2527 21.8599 37.7166 21.8599C37.1805 21.8599 36.7432 21.4239 36.7432 20.8891V3.31493ZM41.7072 12.1024C41.7072 12.595 41.4307 13.0252 41.0273 13.248L41.0269 10.9559C41.4307 11.1792 41.7072 11.6089 41.7072 12.1024ZM23.7032 8.98802C27.8269 8.41498 31.5248 7.16872 34.3992 5.39646V18.8072C31.5248 17.0349 27.8269 15.7887 23.7032 15.2156V8.98802ZM37.7158 24.2032C39.5399 24.2032 41.027 22.7161 41.027 20.8885V15.6982C42.7403 15.3985 44.0508 13.9001 44.0508 12.1014C44.0508 10.3019 42.7408 8.80386 41.027 8.50406V3.31471C41.027 1.48709 39.5399 0 37.7158 0C36.1738 0 34.8743 1.05597 34.5043 2.48111C31.8238 4.54688 27.8161 6.04849 23.3496 6.66902C23.1396 6.4616 22.8465 6.33372 22.5314 6.33372H18.369C15.191 6.33372 12.6036 8.92114 12.6036 12.1018C12.6036 15.2117 15.0741 17.7533 18.1586 17.8642L18.9491 23.9056C19.0264 24.4896 19.3305 24.998 19.8174 25.3373C20.1712 25.5878 20.586 25.7179 21.0056 25.7179C21.1546 25.7179 21.304 25.702 21.453 25.6691L22.8952 25.3562C23.9621 25.1264 24.6587 24.1376 24.5206 23.0579L23.8246 17.6027C28.0972 18.261 31.9173 19.7287 34.5043 21.7206C34.8743 23.1476 36.1738 24.203 37.7158 24.203V24.2032ZM33.7028 50.7951C33.7801 51.4375 33.3214 52.0211 32.6745 52.0976C31.7899 52.2039 30.8948 52.2571 29.9992 52.2571C29.297 52.2571 28.5895 52.2237 27.8873 52.1582C27.2462 52.0971 26.7703 51.5254 26.8314 50.8812C26.8925 50.2374 27.4615 49.7641 28.1084 49.8247C29.5344 49.9592 30.9775 49.9407 32.3983 49.7702C33.0398 49.6925 33.6256 50.1517 33.703 50.795L33.7028 50.7951ZM7.74424 30.0001C7.74424 25.9687 8.82746 22.019 10.8898 18.5795C11.2272 18.0245 11.9457 17.8438 12.4981 18.1765C13.0566 18.5087 13.2333 19.2285 12.9015 19.7844C11.0607 22.8601 10.0882 26.3931 10.0882 30.0004C10.0882 30.6473 9.56307 31.1724 8.91622 31.1724C8.26365 31.1724 7.74423 30.6473 7.74423 30.0004L7.74424 30.0001ZM50.8326 22.1495C52.0433 25.3737 52.4963 28.9002 52.1312 32.3485C52.0701 32.9501 51.5617 33.3983 50.9702 33.3983C50.9263 33.3983 50.8876 33.3965 50.8428 33.3917C50.2016 33.324 49.7319 32.7479 49.8035 32.1042C50.1243 29.0158 49.7209 25.8593 48.6373 22.9753C48.4109 22.3702 48.7146 21.6939 49.3232 21.4658C49.9261 21.2378 50.6006 21.5445 50.8327 22.1496L50.8326 22.1495ZM48.0739 57.6545C53.3586 57.6545 57.6536 53.3577 57.6536 48.0748C57.6536 42.7923 53.3585 38.4946 48.0739 38.4946C42.7893 38.4946 38.4941 42.7914 38.4941 48.0748C38.4941 49.9451 39.0303 51.7582 40.0528 53.3169C40.2576 53.6241 40.3015 54.0086 40.1802 54.3544L39.2741 56.875L41.7947 55.9715C41.9221 55.925 42.0544 55.9026 42.1928 55.9026C42.4139 55.9026 42.6402 55.9676 42.834 56.0941C44.393 57.1154 46.2005 57.6546 48.0738 57.6546L48.0739 57.6545ZM48.0739 36.152C41.4959 36.152 36.1515 41.5008 36.1515 48.0755C36.1515 50.2041 36.71 52.2734 37.7823 54.0958L36.2288 58.4212C36.0798 58.8479 36.1849 59.3243 36.5052 59.6451C36.826 59.9659 37.301 60.0731 37.7273 59.9202L42.0558 58.3689C43.8799 59.4372 45.947 59.9997 48.0752 59.9997C54.6475 59.9997 59.9976 54.6508 59.9976 48.0762C59.9976 41.5009 54.6471 36.1516 48.0741 36.1516L48.0739 36.152ZM20.2479 57.6545H8.18714L8.1867 44.7422C9.63509 43.0504 11.8631 40.1808 10.8071 36.8833C10.6858 36.5032 10.9842 36.1547 11.1169 36.0225C11.4429 35.7004 12.0015 35.4508 12.5099 35.6208C13.1563 35.8366 13.6432 36.7264 13.8419 38.0628C13.9966 39.099 13.8366 40.3272 13.7092 41.315C13.6481 41.791 13.5932 42.2027 13.5765 42.5657C13.5378 43.3211 13.5044 44.033 13.9966 44.6358C14.538 45.2959 15.4283 45.4128 16.2909 45.4756C16.3186 45.4774 16.3459 45.4782 16.3797 45.4782H22.1117C22.3662 45.4782 22.6536 45.6101 22.8078 45.7986C22.9238 45.9357 22.9076 46.0236 22.9018 46.0526L22.5811 47.8894H16.8213C16.1745 47.8894 15.6494 48.4137 15.6494 49.0614C15.6494 49.7083 16.1745 50.2334 16.8213 50.2334H22.1724L21.7522 52.6358H16.3792C15.7323 52.6358 15.2072 53.16 15.2072 53.8078C15.2072 54.4546 15.7323 54.9797 16.3792 54.9797H21.3431L21.0447 56.6773C21.028 56.7766 20.8566 57.6542 20.2485 57.6542L20.2479 57.6545ZM2.34407 45.4791H5.84294V57.6545H2.34407V45.4791ZM22.1108 43.1355H16.4175C16.1798 43.1171 16.0141 43.0973 15.8976 43.0793C15.9029 42.9505 15.9086 42.8011 15.9139 42.6842C15.9302 42.414 15.975 42.0448 16.0299 41.6186C16.1789 40.4866 16.3612 39.0782 16.1626 37.7181C15.7038 34.6495 14.1395 33.6946 13.2495 33.3988C11.9725 32.9721 10.4855 33.3491 9.46289 34.3577C8.54534 35.2673 8.21361 36.4792 8.57302 37.6007C9.1979 39.5443 7.94286 41.3957 6.47248 43.1368L1.17199 43.1363C0.525572 43.1363 0 43.6606 0 44.3083V58.8271C0 59.474 0.525133 60 1.17199 60H20.248C21.8015 60 23.045 58.8271 23.3544 57.0817L25.2115 46.4578C25.3442 45.6888 25.1289 44.9197 24.6033 44.2918C23.9956 43.5671 23.0618 43.1352 22.1108 43.1352V43.1355Z" fill="currentColor"/>
                  </svg>
                ),
                description: 'Boost your online presence with our expert social media marketing services tailored for maximum engagement.'
              },
              { 
                title: 'Video Creation',
                icon: (
                  <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M39.9969 17H20.0025C16.1036 17 13.0045 20.1 13.0045 24V36C13.0045 39.9 16.1036 43 20.0025 43H39.9969C43.8958 43 46.9949 39.9 46.9949 36V24C46.9949 20.1 43.8958 17 39.9969 17ZM44.9955 36C44.9955 38.8 42.7961 41 39.9969 41H20.0025C17.2033 41 15.0039 38.8 15.0039 36V24C15.0039 21.2 17.2033 19 20.0025 19H39.9969C42.7961 19 44.9955 21.2 44.9955 24V36Z" fill="currentColor"/>
                    <path d="M22.0028 39.7008L40.0983 30.0008L22.0028 20.3008V39.7008ZM24.0022 23.7008L35.8983 30.0008L24.0022 36.4008V23.7008Z" fill="currentColor"/>
                    <path d="M58.1921 32.3C59.2918 32.2 60.0915 31.2 59.9916 30.1L59.1918 20.1C59.1918 19.5 58.8919 19 58.492 18.7C57.9921 18.3 57.4923 18.2 56.9924 18.2L55.0929 18.3L52.4937 14L53.4934 12.8C54.2932 12 54.0932 10.7 53.2934 10L45.5956 3.6C44.7958 2.8 43.4962 3 42.7964 3.8L41.0969 5.8L37.098 4V2C37.098 0.9 36.1983 0 35.0986 0H25.0014C23.9017 0 23.002 0.9 23.002 2V4.1L19.0031 6L17.4035 4C17.0037 3.6 16.5038 3.3 16.0039 3.3C15.5041 3.3 15.0042 3.5 14.6043 3.8L6.9065 10.2C6.10672 10.9 6.00675 12.2 6.70655 13L8.00619 14.5L5.50689 18.5L3.00759 18.3C1.9079 18.2 0.908184 19 0.808212 20.1L0.00843681 30.1C-0.0915351 31.2 0.70824 32.2 1.80793 32.3L2.70768 32.4L3.7074 37.2L2.30779 38C1.9079 38.3 1.50801 38.7 1.40804 39.2C1.30807 39.7 1.30807 40.2 1.60799 40.7L6.60658 49.4C6.9065 50 7.6063 50.4 8.3061 50.4C8.60602 50.4 9.00591 50.3 9.30582 50.1L11.2053 49L14.4044 52.2L13.7046 54C13.4047 55 14.0045 56.1 15.0042 56.5L24.4016 59.9C24.6015 60 24.9014 60 25.1014 60C26.0011 60 26.7009 59.5 27.0008 58.7L27.6007 57H32.4993L33.0991 58.7C33.1991 59.2 33.599 59.6 34.0988 59.8C34.2988 59.9 34.5987 60 34.8986 60C35.0986 60 35.3985 60 35.5984 59.9L44.9958 56.5C45.9955 56.1 46.5953 54.9 46.1954 53.9L45.6956 52.4L49.3945 49.1L50.7942 49.9C51.0941 50.1 51.494 50.2 51.7939 50.2C51.8938 50.2 52.0938 50.2 52.2937 50.1C52.7936 50 53.1935 49.7 53.4934 49.2L58.492 40.5C59.0918 39.6 58.7919 38.4 57.7922 37.8L55.8927 36.7L56.5925 32.3H58.1921ZM57.1924 20.3L57.9921 30.3L56.9924 30.4V30.2C57.0924 29.6 56.6925 29.1 56.1926 28.9C55.5928 28.8 55.0929 29.2 54.993 29.7L54.893 30.5L53.9933 30.6L53.1935 20.6L53.9933 20.5L54.793 21.8C54.993 22.3 55.6928 22.4 56.1926 22.1C56.5925 21.8 56.7925 21.2 56.4925 20.7L56.2926 20.4L57.1924 20.3ZM44.196 5.3L51.8938 11.7L51.394 12.3L51.294 12.2C50.9941 11.8 50.3943 11.6 49.8944 11.9C49.4945 12.2 49.2946 12.8 49.5945 13.3L49.9944 14L49.2946 14.8L41.5967 8.4L42.6964 8.9C43.1963 9.1 43.7961 8.9 43.9961 8.4C44.196 7.9 43.9961 7.3 43.4962 7.1L42.8964 6.8L44.196 5.3ZM25.0014 2H34.9986V3.2L34.3988 2.9C33.8989 2.7 33.2991 2.9 33.0991 3.4C32.8992 3.9 33.0991 4.5 33.599 4.7L34.9986 5.3V6H25.0014V5.3L26.0011 4.8C26.501 4.6 26.7009 4 26.501 3.5C26.301 3 25.7012 2.8 25.2013 3L25.0014 3.1V2ZM8.10559 11.7L15.8034 5.3L17.1031 6.9L16.7032 7.1C16.2033 7.3 16.0034 7.9 16.2033 8.4C16.4033 8.9 17.0031 9.1 17.5029 8.9L18.2027 8.6L10.7049 14.8L10.4049 14.4L11.0048 13.5C11.3047 13 11.2047 12.4 10.7049 12.1C10.205 11.8 9.60517 11.9 9.30525 12.4L9.00533 12.8L8.10559 11.7ZM2.0073 30.3L2.80708 20.3L4.20668 20.4C3.90677 20.9 4.00674 21.5 4.5066 21.8C4.90649 22.1 5.60629 22 5.90621 21.5L6.50604 20.6H6.80595L6.00618 30.6L4.5066 30.5L4.30666 29.5C4.10671 29 3.60685 28.7 3.00702 28.8C2.50716 28.9 2.10728 29.4 2.20725 30L2.30722 30.3H2.0073ZM8.20556 48.4006L3.20697 39.7006L4.10671 39.2006V39.3006C4.20668 39.8006 4.70654 40.2006 5.30637 40.1006C5.90621 39.9006 6.30609 39.4006 6.20612 38.8006L6.10615 38.1006L6.70598 37.7006L11.7046 46.4006L11.6046 46.5006L10.7049 45.6006C10.305 45.2006 9.70514 45.2006 9.30525 45.6006C8.90536 46.0006 8.90536 46.6006 9.30525 47.0006L9.80511 47.5006L8.20556 48.4006ZM25.1014 58.0006L15.704 54.6006L16.0039 53.7006H16.1039C16.5038 54.1006 17.1036 54.1006 17.5035 53.7006C17.9034 53.3006 17.9034 52.7006 17.5035 52.3006L16.8037 51.6006L17.1036 50.8006L26.501 54.2006L26.2011 55.0006H25.0014C24.4016 55.0006 24.0017 55.4006 24.0017 56.0006C24.0017 56.6006 24.4016 57.0006 25.0014 57.0006H25.5013L25.1014 58.0006ZM44.296 54.7006L34.8986 58.1006L34.4987 57.0006H34.9986C35.5984 57.0006 35.9983 56.6006 35.9983 56.0006C35.9983 55.4006 35.5984 55.0006 34.9986 55.0006H33.7989L33.499 54.3006L42.8964 50.9006L43.2963 51.9006L42.5965 52.5006C42.1966 52.9006 42.0966 53.5006 42.4965 53.9006C42.8964 54.3006 43.4962 54.4006 43.8961 54.0006L43.9961 53.9006L44.296 54.7006ZM56.793 39.7006L51.7944 48.4006L50.8947 47.9006L51.3946 47.4006C51.7944 47.0006 51.7944 46.4006 51.4945 46.0006C51.0946 45.6006 50.4948 45.5006 50.0949 45.9006L48.9952 46.8006L48.2954 46.4006L53.294 37.7006L53.6939 37.9006L53.394 39.6006C53.294 40.2006 53.6939 40.7006 54.1938 40.8006C54.7936 40.9006 55.2935 40.5006 55.3934 40.0006L55.5934 39.0006L56.793 39.7006ZM53.9938 35.8006C53.5939 35.7006 53.194 35.7006 52.7942 35.7006C52.2943 35.8006 51.8944 36.1006 51.5945 36.6006L46.5959 45.3006C45.9961 46.2006 46.296 47.4006 47.2957 48.0006L47.5956 48.1006L44.9964 50.4006L44.8964 50.0006C44.7964 49.5006 44.3965 49.2006 43.8967 48.9006C43.3968 48.6006 42.8969 48.6006 42.3971 48.8006L32.9997 52.2006C32 52.6006 31.4002 53.8006 31.8001 54.8006V54.9006H28.301L28.401 54.7006C28.501 54.2006 28.501 53.7006 28.301 53.2006C28.1011 52.7006 27.7012 52.4006 27.2014 52.2006L17.804 48.8006C17.3041 48.7006 16.8043 48.7006 16.3044 48.9006C15.8046 49.1006 15.5046 49.5006 15.3047 50.0006L13.0054 47.9006C13.8051 47.3006 14.105 46.3006 13.5052 45.3006L8.50662 36.6006C8.00676 35.7006 6.8071 35.4006 5.80738 35.9006L5.60743 36.0006L4.90763 32.5006L5.80738 32.6006H6.20726C6.60715 32.6006 7.00704 32.4006 7.30696 32.2006C7.70684 31.8006 8.00676 31.3006 8.00676 30.8006L8.80653 20.8006C8.90651 19.9006 8.40665 19.1006 7.60687 18.8006L9.30639 16.1006C9.70628 16.6006 10.2061 16.8006 10.806 16.8006C11.2059 16.8006 11.7057 16.7006 12.0056 16.4006L19.8034 10.0006C20.2033 9.60057 20.5032 9.10057 20.5032 8.60057C20.5032 8.20057 20.4033 7.90057 20.3033 7.60057L23.0025 6.20057C23.1025 7.20057 24.0023 8.00057 25.002 8.00057H34.9992C35.9989 8.00057 36.7987 7.20057 36.9986 6.30057L39.7978 7.60057C39.6978 7.90057 39.5979 8.20057 39.5979 8.60057C39.5979 9.20057 39.8978 9.70057 40.2977 10.0006L47.9955 16.4006C48.3954 16.7006 48.7953 16.9006 49.2951 16.9006C49.795 16.9006 50.3948 16.7006 50.7947 16.1006L51.0946 15.8006L52.7942 18.6006C51.7944 18.8006 51.0946 19.7006 51.1946 20.8006L51.9944 30.8006C51.9944 31.4006 52.2943 31.9006 52.6942 32.2006C52.9941 32.5006 53.394 32.7006 53.7939 32.7006H54.1938H54.4937L53.9938 35.8006Z" fill="currentColor"/>
                  </svg>
                ),
                description: 'Professional video production services to showcase your brand and captivate your audience.'
              },
              { 
                title: 'Website Design',
                icon: (
                  <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M4.57813 5H55.0394L55.0401 5.00055C57.5601 5.00055 59.6102 7.05051 59.6102 9.57062V53.3827C59.6102 53.9139 59.1799 54.3442 58.6487 54.3442L32.5425 54.3447H0.961455C0.430292 54.3447 0 53.9144 0 53.3833V16.6008C0 16.5863 0.00212448 16.5727 0.00423779 16.5591C0.00580341 16.5491 0.0073629 16.5391 0.00804789 16.5289V9.57014C0.00804789 8.79754 0.201192 8.04158 0.567108 7.38379C0.747916 7.03022 1.00973 6.67826 1.35204 6.33595C2.20128 5.47589 3.34842 5 4.57813 5ZM2.71523 7.69119C2.51242 7.89401 2.36541 8.08877 2.2624 8.28996L2.26197 8.28989C2.03663 8.69604 1.92986 9.11721 1.92986 9.57004V15.6393H57.686V9.57004C57.686 8.11021 56.4982 6.92288 55.0388 6.92288H4.57757C3.86608 6.92288 3.20401 7.19598 2.71523 7.69119ZM28.028 46.3869V52.4207H31.5792V46.3869H28.028ZM26.449 44.4646H33.1583L34.2394 37.3696L29.8039 32.448L25.3679 37.3696L26.449 44.4646ZM33.5031 52.4207H57.6864L57.6859 17.5694H1.92158V52.4207H26.1049V46.3869H25.6226C25.1477 46.3869 24.7437 46.0398 24.6724 45.5703L23.3987 37.2085C23.3552 36.9237 23.4416 36.6339 23.6347 36.4199L29.0896 30.3679C29.455 29.9628 30.1535 29.9628 30.5184 30.3679L35.9732 36.4199C36.1664 36.6339 36.2528 36.9237 36.2093 37.2085L34.9356 45.5703C34.8642 46.0398 34.4602 46.3869 33.9854 46.3869H33.5031V52.4207ZM6.87346 12.4088C7.40462 12.4088 7.83491 11.9785 7.83491 11.4473C7.83491 10.9167 7.40462 10.4859 6.87346 10.4859C6.3423 10.4859 5.912 10.9167 5.912 11.4473C5.912 11.9785 6.3423 12.4088 6.87346 12.4088ZM12.2145 11.4473C12.2145 11.9785 11.7837 12.4088 11.2531 12.4088C10.7219 12.4088 10.2916 11.9785 10.2916 11.4473C10.2916 10.9167 10.7219 10.4859 11.2531 10.4859C11.7837 10.4859 12.2145 10.9167 12.2145 11.4473ZM15.6341 12.4088C16.1652 12.4088 16.5955 11.9785 16.5955 11.4473C16.5955 10.9167 16.1652 10.4859 15.6341 10.4859C15.1034 10.4859 14.6726 10.9167 14.6726 11.4473C14.6726 11.9785 15.1034 12.4088 15.6341 12.4088ZM29.8039 37.5918C28.3488 37.5918 27.1658 38.7748 27.1658 40.2293C27.1658 41.6844 28.3488 42.8668 29.8039 42.8668C31.2589 42.8668 32.4419 41.6838 32.4419 40.2293C32.4419 38.7748 31.2589 37.5918 29.8039 37.5918ZM29.8039 40.9439C29.4095 40.9439 29.0887 40.6231 29.0887 40.2293C29.0887 39.8355 29.4095 39.5146 29.8039 39.5146C30.1982 39.5146 30.519 39.8355 30.519 40.2293C30.519 40.6236 30.1982 40.9439 29.8039 40.9439ZM34.2836 20.632V24.0508L34.2835 24.0509C40.0807 25.8972 44.1481 31.1348 44.5119 37.2045H47.2583C47.7895 37.2045 48.2198 37.6348 48.2198 38.1659V45.5072C48.2198 46.0383 47.7895 46.4686 47.2583 46.4686H39.9176C39.3865 46.4686 38.9562 46.0383 38.9562 45.5072V38.1659C38.9562 37.6348 39.3865 37.2045 39.9176 37.2045H42.589C42.2423 32.1794 38.977 27.8255 34.2835 26.078V27.9702C34.2835 28.5014 33.8532 28.9317 33.322 28.9317H25.9834C25.4522 28.9317 25.0219 28.5014 25.0219 27.9702V26.1943C20.5263 28.004 17.3893 32.2673 17.0191 37.1249H19.6883C20.2195 37.1249 20.6498 37.5552 20.6498 38.0864V45.4277C20.6498 45.9588 20.2195 46.3891 19.6883 46.3891H12.3476C11.8165 46.3891 11.3862 45.9588 11.3862 45.4277V38.0864C11.3862 37.5552 11.8165 37.1249 12.3476 37.1249H15.0963C15.4875 31.2257 19.4256 26.0671 25.0221 24.1485V20.632C25.0221 20.1008 25.4524 19.6706 25.9835 19.6706H33.3222C33.8533 19.6706 34.2836 20.1008 34.2836 20.632ZM13.3095 44.4666H18.7273L18.7273 39.0483H16.0382C16.0351 39.0485 16.0321 39.0494 16.0291 39.0503C16.0256 39.0514 16.0219 39.0526 16.0178 39.0526C16.0144 39.0526 16.011 39.0515 16.0077 39.0504C16.0043 39.0493 16.0009 39.0483 15.9975 39.0483H13.3095V44.4666ZM26.9453 27.0093H32.361V21.5936H26.9453V27.0093ZM40.8802 44.5463H46.298V39.1279H40.8802V44.5463Z" fill="currentColor"/>
                  </svg>
                ),
                description: 'Custom website designs that are visually stunning and optimized for performance and user experience.'
              },
              { 
                title: 'Influencer Marketing',
                icon: (
                  <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M18.7267 0H40.5448C42.3522 0.00207792 44.0853 0.721454 45.3637 1.99935C46.6416 3.27766 47.361 5.01065 47.363 6.81818V53.1818C47.361 54.9892 46.6416 56.7222 45.3637 58.0007C44.0854 59.2786 42.3524 59.998 40.5448 60H18.7267C16.9193 59.9979 15.1862 59.2785 13.9078 58.0007C12.6299 56.7223 11.9105 54.9894 11.9085 53.1818V6.81818C11.9106 5.01078 12.6299 3.27777 13.9078 1.99935C15.1861 0.721389 16.9191 0.00202922 18.7267 0ZM40.5448 2.72727H18.7268C17.6421 2.72829 16.6021 3.16001 15.8351 3.92655C15.0685 4.69369 14.6368 5.73361 14.6358 6.81823V49.091H17.3631V43.6364C17.3662 41.4489 18.1196 39.3289 19.4968 37.6299C20.8746 35.9304 22.7932 34.755 24.9326 34.2994C22.1997 32.8845 20.2496 30.3134 19.6231 27.3006C18.9966 24.2871 19.7601 21.152 21.702 18.7646C23.6445 16.3772 26.5585 14.9912 29.6358 14.9912C32.7131 14.9912 35.6271 16.3772 37.5696 18.7646C39.5116 21.152 40.2751 24.2872 39.6485 27.3006C39.022 30.3136 37.0719 32.8845 34.3391 34.2994C36.4783 34.755 38.397 35.9304 39.7748 37.6299C41.1521 39.3289 41.9055 41.4489 41.9085 43.6364V49.091H44.6358V6.81823C44.6348 5.73356 44.2031 4.69358 43.4365 3.92655C42.6694 3.16 41.6295 2.72829 40.5448 2.72727ZM24.3319 30.5301C25.7386 31.9369 27.6467 32.7273 29.6358 32.7273C31.6243 32.7247 33.5303 31.9343 34.9365 30.5281C36.3423 29.1223 37.1337 27.216 37.1363 25.2278C37.1363 23.2382 36.3464 21.3307 34.9397 19.9239C33.5334 18.5171 31.6254 17.7268 29.6363 17.7268C27.6471 17.7262 25.7391 18.5166 24.3324 19.9229C22.9256 21.3296 22.1352 23.2377 22.1352 25.2268C22.1352 27.2158 22.9256 29.1239 24.3319 30.5301ZM37.1819 38.8175C35.9035 37.5396 34.1706 36.8202 32.363 36.8182H26.9085C25.1011 36.8203 23.3681 37.5396 22.0896 38.8175C20.8117 40.0958 20.0923 41.8288 20.0903 43.6364V49.0909H39.1812V43.6364C39.1791 41.829 38.4598 40.0959 37.1819 38.8175ZM18.7267 57.2727H40.5447C41.6294 57.2717 42.6694 56.84 43.4364 56.0735C44.203 55.3063 44.6347 54.2664 44.6357 53.1818V51.8181H14.6357V53.1818C14.6367 54.2664 15.0684 55.3064 15.835 56.0735C16.6021 56.84 17.642 57.2717 18.7267 57.2727ZM30.9997 8.18151H22.8179C22.0645 8.18151 21.4542 7.57123 21.4542 6.81788C21.4542 6.06453 22.0645 5.45424 22.8179 5.45424H30.9997C31.753 5.45424 32.3633 6.06453 32.3633 6.81788C32.3633 7.57123 31.753 8.18151 30.9997 8.18151ZM37.8188 6.81788C37.8188 7.57123 37.2085 8.18151 36.4552 8.18151C35.7018 8.18151 35.0915 7.57123 35.0915 6.81788C35.0915 6.06453 35.7018 5.45424 36.4552 5.45424C37.2085 5.45424 37.8188 6.06453 37.8188 6.81788ZM30.818 26.585C31.1978 25.9347 32.0329 25.715 32.6833 26.0945H32.6833C33.3336 26.4743 33.5533 27.3089 33.1738 27.9598C32.4433 29.222 31.0954 29.9997 29.6369 29.9997C28.1785 29.9997 26.8306 29.222 26.1001 27.9598C25.7206 27.3095 25.9403 26.4739 26.5906 26.0945C27.2414 25.715 28.0765 25.9347 28.4559 26.585C28.7142 26.9873 29.1591 27.2303 29.637 27.2303C30.1148 27.2303 30.5597 26.9873 30.818 26.585ZM56.9093 28.6364H52.8179C52.0645 28.6364 51.4542 29.2467 51.4542 30.0001C51.4542 30.7534 52.0645 31.3637 52.8179 31.3637H56.9093C57.6627 31.3637 58.2729 30.7534 58.2729 30.0001C58.2729 29.2467 57.6627 28.6364 56.9093 28.6364ZM6.45455 28.6364C7.20739 28.637 7.81767 29.2472 7.81818 30.0001C7.81766 30.7529 7.20739 31.3632 6.45455 31.3637H2.36364C1.61029 31.3637 1 30.7534 1 30.0001C1 29.2467 1.61029 28.6364 2.36364 28.6364H6.45455ZM51.729 21.478C51.968 21.478 52.2029 21.4151 52.4098 21.2954L55.9518 19.2504H55.9513C56.6037 18.8735 56.8274 18.0395 56.451 17.387C56.0741 16.7352 55.2401 16.5114 54.5876 16.8878L51.0457 18.9328H51.0462C50.5105 19.2412 50.2492 19.8713 50.4095 20.4684C50.5693 21.065 51.1111 21.4794 51.729 21.4784L51.729 21.478ZM4.68457 16.8878L8.22652 18.9328C8.87891 19.3098 9.10262 20.1438 8.7257 20.7962C8.34921 21.4481 7.51523 21.6718 6.86284 21.2954H6.86335L3.3214 19.2504C2.669 18.8734 2.44529 18.0394 2.8217 17.387C3.19872 16.7351 4.03269 16.5114 4.68508 16.8878H4.68457ZM8.58757 41.5452L5.04562 43.5902H5.04613C4.39374 43.9666 3.55976 43.7429 3.18275 43.091C2.80634 42.4386 3.03005 41.6046 3.68245 41.2276L7.2244 39.1827H7.22389C7.87628 38.8063 8.71026 39.03 9.08675 39.6819C9.46367 40.3343 9.23996 41.1682 8.58757 41.5452ZM52.4099 38.7057L55.9518 40.7506C56.6042 41.1276 56.8279 41.9616 56.4515 42.614C56.0745 43.2659 55.2405 43.4896 54.5881 43.1132H54.5886L51.0467 41.0682C50.3943 40.6912 50.1706 39.8572 50.5475 39.2048C50.924 38.5529 51.758 38.3292 52.4104 38.7057H52.4099Z" fill="currentColor"/>
                  </svg>
                ),
                description: 'Leverage the power of influencers to expand your brand\'s reach and credibility.'
              },
              { 
                title: 'Mobile App Development',
                icon: (
                  <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M19.5153 5.173C19.1851 4.84185 19.0001 4.39357 19.0001 3.92621L19 3.47286H29.8604V3.92627C29.8604 4.39453 29.674 4.84422 29.3429 5.17532C29.0113 5.50689 28.5621 5.6929 28.0933 5.6929H20.7602C20.2928 5.69105 19.845 5.50409 19.5153 5.173ZM40.0335 52.3V42.9676C40.0335 42.9679 40.0335 42.9681 40.0335 42.9684L40.0335 42.9668V42.9676C40.0222 42.3634 39.6956 41.8077 39.1707 41.5048C38.6364 41.196 37.9783 41.196 37.444 41.5048C36.9097 41.8132 36.5804 42.3833 36.5804 43V52.3336C36.5894 53.45 36.1527 54.5243 35.3667 55.3176C34.5808 56.111 33.5108 56.5584 32.3938 56.5602H14.6806C13.5687 56.5602 12.502 56.1185 11.7156 55.3321C10.9293 54.5454 10.4875 53.479 10.4875 52.3667V7.69982C10.4875 6.5791 10.9329 5.504 11.7253 4.71111C12.5182 3.91875 13.5933 3.47325 14.714 3.47325H15.5809V3.92666C15.5809 5.30643 16.1273 6.63038 17.1001 7.60834C18.0734 8.58678 19.3941 9.1397 20.7743 9.14668H28.1075C29.4914 9.14489 30.8181 8.59427 31.7965 7.61584C32.7754 6.6375 33.3255 5.31071 33.3274 3.92678V3.59335C34.2532 3.81144 35.0782 4.33552 35.6688 5.0805C36.2589 5.82598 36.5807 6.74904 36.5807 7.70003V14.1467C36.5807 14.7638 36.91 15.3334 37.4443 15.6422C37.9786 15.9505 38.6366 15.9505 39.171 15.6422C39.7053 15.3335 40.0341 14.7638 40.0341 14.1467V7.70003C40.0378 5.66121 39.2314 3.7049 37.7922 2.26096C36.3533 0.816598 34.3993 0.00372025 32.3611 0H14.68C12.6409 0.00369049 10.6863 0.816551 9.24657 2.26049C7.80637 3.70442 6.99862 5.66074 7.00001 7.69991V52.3334C6.99668 54.3643 7.80025 56.3132 9.2349 57.7511C10.6691 59.1894 12.6157 59.9981 14.6469 60H32.3934C34.4298 59.9982 36.3811 59.1844 37.8153 57.739C39.2494 56.2937 40.0479 54.3359 40.0335 52.3ZM40.0335 42.9684C40.0337 42.9789 40.0338 42.9894 40.0338 43L40.0335 42.9684ZM53.5204 28.666C53.5092 28.1438 53.2646 27.6546 52.8536 27.3328L44.9407 20.9725C44.5942 20.6284 44.119 20.4466 43.6316 20.4726C43.1443 20.4982 42.6904 20.7289 42.3826 21.1079C42.0747 21.4868 41.9417 21.9779 42.0161 22.4601C42.091 22.9428 42.3663 23.3711 42.7737 23.639L42.7741 23.6394L49.0139 28.666L42.7471 33.6926C42.3723 33.9934 42.1398 34.4366 42.1054 34.9156C42.0709 35.395 42.2379 35.867 42.5657 36.2181C42.894 36.5692 43.3535 36.7677 43.8338 36.7659C44.2268 36.7668 44.6081 36.6329 44.9136 36.3859L52.8536 29.9993C53.2623 29.6756 53.5065 29.1873 53.5204 28.666ZM34.0618 22.4875C34.1106 22.0318 33.9753 21.5756 33.6865 21.2199L33.6865 21.22C33.3981 20.8652 32.9805 20.6392 32.5257 20.5918C32.0709 20.5439 31.6157 20.6792 31.2599 20.967L23.3534 27.3337C22.941 27.6541 22.6954 28.1443 22.6866 28.667C22.6987 29.1887 22.9428 29.6774 23.3534 30.0002L31.2599 36.3534C31.7408 36.6701 32.3481 36.7259 32.8787 36.5022C33.4093 36.279 33.7939 35.806 33.9037 35.2405C34.0139 34.6755 33.8348 34.0928 33.4265 33.6869L27.1867 28.6668L33.4265 23.6468C33.7841 23.3603 34.0129 22.9432 34.0618 22.4875ZM30.2457 49.9996C30.8628 49.9996 31.4324 50.3288 31.7412 50.8632C32.0495 51.397 32.0495 52.0555 31.7412 52.5898C31.4324 53.1237 30.8627 53.4529 30.2457 53.4529H18.639C18.0219 53.4529 17.4522 53.1237 17.1435 52.5898C16.8352 52.0555 16.8352 51.397 17.1435 50.8632C17.4523 50.3288 18.0219 49.9996 18.639 49.9996H30.2457Z" fill="currentColor"/>
                  </svg>
                ),
                description: 'Innovative mobile applications built with cutting-edge technology for seamless user experiences.'
              }
            ].map((service, index) => (
              <div key={service.title} className="flip-card">
                <div className="flip-card-inner">
                  <div className="flip-card-front">
                    <span className="text-cyan-200 text-4xl">{service.icon}</span>
                    <p className="text-white text-sm font-medium mt-4">{service.title}</p>
                  </div>
                  <div className="flip-card-back">
                    <h4>{service.title}</h4>
                    <p>{service.description}</p>
                    <button className="view-button">
                      View Details
                      <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid gap-5 md:grid-cols-5">
            {/* Campus Ambassador Card */}
            <div className="flip-card">
              <div className="flip-card-inner">
                <div className="flip-card-front">
                  <span className="text-cyan-200">
                    <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M59.9999 27.44H54.8275C54.4474 23.3495 52.0118 19.7195 48.3421 17.7746C44.6725 15.8302 40.2584 15.8302 36.5888 17.7746C32.9191 19.7195 30.4834 23.3495 30.1035 27.44H20.6897V25.4H28.9655V7.04H4.13793V25.4H12.4138V27.44H0V33.56H5.17242V51.92H8.27586V56H14.4828V51.92H27.931V43.76H46.5517V56H52.7586V43.76H54.8276V33.56H60L59.9999 27.44ZM42.4137 18.26C44.987 18.2472 47.4729 19.1807 49.3859 20.8783C51.2988 22.5758 52.5014 24.9151 52.7585 27.44H32.1209C32.3772 24.9242 33.5723 22.5918 35.4741 20.8956C37.3764 19.1993 39.8495 18.26 42.4139 18.26H42.4137ZM19.6551 23.36H13.4482V19.28H19.6551V23.36ZM6.20678 23.36V9.08H26.8964V23.36H21.724V17.24H11.3792V23.36H6.20678ZM14.4826 25.4H18.6206V27.44H14.4826V25.4ZM12.4137 53.96H10.3447V51.92H12.4137V53.96ZM25.862 49.88H7.24126V33.56H25.862V49.88ZM50.6895 53.96H48.6206V43.76H50.6895V53.96ZM52.7585 41.72H27.9309V33.56H52.7585V41.72ZM57.9309 31.52H2.06885V29.48H57.9309V31.52ZM42.4137 15.2C43.7853 15.2 45.101 14.6627 46.0714 13.7065C47.0412 12.7498 47.5861 11.4525 47.5861 10.1C47.5861 8.74754 47.0411 7.45033 46.0714 6.49351C45.1011 5.53727 43.7853 5 42.4137 5C41.042 5 39.7264 5.53732 38.756 6.49351C37.7862 7.45021 37.2413 8.74754 37.2413 10.1C37.2413 11.4525 37.7862 12.7497 38.756 13.7065C39.7263 14.6627 41.042 15.2 42.4137 15.2ZM42.4137 7.04C43.2366 7.04 44.0264 7.36239 44.6082 7.93614C45.19 8.5099 45.5171 9.2886 45.5171 10.0999C45.5171 10.9113 45.1901 11.6901 44.6082 12.2637C44.0263 12.8374 43.2365 13.1599 42.4137 13.1599C41.5908 13.1599 40.8009 12.8375 40.2192 12.2637C39.6374 11.69 39.3103 10.9113 39.3103 10.0999C39.3103 9.2886 39.6373 8.50979 40.2192 7.93614C40.8011 7.36249 41.5908 7.04 42.4137 7.04Z" fill="currentColor"/>
                    </svg>
                  </span>
                  <p className="text-white text-sm font-medium mt-4">Campus Ambassador</p>
                </div>
                <div className="flip-card-back">
                  <h4>Campus Ambassador</h4>
                  <p>Become a brand representative on your campus and help us connect with talented students while building your professional network.</p>
                  <button className="view-button">
                    View Details
                    <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Center Card */}
            <div className="flip-card center-card hidden md:block">
              <div className="flip-card-inner">
                <div className="flip-card-front flex flex-col items-center justify-center">
                  <h3 className="text-2xl font-bold text-white mb-4">Talent for all your needs</h3>
                  <p className="text-gray-300 text-base max-w-2xl">
                    Thousands of Talented Teenagers for all your business needs. Register your interest and start working with smartest talent around.
                  </p>
                </div>
                <div className="flip-card-back">
                  <h4>Why Choose Us?</h4>
                  <p>Access a diverse pool of talented individuals ready to bring fresh perspectives and innovative solutions to your projects. Our platform connects you with the best young talent across various domains.</p>
                  <button className="view-button">
                    Learn More
                    <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Research & Survey Card */}
            <div className="flip-card">
              <div className="flip-card-inner">
                <div className="flip-card-front">
                  <span className="text-cyan-200">
                    <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <g clipPath="url(#clip0_5702_425)">
                        <path fillRule="evenodd" clipRule="evenodd" d="M60 59.5749H6.58799V54.8644L0 48.2764L6.58799 41.6884V0H53.8371V4.10862H60V59.5749ZM57.9457 57.5206V6.16292H53.8371V57.5206H57.9457ZM51.7828 2.05431H8.6423L8.64145 39.6343L9.54434 38.7323C10.1092 38.1954 10.8535 37.8867 11.6326 37.8661C12.412 37.8459 13.1714 38.1147 13.7639 38.6213L15.727 36.6574C12.3828 32.9274 10.5853 28.0631 10.7004 23.0544C10.8155 18.0453 12.834 13.2686 16.3456 9.69551C19.8583 6.12243 24.5991 4.02136 29.6047 3.81914C34.6108 3.61734 39.5053 5.33005 43.2934 8.60873C47.0816 11.8873 49.4784 16.4853 49.9961 21.4687C50.5138 26.4521 49.1143 31.4457 46.0814 35.4333C43.0482 39.4208 38.6103 42.1034 33.6699 42.9352C28.7299 43.767 23.6584 42.6857 19.487 39.911L17.2722 42.1258C17.7945 42.7113 18.0737 43.4739 18.0526 44.258C18.032 45.0426 17.7128 45.7891 17.1603 46.3463L8.6423 54.8642V57.5206H51.7828V2.05431ZM17.8651 11.2776C14.5906 14.5521 12.7509 18.9937 12.7509 23.6245L12.7508 23.6244C12.7558 28.2537 14.5973 32.6919 17.871 35.9655C21.1442 39.2392 25.5825 41.0807 30.2121 41.0857C34.8426 41.0857 39.2841 39.2461 42.559 35.9715C45.8335 32.697 47.6732 28.2551 47.6732 23.6245C47.6732 18.994 45.8336 14.5525 42.559 11.2776C39.2845 8.00312 34.8426 6.16339 30.2121 6.16339C25.5815 6.16339 21.14 8.003 17.8651 11.2776ZM17.4112 38.3221C17.3347 38.2502 17.2582 38.1782 17.18 38.108L15.2302 40.0596L15.8323 40.6617L17.8105 38.6812C17.6721 38.5673 17.5417 38.4447 17.4112 38.3221ZM12.45 40.182C12.0442 39.7923 11.4032 39.7923 10.9974 40.182L2.90432 48.2768L7.61503 52.9875L15.7071 44.8923C16.1079 44.491 16.1079 43.8413 15.7071 43.4401L12.45 40.182ZM34.6145 8.86425C39.5999 10.3389 43.499 14.238 44.9736 19.2234L45.3671 20.5431H33.2948V8.47081L34.6145 8.86425ZM35.3491 11.2987V18.4888H42.5392C41.1919 15.2326 38.6053 12.646 35.3491 11.2987ZM45.6206 23.6246V22.5975H31.2405V8.21732H30.2133C25.5517 8.21594 21.1404 10.3257 18.2161 13.9561C15.292 17.586 14.1694 22.3453 15.1631 26.8994C16.1572 31.4538 19.1603 35.3129 23.3312 37.3942C25.4649 38.4723 27.8228 39.0331 30.2132 39.0317C34.298 39.0271 38.2144 37.4025 41.1029 34.5141C43.9914 31.6257 45.6159 27.7092 45.6205 23.6244L45.6206 23.6246ZM43.5273 24.6518C43.2641 28.0038 41.7482 31.1339 39.2807 33.4184C36.8131 35.7024 33.5758 36.9735 30.2133 36.9776C28.4891 36.9726 26.7828 36.6291 25.1917 35.9661L30.848 24.6518L43.5273 24.6518ZM16.8601 23.6246C16.8642 20.262 18.1353 17.0247 20.4193 14.5573C22.7038 12.0897 25.8339 10.5738 29.1859 10.3106V23.3819L23.3467 35.0607C19.3151 32.6629 16.849 28.3149 16.8601 23.6244V23.6246ZM46.6466 45.1948H21.9949V47.2491H46.6466V45.1948ZM17.8874 49.3031H46.6478V51.3574H17.8874V49.3031ZM46.6475 53.4122H15.8329V55.4665H46.6475V53.4122Z" fill="currentColor"/>
                      </g>
                      <defs>
                        <clipPath id="clip0_5702_425">
                          <rect width="60" height="60" fill="white"/>
                        </clipPath>
                      </defs>
                    </svg>
                  </span>
                  <p className="text-white text-sm font-medium mt-4">Research & Survey</p>
                </div>
                <div className="flip-card-back">
                  <h4>Research & Survey</h4>
                  <p>Gather valuable insights and data through our comprehensive research and survey services to make informed business decisions.</p>
                  <button className="view-button">
                    View Details
                    <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-5">
            {[
              { 
                title: 'Data Entry',
                icon: (
                  <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clipPath="url(#clip0_5702_425)">
                      <path fillRule="evenodd" clipRule="evenodd" d="M60 59.5749H6.58799V54.8644L0 48.2764L6.58799 41.6884V0H53.8371V4.10862H60V59.5749ZM57.9457 57.5206V6.16292H53.8371V57.5206H57.9457ZM51.7828 2.05431H8.6423L8.64145 39.6343L9.54434 38.7323C10.1092 38.1954 10.8535 37.8867 11.6326 37.8661C12.412 37.8459 13.1714 38.1147 13.7639 38.6213L15.727 36.6574C12.3828 32.9274 10.5853 28.0631 10.7004 23.0544C10.8155 18.0453 12.834 13.2686 16.3456 9.69551C19.8583 6.12243 24.5991 4.02136 29.6047 3.81914C34.6108 3.61734 39.5053 5.33005 43.2934 8.60873C47.0816 11.8873 49.4784 16.4853 49.9961 21.4687C50.5138 26.4521 49.1143 31.4457 46.0814 35.4333C43.0482 39.4208 38.6103 42.1034 33.6699 42.9352C28.7299 43.767 23.6584 42.6857 19.487 39.911L17.2722 42.1258C17.7945 42.7113 18.0737 43.4739 18.0526 44.258C18.032 45.0426 17.7128 45.7891 17.1603 46.3463L8.6423 54.8642V57.5206H51.7828V2.05431ZM17.8651 11.2776C14.5906 14.5521 12.7509 18.9937 12.7509 23.6245L12.7508 23.6244C12.7558 28.2537 14.5973 32.6919 17.871 35.9655C21.1442 39.2392 25.5825 41.0807 30.2121 41.0857C34.8426 41.0857 39.2841 39.2461 42.559 35.9715C45.8335 32.697 47.6732 28.2551 47.6732 23.6245C47.6732 18.994 45.8336 14.5525 42.559 11.2776C39.2845 8.00312 34.8426 6.16339 30.2121 6.16339C25.5815 6.16339 21.14 8.003 17.8651 11.2776ZM17.4112 38.3221C17.3347 38.2502 17.2582 38.1782 17.18 38.108L15.2302 40.0596L15.8323 40.6617L17.8105 38.6812C17.6721 38.5673 17.5417 38.4447 17.4112 38.3221ZM12.45 40.182C12.0442 39.7923 11.4032 39.7923 10.9974 40.182L2.90432 48.2768L7.61503 52.9875L15.7071 44.8923C16.1079 44.491 16.1079 43.8413 15.7071 43.4401L12.45 40.182ZM34.6145 8.86425C39.5999 10.3389 43.499 14.238 44.9736 19.2234L45.3671 20.5431H33.2948V8.47081L34.6145 8.86425ZM35.3491 11.2987V18.4888H42.5392C41.1919 15.2326 38.6053 12.646 35.3491 11.2987ZM45.6206 23.6246V22.5975H31.2405V8.21732H30.2133C25.5517 8.21594 21.1404 10.3257 18.2161 13.9561C15.292 17.586 14.1694 22.3453 15.1631 26.8994C16.1572 31.4538 19.1603 35.3129 23.3312 37.3942C25.4649 38.4723 27.8228 39.0331 30.2132 39.0317C34.298 39.0271 38.2144 37.4025 41.1029 34.5141C43.9914 31.6257 45.6159 27.7092 45.6205 23.6244L45.6206 23.6246ZM43.5273 24.6518C43.2641 28.0038 41.7482 31.1339 39.2807 33.4184C36.8131 35.7024 33.5758 36.9735 30.2133 36.9776C28.4891 36.9726 26.7828 36.6291 25.1917 35.9661L30.848 24.6518L43.5273 24.6518ZM16.8601 23.6246C16.8642 20.262 18.1353 17.0247 20.4193 14.5573C22.7038 12.0897 25.8339 10.5738 29.1859 10.3106V23.3819L23.3467 35.0607C19.3151 32.6629 16.849 28.3149 16.8601 23.6244V23.6246ZM46.6466 45.1948H21.9949V47.2491H46.6466V45.1948ZM17.8874 49.3031H46.6478V51.3574H17.8874V49.3031ZM46.6475 53.4122H15.8329V55.4665H46.6475V53.4122Z" fill="currentColor"/>
                    </g>
                    <defs>
                      <clipPath id="clip0_5702_425">
                        <rect width="60" height="60" fill="white"/>
                      </clipPath>
                    </defs>
                  </svg>
                ),
                description: 'Accurate and efficient data entry services to keep your business operations running smoothly.'
              },
              { 
                title: 'Voice Over',
                icon: (
                  <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M31.7456 49.1249V57.4998H39.8433C41.7121 57.4998 41.7121 59.9996 39.8433 59.9996L21.1565 60C19.2877 60 19.2877 57.5002 21.1565 57.5002H29.2542V49.1249C19.2877 48.4374 12 40.6249 12 30.6249C12 28.7498 14.6162 28.7498 14.6162 30.6249C14.6162 39.3747 21.7172 46.5624 30.5 46.5624C39.2829 46.562 46.3838 39.3747 46.3838 30.6249C46.3838 28.7498 49 28.7498 49 30.6249C49 40.6247 41.7119 48.4374 31.7456 49.1249ZM42.3347 11.9375V30.5625C42.3347 37.1873 37.1025 42.4999 30.4997 42.4999C23.8969 42.4999 18.6646 37.1249 18.6646 30.5625V11.9375C18.6646 5.37488 23.8969 0 30.4997 0C37.1025 0 42.3347 5.37499 42.3347 11.9375ZM39.8433 30.5625V27.5002H34.2375C32.9918 27.5002 32.9918 25.6251 34.2375 25.6251H39.8433V22.5001H34.2375C32.9918 22.5001 32.9918 20.625 34.2375 20.625H39.8433V17.5H34.2375C32.9918 17.5 32.9918 15.6249 34.2375 15.6249H39.8433V11.9375C39.8433 6.81227 35.6079 2.62488 30.4999 2.62488C25.3919 2.62488 21.1565 6.81238 21.1565 11.9375V15.6249H26.7623C28.008 15.6249 28.008 17.5 26.7623 17.5H21.1565V20.625H26.7623C28.008 20.625 28.008 22.5001 26.7623 22.5001H21.1565V25.6251H26.7623C28.008 25.6251 28.008 27.5002 26.7623 27.5002H21.1565V30.5628C21.1565 35.688 25.3919 39.8754 30.4999 39.8754C35.6079 39.8749 39.8433 35.6877 39.8433 30.5625Z" fill="currentColor"/>
                  </svg>
                ),
                description: 'Professional voice over services with a variety of voice talents to suit your project needs.'
              },
              { 
                title: 'Content Writing',
                icon: (
                  <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4.2948 4.00013C1.94044 4.00013 0 5.94886 0 8.31327V51.6869C0 54.0513 1.94044 56 4.2948 56H42.831C45.1859 56 47.1263 54.0513 47.1263 51.6869V37.6531L59.5862 25.14C60.1379 24.5794 60.1379 23.6782 59.5862 23.1181L54.5754 18.0854C54.2723 17.7735 53.8444 17.6166 53.412 17.6587C53.0889 17.6998 52.7888 17.8502 52.5621 18.0854L47.1264 23.5448V8.31314C47.1264 5.94873 45.186 4 42.8311 4L4.2948 4.00013ZM4.2948 6.87547H42.831C43.6489 6.87547 44.2626 7.49177 44.2626 8.31314V12.6268H2.86299V8.31314C2.86299 7.49175 3.47692 6.87547 4.2948 6.87547ZM35.6726 8.31314C34.8816 8.31314 34.241 8.95702 34.241 9.75132C34.241 10.5451 34.8816 11.189 35.6726 11.189C36.4635 11.189 37.1041 10.5451 37.1041 9.75132C37.1041 8.957 36.4635 8.31314 35.6726 8.31314ZM40.6833 8.31314C39.8929 8.31314 39.2518 8.95702 39.2518 9.75132C39.2518 10.5451 39.8929 11.189 40.6833 11.189C41.4743 11.189 42.1149 10.5451 42.1149 9.75132C42.1149 8.957 41.4743 8.31314 40.6833 8.31314ZM2.86299 15.5021H44.2626V26.4205L33.2344 37.4963C32.9652 37.7636 32.8124 38.1267 32.8094 38.5073V43.5395C32.8094 44.3333 33.4501 44.9771 34.241 44.9771H39.2518C39.6302 44.9741 39.9923 44.8207 40.2584 44.5504L44.2625 40.5292V51.6871C44.2625 52.5085 43.6488 53.1248 42.831 53.1248H4.29477C3.47687 53.1248 2.86322 52.5085 2.86322 51.6871L2.86299 15.5021ZM7.73941 20.5348C7.35991 20.5524 7.00289 20.7209 6.74674 21.0032C6.49058 21.2855 6.35676 21.6586 6.37473 22.0397C6.39271 22.4213 6.56048 22.7799 6.8416 23.0366C7.12272 23.2939 7.49423 23.4283 7.87372 23.4102H33.6441C34.027 23.4157 34.3965 23.2668 34.6697 22.9965C34.9423 22.7262 35.0961 22.3571 35.0961 21.9725C35.0961 21.5874 34.9423 21.2188 34.6697 20.9485C34.3965 20.6782 34.027 20.5293 33.6441 20.5348H7.87372C7.82928 20.5323 7.78435 20.5323 7.73941 20.5348ZM53.5682 21.1185L56.5657 24.1293L54.6418 26.061L51.6443 23.0507L53.5682 21.1185ZM49.631 25.0726L52.6284 28.0829L38.6695 42.1014H35.6721V39.0906L49.631 25.0726ZM7.73928 27.9502C7.35978 27.9678 7.00277 28.1368 6.74661 28.4191C6.49046 28.7014 6.35663 29.074 6.3746 29.4556C6.39258 29.8367 6.56035 30.1953 6.84147 30.4525C7.12259 30.7093 7.4941 30.8437 7.87359 30.8256H25.0538C25.4368 30.8311 25.8063 30.6822 26.0789 30.4119C26.3521 30.1416 26.5059 29.773 26.5059 29.3879C26.5059 29.0033 26.3521 28.6342 26.0789 28.3639C25.8063 28.0936 25.4368 27.9447 25.0538 27.9502H7.87359C7.82915 27.9482 7.78422 27.9482 7.73928 27.9502ZM7.73928 36.5379C7.35978 36.5555 7.00277 36.7244 6.74661 37.0063C6.49046 37.2886 6.35663 37.6617 6.3746 38.0428C6.39258 38.4244 6.56035 38.783 6.84147 39.0402C7.12259 39.297 7.4941 39.4313 7.87359 39.4133H26.0734C26.4569 39.4188 26.8264 39.2699 27.099 38.9996C27.3721 38.7293 27.5254 38.3607 27.5254 37.9756C27.5254 37.5905 27.3721 37.2219 27.099 36.9516C26.8264 36.6813 26.4569 36.5324 26.0734 36.5379H7.87359C7.82915 36.5359 7.78422 36.5359 7.73928 36.5379ZM7.73928 43.9532C7.35978 43.9712 7.00277 44.1397 6.74661 44.4221C6.49046 44.7044 6.35663 45.077 6.3746 45.4586C6.39258 45.8397 6.56035 46.1987 6.84147 46.4555C7.12259 46.7127 7.4941 46.8466 7.87359 46.8291H25.0538C25.4368 46.8341 25.8063 46.6852 26.0789 46.4149C26.3521 46.1446 26.5059 45.776 26.5059 45.3909C26.5059 45.0063 26.3521 44.6372 26.0789 44.3674C25.8063 44.0971 25.4368 43.9477 25.0538 43.9532H7.87359C7.82915 43.9512 7.78422 43.9512 7.73928 43.9532Z" fill="currentColor"/>
                  </svg>
                ),
                description: 'Engaging and SEO-friendly content that resonates with your target audience and drives results.'
              },
              { 
                title: 'Graphics Design',
                icon: (
                  <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M45.7468 23.8104C46.4415 21.7261 48.3994 20.2102 50.6731 20.2102V20.2103C53.5156 20.2103 55.8522 22.5474 55.7892 25.4524C55.7892 28.2314 53.5156 30.5681 50.6736 30.5681C48.3368 30.5681 46.379 29.0521 45.7473 26.9679H35.7683V29.7469C35.7683 30.5681 35.0736 31.2628 34.2524 31.2628H25.5999C24.7787 31.2628 24.084 30.5681 24.084 29.7469V28.2944C19.9155 30.2522 16.947 34.2943 16.3787 39.0311H19.0943C19.9154 39.0311 20.6102 39.7258 20.6102 40.547L20.6106 49.0096C20.6106 49.8308 19.9159 50.5255 19.0947 50.5255H10.4422C9.62107 50.5255 8.92631 49.8308 8.92631 49.0096V40.3571C8.92631 39.536 9.62103 38.8412 10.4422 38.8412H13.2842C13.7895 33.8516 16.4421 29.4936 20.2947 26.778H14.042C13.3473 28.8624 11.3894 30.3783 9.11567 30.3783C6.33673 30.3783 4 28.1046 4 25.2626C4 22.4837 6.27368 20.1469 9.11567 20.1469C11.4524 20.1469 13.4102 21.6629 14.042 23.7471L24.0206 23.7476V20.9685C24.0206 20.1474 24.7153 19.4526 25.5365 19.4526H34.2519C35.0731 19.4526 35.7678 20.1473 35.7678 20.9685V22.421C39.9364 20.4633 42.9048 16.4212 43.4731 11.6843H40.7575C39.9364 11.6843 39.2416 10.9896 39.2416 10.1684V1.5159C39.2416 0.694759 39.9364 0 40.7575 0H49.347C50.1682 0 50.8629 0.694714 50.8629 1.5159L50.8625 10.2314C50.8625 11.0525 50.1678 11.7473 49.3466 11.7473H46.5046C45.9993 16.7368 43.3467 21.0948 39.4941 23.8104H45.7468ZM47.8315 3.0944H42.2735V8.6524H47.8315V3.0944ZM7.03136 25.326C7.03136 26.463 7.97896 27.4102 9.11557 27.4102C10.2522 27.4102 11.1993 26.5261 11.1998 25.326C11.1998 24.1889 10.2522 23.2418 9.11557 23.2418C7.97855 23.2418 7.03136 24.1894 7.03136 25.326ZM11.9572 47.6207H17.5152V42.0627H11.9572V47.6207ZM27.1151 28.1681H32.6731V22.6101H27.1151V28.1681ZM48.5889 25.3257C48.5889 26.4627 49.5365 27.4099 50.6731 27.4099C51.8101 27.4099 52.7573 26.5258 52.7573 25.3257C52.7573 24.1886 51.8097 23.2415 50.6731 23.2415C49.5361 23.2415 48.5889 24.189 48.5889 25.3257ZM41.7676 31.2C42.2729 31.2 42.7148 31.4524 43.0307 31.8947L50.1051 42.3155C50.3575 42.6315 50.4839 43.0733 50.3575 43.5157L48.2102 52.4841V58.484C48.2102 59.3051 47.5155 59.9999 46.6943 59.9999H36.7783C35.9572 59.9999 35.2624 59.3051 35.2624 58.484V52.4841L33.1152 43.5157C33.0517 43.1367 33.1152 42.6944 33.3676 42.3155L40.5046 31.8947C40.757 31.4524 41.2623 31.2 41.7676 31.2ZM38.3569 53.6209V56.9052H45.1779V53.6209H38.3569ZM37.978 50.5264H45.5569L47.2618 43.4528L43.3461 37.7054V43.3264C43.9144 43.7683 44.2933 44.463 44.2933 45.2842C44.2933 46.6737 43.1567 47.8103 41.7672 47.8103C40.3778 47.8103 39.2411 46.6737 39.2411 45.2842C39.2411 44.463 39.62 43.7687 40.1883 43.3264V37.7054L36.2727 43.4528L37.978 50.5264Z" fill="currentColor"/>
                  </svg>
                ),
                description: 'Creative and impactful graphic design solutions that bring your brand to life.'
              },
              { 
                title: 'Testing',
                icon: (
                  <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M52.4992 5.99969H56.2492L56.25 5.99968C57.2444 5.99968 58.1983 6.39478 58.9018 7.09831C59.6049 7.80138 60 8.75525 60 9.74965V43.4994C60 44.4942 59.6049 45.4481 58.9018 46.1512C58.1983 46.8543 57.2444 47.2494 56.25 47.2494H35.2748L36.0248 50.9994H37.4997C38.4941 50.9994 39.448 51.3945 40.1515 52.098C40.8546 52.8011 41.2497 53.7549 41.2497 54.7493V57.2496C41.2497 57.5811 41.1179 57.8987 40.8835 58.1335C40.6491 58.3679 40.331 58.4993 39.9996 58.4993H20.0004C19.669 58.4993 19.3509 58.3679 19.1165 58.1335C18.8821 57.8987 18.7503 57.5811 18.7503 57.2496V54.7493C18.7503 53.7549 19.1454 52.8011 19.8485 52.098C20.552 51.3944 21.5059 50.9994 22.5003 50.9994H23.9752L24.7252 47.2494H3.74997C2.75559 47.2494 1.80174 46.8543 1.09821 46.1512C0.395086 45.4481 0 44.4942 0 43.4994V9.74965C0 8.75527 0.395086 7.80143 1.09821 7.09831C1.8017 6.39477 2.75557 5.99968 3.74997 5.99968H7.49995V2.24971C7.49995 1.55957 8.05952 1 8.75008 1H51.2491C51.5805 1 51.8986 1.13142 52.133 1.36579C52.3674 1.60058 52.4992 1.91824 52.4992 2.24972V5.99969ZM49.9996 10.9998H9.99914V31H49.9996V10.9998ZM49.9996 3.49985H9.99914V8.49996H49.9996V3.49985ZM3.74933 8.49996C3.05919 8.49996 2.4992 9.05952 2.4992 9.74966L2.49834 38.5002H57.4987V9.74967C57.4987 9.4182 57.3668 9.10054 57.1324 8.86575C56.8981 8.63138 56.58 8.49996 56.2485 8.49996H52.4986V32.2491C52.4986 32.5806 52.3667 32.8986 52.1323 33.133C51.898 33.3674 51.5799 33.4992 51.2484 33.4992H8.74944C8.41796 33.4992 8.09989 33.3674 7.86551 33.133C7.63114 32.8986 7.4993 32.5806 7.4993 32.2491V8.49996H3.74933ZM38.7496 55.9995V54.7493L38.7492 54.7494C38.7492 54.4179 38.6174 54.1002 38.383 53.8654C38.1486 53.6311 37.8306 53.4996 37.4991 53.4996H22.4992C21.809 53.4996 21.2491 54.0592 21.2491 54.7493V55.9995H38.7496ZM26.5246 50.9994H33.4746L32.7246 47.2494H27.2746L26.5246 50.9994ZM57.1329 44.3833C57.3672 44.149 57.4991 43.8309 57.4991 43.4994L57.4995 40.9996H2.4992V43.4994C2.4992 44.19 3.05919 44.7496 3.74933 44.7496H56.249C56.5804 44.7496 56.8985 44.6177 57.1329 44.3833ZM14.3887 4.95959C14.8838 5.29023 15.0764 5.92476 14.8495 6.47512L14.8495 6.47509C14.0995 8.27518 11.4243 6.65005 12.8117 5.11277C13.2341 4.69257 13.8936 4.62855 14.3887 4.95959ZM16.5135 6.88718C16.7775 7.15253 17.1471 7.28562 17.52 7.24921C17.8929 7.21321 18.2298 7.01148 18.4382 6.7001C18.6467 6.38873 18.704 6.00034 18.5952 5.64166C18.4864 5.2834 18.2223 4.99253 17.8757 4.84981C17.3254 4.62255 16.6913 4.81549 16.3602 5.31019C16.0292 5.80531 16.0932 6.46529 16.5134 6.88722L16.5135 6.88718ZM21.2594 7.19981C20.8765 7.26594 20.4852 7.15 20.1997 6.88676L20.1998 6.88683C19.7833 6.50262 19.6774 5.88696 19.9411 5.38598C20.2048 4.88501 20.7723 4.62385 21.3247 4.74941C21.7031 4.83563 22.0203 5.0926 22.1827 5.44542C22.3451 5.79818 22.3342 6.20666 22.1534 6.55027C21.9726 6.89387 21.642 7.13411 21.2594 7.19981ZM39.9987 13.4984C38.0099 13.4984 36.1022 14.2886 34.6956 15.6953C33.2889 17.1019 32.4987 19.0096 32.4987 20.9984C32.4987 22.9876 33.2889 24.8952 34.6956 26.3019C36.1022 27.7081 38.0099 28.4983 39.9987 28.4983C41.9879 28.4983 43.8955 27.7081 45.3022 26.3019C46.7084 24.8952 47.4986 22.9876 47.4986 20.9984C47.4986 19.0096 46.7084 17.1019 45.3022 15.6953C43.8955 14.2886 41.9879 13.4984 39.9987 13.4984ZM39.9987 25.9987C38.6728 25.9987 37.4009 25.4718 36.4634 24.5343C35.5255 23.5964 34.999 22.3249 34.999 20.9986C34.999 19.6727 35.5255 18.4008 36.4634 17.4633C37.4009 16.5254 38.6728 15.9989 39.9987 15.9989C41.325 15.9989 42.5964 16.5254 43.5344 17.4633C44.4718 18.4008 44.9988 19.6727 44.9988 20.9986C44.9988 22.3249 44.4718 23.5964 43.5344 24.5343C42.5964 25.4718 41.325 25.9987 39.9987 25.9987ZM39.9993 19.2379L40.887 18.3502C41.3829 17.9254 42.122 17.9539 42.5837 18.4155C43.0457 18.8772 43.0742 19.6167 42.6494 20.1126L41.7621 20.9999L42.6494 21.8876C43.0742 22.3836 43.0457 23.1227 42.5837 23.5843C42.122 24.0464 41.3829 24.0748 40.887 23.65H40.8874L39.9997 22.7623L39.112 23.65C38.616 24.0748 37.8765 24.0464 37.4149 23.5843C36.9532 23.1226 36.9248 22.3836 37.3496 21.8876V21.888L38.2373 21.0003L37.3496 20.1126C36.9248 19.6167 36.9532 18.8771 37.4149 18.4155C37.8765 17.9539 38.616 17.9254 39.112 18.3502H39.1116L39.9993 19.2379ZM22.4999 15C20.5107 15 18.6031 15.7902 17.1964 17.1968C15.7902 18.6035 15 20.5112 15 22.4999C15 24.4891 15.7902 26.3968 17.1964 27.8035C18.6031 29.2097 20.5107 29.9999 22.4999 29.9999C24.4887 29.9999 26.3964 29.2097 27.803 27.8035C29.2097 26.3968 29.9999 24.4891 29.9999 22.4999C29.9999 20.5112 29.2097 18.6035 27.803 17.1968C26.3964 15.7902 24.4887 15 22.4999 15ZM22.4999 27.5003C21.1736 27.5003 19.9022 26.9733 18.9643 26.0359C18.1369 25.2081 17.6293 24.1206 17.5215 22.9648C18.1902 23.646 18.6047 24.0228 19.0389 24.0472C19.8371 24.092 20.7022 22.9461 23.3367 20.3117C23.8373 19.8354 23.857 19.0432 23.3807 18.543C22.904 18.0425 22.1121 18.0228 21.6115 18.4991L21.6116 18.4992L19.1117 20.999L18.3366 20.2113V20.2118C18.2756 20.1507 18.2099 20.0973 18.1406 20.0515C18.3623 19.6568 18.6385 19.2906 18.9643 18.9649C19.9022 18.027 21.1736 17.5005 22.4999 17.5005C23.8258 17.5005 25.0977 18.027 26.0352 18.9649C26.9731 19.9024 27.4996 21.1743 27.4996 22.5002C27.4996 23.8265 26.9731 25.0979 26.0352 26.0359C25.0977 26.9733 23.8258 27.5003 22.4999 27.5003Z" fill="currentColor"/>
                  </svg>
                ),
                description: 'Thorough testing services to ensure your applications are bug-free and perform optimally.'
              }
            ].map((service) => (
              <div key={service.title} className="flip-card">
                <div className="flip-card-inner">
                  <div className="flip-card-front">
                    <span className="text-cyan-200 text-4xl">{service.icon}</span>
                    <p className="text-white text-sm font-medium mt-4">{service.title}</p>
                  </div>
                  <div className="flip-card-back">
                    <h4>{service.title}</h4>
                    <p>{service.description}</p>
                    <button className="view-button">
                      View Details
                      <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6th Section: Companies & Partners */}
      <section className="py-16 bg-[#121e2b]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold text-white">
              We are trusted by
            </h2>
            <p className="mt-3 max-w-2xl mx-auto text-lg text-gray-400 sm:mt-4">
              Hundreds of companies and partners working with Funngro to find smart talent
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* First Companies Card */}
            <div className="relative overflow-hidden rounded-2xl group h-[38rem]">
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute inset-0 bg-[#0d151f]" style={{
                  clipPath: 'polygon(0 0, 100% 0, 100% 60%, 0 40%)'
                }}></div>
                <div className="absolute inset-0 bg-[#2e2e36]" style={{
                  clipPath: 'polygon(0 40%, 100% 60%, 100% 100%, 0 100%)'
                }}></div>
              </div>
              <div className="relative h-full flex flex-col">
                <div className="w-full py-5 px-6" style={{ backgroundColor: '#24323b' }}>
                  <h3 className="text-2xl font-bold text-center text-white">Companies</h3>
                </div>
                <div className="p-6 flex-1 flex flex-col items-center justify-around">
                  <div className="w-full flex items-center justify-center py-2">
                    <img 
                      src="https://cdn.prod.website-files.com/638b48215fd2fd34538fa6bc/6399909e0e2e5824e05e043b_CarDekho%20logo.png" 
                      alt="CarDekho" 
                      className="h-10 object-contain filter brightness-0 invert"
                      loading="lazy"
                    />
                  </div>
                  <div className="w-full flex items-center justify-center py-2">
                    <img 
                      src="https://cdn.prod.website-files.com/638b48215fd2fd34538fa6bc/6399909fc56174a8505b2556_Enerzy%20Solar%20logo.png" 
                      alt="Enerzy Solar" 
                      className="h-10 object-contain filter brightness-0 invert"
                      loading="lazy"
                    />
                  </div>
                  <div className="w-full flex items-center justify-center py-2">
                    <img 
                      src="https://cdn.prod.website-files.com/638b48215fd2fd34538fa6bc/6399c231131a1e105d55f450_Mobigic%20logo.png" 
                      alt="Mobigic" 
                      className="h-10 object-contain filter brightness-0 invert"
                      loading="lazy"
                    />
                  </div>
                  <div className="w-full flex items-center justify-center py-2">
                    <img 
                      src="https://cdn.prod.website-files.com/638b48215fd2fd34538fa6bc/6399909f302d2432498d0a93_Tarakki%20logo.png" 
                      alt="Tarakki" 
                      className="h-10 object-contain filter brightness-0 invert"
                      loading="lazy"
                    />
                  </div>
                  <div className="w-full flex items-center justify-center py-2">
                    <img 
                      src="https://cdn.prod.website-files.com/638b48215fd2fd34538fa6bc/6399909e236fced422c7e558_StockPe%20Logo.png" 
                      alt="StockPe" 
                      className="h-10 object-contain filter brightness-0 invert"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Partners Card */}
            <div className="relative overflow-hidden rounded-2xl group h-[38rem]">
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute inset-0 bg-[#0d151f]" style={{
                  clipPath: 'polygon(0 0, 100% 0, 100% 60%, 0 40%)'
                }}></div>
                <div className="absolute inset-0 bg-[#2e2e36]" style={{
                  clipPath: 'polygon(0 40%, 100% 60%, 100% 100%, 0 100%)'
                }}></div>
              </div>
              <div className="relative h-full flex flex-col">
                <div className="w-full py-4 px-6" style={{ backgroundColor: '#24323b' }}>
                  <h3 className="text-2xl font-bold text-center text-white">Partners</h3>
                </div>
                <div className="p-6 flex-1 flex flex-col items-center justify-around">
                  <div className="w-full flex items-center justify-center py-2">
                    <img 
                      src="https://cdn.prod.website-files.com/638b48215fd2fd34538fa6bc/64ae396c0046a0f0dbbc6f08_Mask%20group.png" 
                      alt="" 
                      className="h-10 object-contain filter brightness-0 invert"
                      loading="lazy"
                    />
                  </div>
                  <div className="w-full flex items-center justify-center py-2">
                    <img 
                      src="https://cdn.prod.website-files.com/638b48215fd2fd34538fa6bc/6399c1974420c03b964d4513_AIC%20Pinnacle%20logo.png" 
                      alt="AIC Pinnacle" 
                      className="h-10 object-contain filter brightness-0 invert"
                      loading="lazy"
                    />
                  </div>
                  <div className="w-full flex items-center justify-center py-2">
                    <img 
                      src="https://cdn.prod.website-files.com/638b48215fd2fd34538fa6bc/6399c1985da398a524766945_Qapita%20logo.png" 
                      alt="Qapita" 
                      className="h-10 object-contain filter brightness-0 invert"
                      loading="lazy"
                    />
                  </div>
                  <div className="w-full flex items-center justify-center py-2">
                    <img 
                      src="https://cdn.prod.website-files.com/638b48215fd2fd34538fa6bc/6399c197453e183c74317857_Headstart%20logo.png" 
                      alt="Headstart" 
                      className="h-10 object-contain filter brightness-0 invert"
                      loading="lazy"
                    />
                  </div>
                  <div className="w-full flex items-center justify-center py-2">
                    <img 
                      src="https://cdn.prod.website-files.com/638b48215fd2fd34538fa6bc/6399c1984af86db14b5e888c_AIC%20logo.png" 
                      alt="AIC" 
                      className="h-10 object-contain filter brightness-0 invert"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Second Companies Card */}
            <div className="relative overflow-hidden rounded-2xl group h-[38rem]">
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute inset-0 bg-[#0d151f]" style={{
                  clipPath: 'polygon(0 0, 100% 0, 100% 60%, 0 40%)'
                }}></div>
                <div className="absolute inset-0 bg-[#2e2e36]" style={{
                  clipPath: 'polygon(0 40%, 100% 60%, 100% 100%, 0 100%)'
                }}></div>
              </div>
              <div className="relative h-full flex flex-col">
                <div className="w-full py-4 px-6" style={{ backgroundColor: '#24323b' }}>
                  <h3 className="text-2xl font-bold text-center text-white">Companies</h3>
                </div>
                <div className="p-6 flex-1 flex flex-col items-center justify-around">
                  <div className="w-full flex items-center justify-center py-2">
                    <img 
                      src="https://cdn.prod.website-files.com/638b48215fd2fd34538fa6bc/6399909fd142ea4d0d188166_LegacyNext%20logo.png" 
                      alt="LegacyNext" 
                      className="h-8 object-contain filter brightness-0 invert"
                      loading="lazy"
                    />
                  </div>
                  <div className="w-full flex items-center justify-center py-2">
                    <img 
                      src="https://cdn.prod.website-files.com/638b48215fd2fd34538fa6bc/6399909e4eeebe97628bde62_Two%2099%20Logo.png" 
                      alt="Two 99" 
                      className="h-8 object-contain filter brightness-0 invert"
                      loading="lazy"
                    />
                  </div>
                  <div className="w-full flex items-center justify-center py-2">
                    <img 
                      src="https://cdn.prod.website-files.com/638b48215fd2fd34538fa6bc/6399909e0ce0a8ef5285a045_MOnech%20logo.png" 
                      alt="MOnech" 
                      className="h-10 object-contain filter brightness-0 invert"
                      loading="lazy"
                    />
                  </div>
                  <div className="w-full flex items-center justify-center py-2">
                    <img 
                      src="https://cdn.prod.website-files.com/638b48215fd2fd34538fa6bc/6399909e0e05723157cb10f6_Eco%20365%20Logo.png" 
                      alt="Eco 365" 
                      className="h-8 object-contain filter brightness-0 invert"
                      loading="lazy"
                    />
                  </div>
                  <div className="w-full flex items-center justify-center py-2">
                    <img 
                      src="https://cdn.prod.website-files.com/638b48215fd2fd34538fa6bc/6399909ee1a3895ee3da471b_Grow%20Partner%20logo.png" 
                      alt="Grow Partner" 
                      className="h-6 object-contain filter brightness-0 invert"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7th Section: Why work with Teens */}
      <section className="px-4 sm:px-6 py-20 bg-[#1f2e40]">
        <div className="max-w-7xl mx-auto">
          {/* Section header */}
          <div className="text-center mx-auto mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold text-white">Why work with Teens</h2>
            <p className="mt-4 text-gray-300 text-base lg:text-lg leading-relaxed">
              Teenagers are the smarter generations, more clued in to your customer mindset, not spoilt by years of
              experience hence being cost effective delivery of high quality of work.
            </p>
          </div>

          <div className="grid gap-12 lg:grid-cols-2 items-center text-white">
            {/* Illustration */}
            <div className="flex justify-center lg:justify-start">
              <img
                src="https://cdn.prod.website-files.com/638b48215fd2fd34538fa6bc/63b47527e1b2e804dea4f3d9_OBJECTS.svg"
                alt="Working with team illustration"
                className="w-full max-w-xl h-auto object-contain"
                loading="lazy"
              />
            </div>

            {/* Content */}
            <div className="space-y-8">
              <div className="space-y-8 text-left">
                <div className="space-y-3">
                  <h3 className="text-2xl font-semibold">Innovation</h3>
                  <p className="text-gray-300 text-base leading-relaxed">
                    No longer worry about using the same old ideas. Get innovative thinking, processes and style of
                    working. Helps companies grow rapidly with timely project delivery.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-2xl font-semibold">Cost effective</h3>
                  <p className="text-gray-300 text-base leading-relaxed">
                    Get your work done significantly lower cost, save as much as 50% on cost.
                  </p>
                </div>
              </div>

              <p className="text-gray-300 text-base">
                * Help the next generation the way someone helped you
              </p>

              <div className="flex flex-wrap gap-4 items-center justify-center lg:justify-start lg:pl-40">
                <button className="px-8 py-3 rounded-full bg-green-500 hover:bg-green-600 text-white font-semibold text-sm lg:text-base transition-colors">
                  Start Now
                </button>
                <button className="px-8 py-3 rounded-full border border-white text-white font-semibold text-sm lg:text-base flex items-center gap-2 hover:bg-white/10 transition-colors">
                  <span>Contact Us</span>
                  <span className="text-lg">→</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8th Section: We are Featured in */}
      <section className="px-4 sm:px-6 py-20 bg-[#041126]">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-white">We are Featured in</h2>
          <p className="mt-4 text-gray-300 text-base lg:text-lg">
            The world is talking about Funngro, check out what everyone is saying
          </p>

          <div className="mt-12 hidden md:grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-6 lg:gap-8">
            {visibleLogos.map((logo) => (
              <div key={logo.name} className="flex items-center justify-center">
                <div className="w-28 h-28 rounded-full bg-white flex items-center justify-center shadow-lg">
                  <img
                    src={logo.url}
                    alt={logo.name}
                    loading="lazy"
                    className="w-20 h-20 object-contain"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 md:hidden flex flex-col items-center gap-6">
            {currentLogo && (
              <div className="flex items-center justify-center">
                <div className="w-40 h-40 rounded-full bg-white flex items-center justify-center shadow-lg">
                  <img
                    src={currentLogo.url}
                    alt={currentLogo.name}
                    loading="lazy"
                    className="w-28 h-28 object-contain"
                  />
                </div>
              </div>
            )}

            <div className="flex justify-center items-end space-x-8">
              <button className="hover:opacity-70 transition-opacity" onClick={() => handleLogoNav(-1)}>
                <img
                  src="https://cdn.prod.website-files.com/638b48215fd2fd34538fa6bc/6390183d71afe76c7e7bc767_Vector%2058.svg"
                  loading="lazy"
                  alt="Arrow Left"
                  className="w-12 h-12 custom-arrow-icon"
                />
              </button>
              <button className="hover:opacity-70 transition-opacity transform translate-y-1" onClick={() => handleLogoNav(1)}>
                <img
                  src="https://cdn.prod.website-files.com/638b48215fd2fd34538fa6bc/6390183d1279b312ac061558_Vector%2057.svg"
                  loading="lazy"
                  alt="Arrow Right"
                  className="w-12 h-12 custom-arrow-icon"
                />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 9th Section: Working with Teenagers */}
      <section className="px-6 py-20 bg-[#041126]">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-white">Working with Teenagers</h2>
          <p className="mt-4 text-gray-300 text-base lg:text-lg">
            Simple steps to start working with Talented Teenagers
          </p>

          <div className="mt-12 w-full flex flex-col items-center gap-10">
            {/* Mobile timeline */}
            <div className="w-full space-y-8 md:hidden">
              {workingSteps.map((step, index) => (
                <div key={`mobile-step-${step.title}`} className="flex items-start gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full border-2 border-dashed border-green-400 flex items-center justify-center bg-[#02131f] shadow-[0_0_15px_rgba(16,185,129,0.45)]">
                      <div className="w-12 h-12 rounded-full bg-[#13ce59] flex items-center justify-center text-white font-semibold text-lg shadow-[0_0_20px_rgba(0,0,0,0.45)]">
                        {index + 1}
                      </div>
                    </div>
                    {index < workingSteps.length - 1 && (
                      <div className="flex flex-col items-center mt-2">
                        <span className="w-0.5 h-10 bg-gradient-to-b from-green-400/70 to-green-400/10"></span>
                        <span className="text-green-400 text-lg leading-none">▼</span>
                        <span className="w-0.5 h-10 bg-gradient-to-b from-green-400/10 to-transparent"></span>
                      </div>
                    )}
                  </div>
                  <div className="flex-1 text-left space-y-1">
                    <h3 className="text-xl font-semibold text-white">{step.title}</h3>
                    <p className="text-base text-gray-300 leading-relaxed">{step.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop / Tablet layout */}
            <div className="hidden w-full flex-col items-center gap-6 md:flex">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 whitespace-nowrap overflow-x-auto py-4">
                {workingSteps.map((step, index) => (
                  <div key={`circle-${step.title}`} className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-dashed border-green-400 flex items-center justify-center bg-[#02131f] shadow-[0_0_15px_rgba(16,185,129,0.45)]">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#13ce59] flex items-center justify-center text-white font-semibold text-xl sm:text-2xl shadow-[0_0_20px_rgba(0,0,0,0.45)]">
                        {index + 1}
                      </div>
                    </div>
                    {index < workingSteps.length - 1 && (
                      <div className="hidden sm:flex items-center gap-2">
                        <span className="h-0.5 w-9 border-t border-dashed border-green-400"></span>
                        <span className="text-2xl text-green-400 leading-none pb-2">→</span>
                        <span className="h-0.5 w-9 border-t border-dashed border-green-400"></span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div className="grid w-full grid-cols-1 gap-6 text-center sm:grid-cols-2 lg:grid-cols-5">
                {workingSteps.map((step) => (
                  <div key={`text-${step.title}`}>
                    <h3 className="text-xl font-semibold text-white">{step.title}</h3>
                    <p className="text-base text-gray-200 leading-relaxed">{step.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10th Section: FAQ */}
      <section className="px-4 sm:px-6 py-20 bg-[#041126]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center">
            <h2 className="text-4xl lg:text-5xl font-bold text-white">Frequently Asked Questions</h2>
            <p className="mt-3 text-gray-300 text-base lg:text-lg">
              Part of being successful is asking the right questions and listening to the answers
            </p>
          </div>
          <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] items-start">
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={faq.question} className="rounded-lg border border-[#7f8bba] bg-[#5f6486] shadow-[0_10px_25px_rgba(0,0,0,0.45)]">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between rounded-[10px] border border-[#7f8bba] bg-gradient-to-b from-[#5f6486] to-[#585d81] px-6 py-5 text-left text-lg font-semibold text-white"
                    onClick={() =>
                      setOpenFaq((prev) =>
                        prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
                      )
                    }
                  >
                    <span>{faq.question}</span>
                    <span className="text-3xl text-white/60 leading-none">{openFaq.includes(index) ? '×' : '+'}</span>
                  </button>
                  {openFaq.includes(index) && (
                    <div className="bg-[#374454] px-6 py-5 text-sm lg:text-base text-gray-100 leading-relaxed border-t border-white/10">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="rounded-lg border border-white/15 bg-[#3b435f] px-6 sm:px-8 py-10 shadow-[0_20px_45px_rgba(0,0,0,0.45)] min-h-[260px] text-center lg:text-left">
              <p className="text-sm uppercase tracking-[0.3em] text-green-300">Have a Question?</p>
              <h3 className="mt-4 text-3xl font-semibold text-white">
                Check out our answers to frequently asked questions
              </h3>
              <button className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-green-500 px-6 py-3 text-base font-semibold text-white hover:bg-green-600 transition-colors">
                View More FAQs
                <span>→</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 11th Section: About Funngro */}
      <section className="px-4 sm:px-6 py-20 bg-gradient-to-b from-[#101b29] via-[#101b29] to-[#121c2b]">
        <div className="max-w-7xl mx-auto">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div className="flex justify-center lg:justify-start order-1 lg:order-1">
              <div className="relative w-full max-w-lg sm:max-w-xl lg:max-w-2xl rounded-[36px] bg-gradient from-[#101b29] via-[#101b29] to-[#101b29] p-5 sm:p-6">
                <img
                  src="https://cdn.prod.website-files.com/638b48215fd2fd34538fa6bc/638de81514dc6e31e2578d60_about-funngro.png"
                  alt="Funngro About Illustration"
                  loading="lazy"
                  className="w-full h-[320px] sm:h-[420px] lg:h-[720px] object-contain"
                />
                <div className="pointer-events-none absolute inset-0 rounded-[36px]"></div>
              </div>
            </div>
            <div className="space-y-6 text-white text-center lg:text-left order-2 lg:order-2">
              {/* <p className="text-base uppercase tracking-[0.3em] text-white/60">About Funngro</p> */}
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                The name says it all.<br className="hidden sm:block"/> <span className="text-green-400">&quot;Its Fun to Grow&quot;</span>
              </h2>
              <p className="text-base sm:text-lg text-gray-200 leading-relaxed">
                Funngro is built by educators, Tech enthusiasts, IIM alumni, Finance experts but most importantly
                by loving parents. We are thankful to those mentors who helped us in early stages of our lives, and
                Funngro is our effort to give back to the society. Funngro is a mission to enable Teenagers to become
                financially empowered and grow up to be responsible citizens.
              </p>
              <p className="text-base sm:text-lg lg:text-xl text-green-300 font-semibold">
                Enable Smart Teenagers and Smart Companies to realize their full potentials
              </p>
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 text-white text-base sm:text-lg">
                  <span>Payal Jain, CEO</span>
                  <a
                    href="https://www.linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white"
                    aria-label="Payal Jain LinkedIn"
                  >
                    <svg width="24" height="24" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <g clipPath="url(#clip0_5702_4912)">
                        <path d="M9 18C13.9706 18 18 13.9706 18 9C18 4.02944 13.9706 0 9 0C4.02944 0 0 4.02944 0 9C0 13.9706 4.02944 18 9 18Z" fill="#007AB9"></path>
                        <path d="M14.3776 9.72431V13.4348H12.2263V9.97298C12.2263 9.10375 11.9157 8.51015 11.1368 8.51015C10.5424 8.51015 10.1893 8.90979 10.0334 9.29675C9.97672 9.43505 9.96212 9.62709 9.96212 9.82105V13.4347H7.8107C7.8107 13.4347 7.83958 7.57145 7.8107 6.96453H9.96228V7.88141C9.95795 7.88863 9.95185 7.89569 9.948 7.90259H9.96228V7.88141C10.2482 7.4415 10.758 6.8126 11.9011 6.8126C13.3165 6.8126 14.3776 7.73734 14.3776 9.72431ZM5.56014 3.8457C4.82423 3.8457 4.34277 4.32877 4.34277 4.96344C4.34277 5.58464 4.81028 6.08167 5.53191 6.08167H5.54586C6.29621 6.08167 6.76275 5.58464 6.76275 4.96344C6.74847 4.32877 6.29621 3.8457 5.56014 3.8457ZM4.47064 13.4348H6.62125V6.96453H4.47064V13.4348Z" fill="#F1F2F2"></path>
                      </g>
                      <defs>
                        <clipPath id="clip0_5702_4912">
                          <rect width="18" height="18" fill="white"></rect>
                        </clipPath>
                      </defs>
                    </svg>
                  </a>
                </div>
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 text-white text-base sm:text-lg">
                  <span>Anik Jain, CGO</span>
                  <a
                    href="https://www.linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white"
                    aria-label="Anik Jain LinkedIn"
                  >
                    <svg width="24" height="24" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <g clipPath="url(#clip0_5702_4912)">
                        <path d="M9 18C13.9706 18 18 13.9706 18 9C18 4.02944 13.9706 0 9 0C4.02944 0 0 4.02944 0 9C0 13.9706 4.02944 18 9 18Z" fill="#007AB9"></path>
                        <path d="M14.3776 9.72431V13.4348H12.2263V9.97298C12.2263 9.10375 11.9157 8.51015 11.1368 8.51015C10.5424 8.51015 10.1893 8.90979 10.0334 9.29675C9.97672 9.43505 9.96212 9.62709 9.96212 9.82105V13.4347H7.8107C7.8107 13.4347 7.83958 7.57145 7.8107 6.96453H9.96228V7.88141C9.95795 7.88863 9.95185 7.89569 9.948 7.90259H9.96228V7.88141C10.2482 7.4415 10.758 6.8126 11.9011 6.8126C13.3165 6.8126 14.3776 7.73734 14.3776 9.72431ZM5.56014 3.8457C4.82423 3.8457 4.34277 4.32877 4.34277 4.96344C4.34277 5.58464 4.81028 6.08167 5.53191 6.08167H5.54586C6.29621 6.08167 6.76275 5.58464 6.76275 4.96344C6.74847 4.32877 6.29621 3.8457 5.56014 3.8457ZM4.47064 13.4348H6.62125V6.96453H4.47064V13.4348Z" fill="#F1F2F2"></path>
                      </g>
                      <defs>
                        <clipPath id="clip0_5702_4912">
                          <rect width="18" height="18" fill="white"></rect>
                        </clipPath>
                      </defs>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12th Section: Fun Blogs */}
      <section className="px-4 sm:px-6 py-20 bg-[#121e2b]">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-white">Fun blogs</h2>
          <p className="mt-3 text-gray-300 text-base lg:text-lg">
            An investment in knowledge pays the best interest, read on.
          </p>

          <div className="mt-12 space-y-8">
            {currentBlog && (
              <article className="md:hidden relative pb-10">
                <div className="rounded-[26px] overflow-hidden shadow-[0_25px_50px_rgba(0,0,0,0.45)]">
                  <img
                    src={currentBlog.image}
                    alt={currentBlog.title}
                    loading="lazy"
                    className="h-64 w-full object-cover filter grayscale"
                  />
                </div>
                <div className="absolute left-1/2 top-[72%] sm:top-[70%] w-[90%] sm:w-[88%] -translate-x-1/2 rounded-[22px] bg-[#1f2e40] border border-white/10 p-5 text-left shadow-[0_20px_35px_rgba(0,0,0,0.45)]">
                  <h3 className="text-lg font-semibold text-white">{currentBlog.title}</h3>
                  <button className="mt-3 flex items-center gap-2 text-sm font-semibold text-green-400">
                    Read More
                    <span>→</span>
                  </button>
                </div>
              </article>
            )}

            <div className="hidden md:grid gap-10 lg:grid-cols-3">
              {visibleBlogs.map((blog) => (
                <article key={blog.title} className="relative pb-10">
                  <div className="rounded-[26px] overflow-hidden shadow-[0_25px_50px_rgba(0,0,0,0.45)]">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      loading="lazy"
                      className="h-64 w-full object-cover filter grayscale"
                    />
                  </div>
                  <div className="absolute left-1/2 top-[72%] sm:top-[70%] w-[90%] sm:w-[88%] -translate-x-1/2 rounded-[22px] bg-[#1f2e40] border border-white/10 p-5 text-left shadow-[0_20px_35px_rgba(0,0,0,0.45)]">
                    <h3 className="text-lg font-semibold text-white">{blog.title}</h3>
                    <button className="mt-3 flex items-center gap-2 text-sm font-semibold text-green-400">
                      Read More
                      <span>→</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-22 flex items-center justify-center gap-4">
            <button
              className="h-14 w-14 rounded-full bg-[#152132] text-white/80 hover:bg-[#1f2f45] transition flex items-center justify-center shadow-[0_15px_30px_rgba(0,0,0,0.45)]"
              onClick={() => handleBlogNav(-1)}
              aria-label="Previous blogs"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 3L5 8L10 13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              className="h-14 w-14 rounded-full bg-[#152132] text-white/80 hover:bg-[#1f2f45] transition flex items-center justify-center shadow-[0_15px_30px_rgba(0,0,0,0.45)]"
              onClick={() => handleBlogNav(1)}
              aria-label="Next blogs"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6 3L11 8L6 13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          <button className="mt-10 inline-flex items-center justify-center gap-2 rounded-full bg-green-500 px-8 py-4 text-base font-semibold text-white hover:bg-green-600 transition">
            Read More
            <span>→</span>
          </button>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Company;
