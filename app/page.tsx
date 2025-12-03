'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-sm border-b border-gray-100">
        <div className="container-max section-padding py-6">
          <div className="flex justify-between items-center">
            <div className="text-lg font-medium text-gray-900">
              Charles Thiongo
            </div>
            <div className="hidden md:flex space-x-8">
              {['About', 'Leadership', 'Work', 'Vision', 'Contact'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="text-gray-600 hover:text-gray-900 transition-colors">
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20">
        <div className="container-max section-padding">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-medium text-gray-900 mb-6 leading-tight">
                Charles Thiongo
              </h1>
              <p className="text-xl text-gray-600 mb-4">
                Speaker, Kiambu County Assembly
              </p>
              <p className="text-gray-500 mb-8 leading-relaxed">
                Lawyer and legislative leader championing inclusive governance, 
                public participation, and transformative policy in Kiambu County.
              </p>
              <div className="flex gap-4">
                <a href="#work" className="px-6 py-3 bg-gray-900 text-white hover:bg-gray-800 transition-colors">
                  View Work
                </a>
                <a href="#contact" className="px-6 py-3 border border-gray-300 text-gray-700 hover:border-gray-400 transition-colors">
                  Contact
                </a>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-[4/5] relative overflow-hidden bg-gray-100 shadow-lg" style={{clipPath: 'polygon(0 0, 85% 0, 100% 15%, 100% 100%, 15% 100%, 0 85%)'}}>
                <Image
                  src="/assets/charles_3_solo_photo.jpg"
                  alt="Charles Thiongo"
                  fill
                  className="object-cover"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="container-max section-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="relative md:order-1">
                <div className="aspect-[4/5] relative overflow-hidden bg-gray-100 shadow-xl" style={{clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)'}}>
                  <Image
                    src="/assets/charles_thiongo.jpg"
                    alt="Charles Thiongo - Official Portrait"
                    fill
                    className="object-cover"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white rounded-full shadow-lg flex items-center justify-center">
                  <div className="w-16 h-16 bg-gray-900 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-medium">Speaker</span>
                  </div>
                </div>
              </div>
              <div className="md:order-2">
                <h2 className="text-3xl font-medium text-gray-900 mb-8">About</h2>
                <div className="space-y-6 text-gray-600 leading-relaxed">
                  <p>
                    Charles Thiongo serves as the Speaker of the Kiambu County Assembly, 
                    elected on September 21, 2022. A qualified lawyer by training, he brings 
                    strong legal expertise to legislative processes and county governance.
                  </p>
                  <p>
                    Under his leadership, the Assembly has passed significant legislation 
                    including the Kiambu Ward Fund Bill 2023, Revenue Authority Bill 2023, 
                    and groundbreaking bills supporting persons with disabilities and 
                    community health promoters.
                  </p>
                  <p>
                    His leadership philosophy centers on public participation, collaborative 
                    governance, and performance excellence, earning recognition from peers 
                    and stakeholders for the Assembly's outstanding performance.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Leadership Section */}
      <section id="leadership" className="py-20">
        <div className="container-max section-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div>
                <h2 className="text-3xl font-medium text-gray-900 mb-8">Leadership Philosophy</h2>
                <div className="space-y-8">
                  {[
                    {
                      title: "Public Participation",
                      description: "Strong stakeholder engagement in legislative processes, ensuring electorate involvement in shaping county laws."
                    },
                    {
                      title: "Collaborative Governance",
                      description: "Harmony between Assembly and County Executive, balancing oversight with cooperation for effective governance."
                    },
                    {
                      title: "Performance Excellence",
                      description: "Commitment to outstanding assembly performance, earning recognition from peers and stakeholders."
                    }
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="border-l-4 border-gray-900 pl-6"
                    >
                      <h3 className="text-lg font-medium text-gray-900 mb-2">{item.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{item.description}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="aspect-[3/4] relative overflow-hidden bg-gray-100 shadow-2xl" style={{clipPath: 'polygon(20% 0%, 80% 0%, 100% 20%, 100% 80%, 80% 100%, 20% 100%, 0% 80%, 0% 20%)'}}>
                  <Image
                    src="/assets/charles_2.jpg"
                    alt="Charles Thiongo in legislative session"
                    fill
                    className="object-cover"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                </div>
                <div className="absolute -top-6 -left-6 w-32 h-32 bg-white rounded-full shadow-xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">2022</div>
                    <div className="text-xs text-gray-600">Elected Speaker</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Work Section */}
      <section id="work" className="py-20 bg-gray-50">
        <div className="container-max section-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="grid md:grid-cols-2 gap-12 items-start mb-16">
              <div className="relative md:order-1">
                <div className="aspect-[4/3] relative overflow-hidden bg-gray-100 shadow-lg" style={{clipPath: 'polygon(0 0, 80% 0, 100% 50%, 80% 100%, 0 100%)'}}>
                  <Image
                    src="/assets/charles_with_mcas.jpg"
                    alt="Charles Thiongo with Assembly members"
                    fill
                    className="object-cover"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-black/10 to-black/30"></div>
                </div>
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-lg">
                  <p className="text-sm font-medium text-gray-900">Assembly Leadership</p>
                </div>
              </div>
              <div className="md:order-2">
                <h2 className="text-3xl font-medium text-gray-900 mb-6">Key Achievements</h2>
                <p className="text-gray-600 leading-relaxed">
                  Under Charles Thiongo's leadership, the Kiambu County Assembly has passed 
                  transformative legislation that directly impacts the lives of residents 
                  and strengthens county governance structures.
                </p>
              </div>
            </div>
            <div className="space-y-12">
              {[
                {
                  year: "2023",
                  title: "Kiambu Ward Fund Bill",
                  description: "Revenue allocation guaranteeing each of 60 wards minimum development funding, mirroring the national CDF model."
                },
                {
                  year: "2023", 
                  title: "Revenue Authority Bill",
                  description: "Established county-level revenue authority to improve local revenue collection efficiency."
                },
                {
                  year: "2024",
                  title: "Persons with Disability Bill", 
                  description: "Created dedicated department supporting PWDs with access to services and employment opportunities."
                },
                {
                  year: "2024",
                  title: "Community Health Promoters Bill",
                  description: "Safeguarded welfare and institutional support for community health promoters."
                },
                {
                  year: "2024",
                  title: "International Scholarships Program",
                  description: "Led initiative securing Master's degree scholarships for four staff members in Chinese universities."
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="border-l-2 border-gray-200 pl-8 relative"
                >
                  <div className="absolute -left-2 top-0 w-4 h-4 bg-gray-400 rounded-full"></div>
                  <div className="text-sm text-gray-500 mb-2">{item.year}</div>
                  <h3 className="text-xl font-medium text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Vision Section */}
      <section id="vision" className="py-20">
        <div className="container-max section-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-medium text-gray-900 mb-8">Future Vision</h2>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="space-y-6 text-gray-600 leading-relaxed">
                  <p>
                    <span className="font-medium text-gray-900">2027 Parliamentary Ambitions:</span> Publicly expressed intention to run for Githunguri parliamentary seat, bringing county-level experience to national legislature.
                  </p>
                  <p>
                    <span className="font-medium text-gray-900">Service-Oriented Leadership:</span> Views current term as Speaker as opportunity to deliver meaningful service while remaining responsive to constituent needs.
                  </p>
                  <p>
                    <span className="font-medium text-gray-900">Model Assembly Vision:</span> Building Kiambu County Assembly as a model institution with international exposure and institutional excellence.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-[4/3] relative overflow-hidden bg-gray-100 shadow-xl" style={{clipPath: 'polygon(0 0, 90% 0, 100% 25%, 100% 100%, 10% 100%, 0 75%)'}}>
                  <Image
                    src="/assets/charles_giving_speech_4_solo_photo.jpg"
                    alt="Charles Thiongo giving a speech"
                    fill
                    className="object-cover"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                </div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white/95 backdrop-blur-sm p-4 rounded-lg">
                    <p className="text-sm font-medium text-gray-900">Public Speaking</p>
                    <p className="text-xs text-gray-600 mt-1">Engaging with constituents and stakeholders</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="container-max section-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <h2 className="text-3xl font-medium text-gray-900 mb-8">Contact</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                <span className="font-medium text-gray-900">Position:</span> Speaker, Kiambu County Assembly
              </p>
              <p>
                <span className="font-medium text-gray-900">Term:</span> September 2022 - Present
              </p>
              <p>
                <span className="font-medium text-gray-900">Location:</span> Kiambu County, Kenya
              </p>
            </div>
            <div className="mt-8 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-500">
                For official inquiries, please contact the Kiambu County Assembly offices.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-gray-900">
        <div className="container-max section-padding">
          <div className="flex justify-center">
            <div className="flex items-center gap-2">
              <span className="text-white/60 text-xs">Developed by</span>
              <a href="https://kibandalabs.com/" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                <svg width="80" height="20" viewBox="0 0 246 41" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M237.255 40.3999C233.693 40.3999 230.475 39.2652 227.603 36.9958L229.93 33.4625C232.4 35.3297 234.885 36.2633 237.384 36.2633C238.504 36.2633 239.366 36.0479 239.969 35.617C240.601 35.1573 240.917 34.5254 240.917 33.721C240.917 33.3189 240.802 32.9742 240.573 32.6869C240.372 32.3709 239.998 32.0836 239.452 31.8251C238.907 31.5666 238.447 31.3799 238.073 31.265C237.7 31.15 237.082 30.9633 236.221 30.7048L235.833 30.5755C235.028 30.3457 234.339 30.1303 233.765 29.9292C233.219 29.6994 232.601 29.3978 231.912 29.0243C231.222 28.6509 230.662 28.2487 230.231 27.8178C229.8 27.3582 229.441 26.7837 229.154 26.0943C228.867 25.4048 228.723 24.6292 228.723 23.7674C228.723 21.6704 229.484 19.99 231.007 18.726C232.558 17.4621 234.497 16.8301 236.824 16.8301C239.783 16.8301 242.569 17.6919 245.183 19.4154L243.115 23.1211C240.759 21.6848 238.619 20.9666 236.695 20.9666C235.689 20.9666 234.899 21.1821 234.325 21.613C233.779 22.0439 233.506 22.6184 233.506 23.3365C233.506 23.8249 233.75 24.2701 234.239 24.6723C234.756 25.0745 235.258 25.3761 235.747 25.5772C236.264 25.7495 237.082 26.0224 238.203 26.3959C238.26 26.4246 238.332 26.4533 238.418 26.4821C238.504 26.5108 238.576 26.5251 238.634 26.5251C239.639 26.8411 240.486 27.1571 241.176 27.4731C241.865 27.7604 242.583 28.1625 243.33 28.6796C244.106 29.1967 244.695 29.843 245.097 30.6186C245.499 31.3655 245.7 32.2416 245.7 33.2471C245.7 35.5451 244.91 37.3118 243.33 38.547C241.75 39.7822 239.725 40.3999 237.255 40.3999Z" fill="white"/>
                  <path d="M214.815 40.4428C211.684 40.4428 209.113 39.107 207.102 36.4355V39.9688H201.888V8.51367H207.102V21.0095C209.113 18.1656 211.684 16.7437 214.815 16.7437C217.688 16.7437 220.172 17.8209 222.269 19.9754C224.366 22.1011 225.415 24.9881 225.415 28.6363C225.415 32.2271 224.366 35.0997 222.269 37.2542C220.172 39.3799 217.688 40.4428 214.815 40.4428ZM213.608 35.9184C215.447 35.9184 216.984 35.2433 218.219 33.8932C219.483 32.5431 220.115 30.7621 220.115 28.5501C220.115 26.3957 219.483 24.6434 218.219 23.2933C216.955 21.9431 215.418 21.2681 213.608 21.2681C211.799 21.2681 210.233 21.9575 208.912 23.3364C207.619 24.7152 206.973 26.4819 206.973 28.6363C206.973 30.7621 207.619 32.5143 208.912 33.8932C210.233 35.2433 211.799 35.9184 213.608 35.9184Z" fill="white"/>
                  <path d="M196.984 39.9688H191.813V37.1681C189.975 39.3512 187.519 40.4428 184.445 40.4428C182.176 40.4428 180.251 39.8252 178.671 38.59C177.12 37.326 176.344 35.5738 176.344 33.3331C176.344 30.8914 177.192 29.0386 178.887 27.7746C180.581 26.5107 182.808 25.8787 185.565 25.8787C187.777 25.8787 189.874 26.1947 191.856 26.8266V26.3958C191.856 24.8158 191.368 23.6093 190.391 22.7763C189.443 21.9432 188.064 21.5267 186.255 21.5267C184.186 21.5267 182.018 22.0007 179.748 22.9486L178.326 18.769C181.142 17.505 184.028 16.873 186.987 16.873C190.291 16.873 192.776 17.7061 194.442 19.3722C196.137 21.0383 196.984 23.4082 196.984 26.4819V39.9688ZM191.943 31.7388V30.4461C190.391 29.8429 188.653 29.5413 186.729 29.5413C185.091 29.5413 183.813 29.8573 182.894 30.4892C181.975 31.1212 181.515 32.0117 181.515 33.1608C181.515 34.1949 181.931 35.0136 182.765 35.6168C183.598 36.2201 184.646 36.5217 185.91 36.5217C187.662 36.5217 189.099 36.0765 190.219 35.1859C191.368 34.2954 191.943 33.1464 191.943 31.7388Z" fill="white"/>
                  <path d="M167.554 39.9688V8.51367H172.767V39.9688H167.554Z" fill="white"/>
                  <path d="M162.742 39.9688H157.571V37.1681C155.733 39.3512 153.276 40.4428 150.203 40.4428C147.933 40.4428 146.009 39.8252 144.429 38.59C142.878 37.326 142.102 35.5738 142.102 33.3331C142.102 30.8914 142.949 29.0386 144.644 27.7746C146.339 26.5107 148.565 25.8787 151.323 25.8787C153.535 25.8787 155.632 26.1947 157.614 26.8266V26.3958C157.614 24.8158 157.126 23.6093 156.149 22.7763C155.201 21.9432 153.822 21.5267 152.013 21.5267C149.944 21.5267 147.775 22.0007 145.506 22.9486L144.084 18.769C146.899 17.505 149.786 16.873 152.745 16.873C156.049 16.873 158.533 17.7061 160.199 19.3722C161.894 21.0383 162.742 23.4082 162.742 26.4819V39.9688ZM157.7 31.7388V30.4461C156.149 29.8429 154.411 29.5413 152.486 29.5413C150.849 29.5413 149.571 29.8573 148.652 30.4892C147.732 31.1212 147.273 32.0117 147.273 33.1608C147.273 34.1949 147.689 35.0136 148.522 35.6168C149.355 36.2201 150.404 36.5217 151.668 36.5217C153.42 36.5217 154.856 36.0765 155.977 35.1859C157.126 34.2954 157.7 33.1464 157.7 31.7388Z" fill="white"/>
                  <path d="M125.86 40.4428C123.016 40.4428 120.546 39.3799 118.449 37.2542C116.352 35.0997 115.303 32.1984 115.303 28.5501C115.303 24.9306 116.337 22.058 118.406 19.9323C120.503 17.8066 122.987 16.7437 125.86 16.7437C128.962 16.7437 131.548 18.0795 133.616 20.751V8.51367H138.83V39.9688H133.616V36.1769C131.605 39.0208 129.02 40.4428 125.86 40.4428ZM122.456 33.8932C123.749 35.2433 125.3 35.9184 127.11 35.9184C128.919 35.9184 130.471 35.229 131.763 33.8501C133.056 32.4713 133.702 30.7046 133.702 28.5501C133.702 26.4244 133.056 24.6865 131.763 23.3364C130.471 21.9575 128.919 21.2681 127.11 21.2681C125.271 21.2681 123.72 21.9431 122.456 23.2933C121.192 24.6147 120.56 26.3957 120.56 28.6363C120.56 30.7908 121.192 32.5431 122.456 33.8932Z" fill="white"/>
                  <path d="M91.4335 39.9692V17.2181H96.6473V20.7514C98.4571 18.0799 100.827 16.7441 103.757 16.7441C106.285 16.7441 108.267 17.5341 109.703 19.114C111.14 20.694 111.858 22.8197 111.858 25.4912V39.9692H106.644V27.0425C106.644 25.2614 106.213 23.8969 105.351 22.949C104.518 21.9723 103.326 21.484 101.775 21.484C100.252 21.484 99.0172 21.9867 98.0693 22.9921C97.1213 23.9975 96.6473 25.3763 96.6473 27.1286V39.9692H91.4335Z" fill="white"/>
                  <path d="M86.9204 39.9688H81.7497V37.1681C79.9112 39.3512 77.4551 40.4428 74.3814 40.4428C72.112 40.4428 70.1874 39.8252 68.6075 38.59C67.0563 37.326 66.2806 35.5738 66.2806 33.3331C66.2806 30.8914 67.1281 29.0386 68.8229 27.7746C70.5177 26.5107 72.744 25.8787 75.5017 25.8787C77.7136 25.8787 79.8106 26.1947 81.7927 26.8266V26.3958C81.7927 24.8158 81.3044 23.6093 80.3277 22.7763C79.3798 21.9432 78.0009 21.5267 76.1912 21.5267C74.1229 21.5267 71.954 22.0007 69.6847 22.9486L68.2627 18.769C71.0779 17.505 73.9649 16.873 76.9237 16.873C80.2272 16.873 82.712 17.7061 84.3781 19.3722C86.0729 21.0383 86.9204 23.4082 86.9204 26.4819V39.9688ZM81.8789 31.7388V30.4461C80.3277 29.8429 78.5898 29.5413 76.6651 29.5413C75.0277 29.5413 73.7494 29.8573 72.8302 30.4892C71.911 31.1212 71.4513 32.0117 71.4513 33.1608C71.4513 34.1949 71.8679 35.0136 72.7009 35.6168C73.534 36.2201 74.5825 36.5217 75.8464 36.5217C77.5987 36.5217 79.035 36.0765 80.1554 35.1859C81.3044 34.2954 81.8789 33.1464 81.8789 31.7388Z" fill="white"/>
                  <path d="M53.5746 40.4428C50.4434 40.4428 47.8724 39.107 45.8616 36.4355V39.9688H40.6478V8.51367H45.8616V21.0095C47.8724 18.1656 50.4434 16.7437 53.5746 16.7437C56.4472 16.7437 58.932 17.8209 61.029 19.9754C63.126 22.1011 64.1745 24.9881 64.1745 28.6363C64.1745 32.2271 63.126 35.0997 61.029 37.2542C58.932 39.3799 56.4472 40.4428 53.5746 40.4428ZM52.3681 35.9184C54.2066 35.9184 55.7434 35.2433 56.9786 33.8932C58.2426 32.5431 58.8745 30.7621 58.8745 28.5501C58.8745 26.3957 58.2426 24.6434 56.9786 23.2933C55.7147 21.9431 54.1778 21.2681 52.3681 21.2681C50.5583 21.2681 48.9928 21.9575 47.6714 23.3364C46.3787 24.7152 45.7323 26.4819 45.7323 28.6363C45.7323 30.7621 46.3787 32.5143 47.6714 33.8932C48.9928 35.2433 50.5583 35.9184 52.3681 35.9184Z" fill="white"/>
                  <path d="M0 39.9688V8.51367H5.21379V27.3006L14.6503 17.2177H20.9844L11.9357 26.4819L21.2861 39.9688H15.2536L8.40239 30.1444L5.21379 33.4623V39.9688H0Z" fill="white"/>
                  <path d="M31.386 0.765517L25.8566 5.41618C25.3118 5.87433 25.0435 6.58207 25.1475 7.28621L28.7799 31.8848C29.1394 34.3193 32.698 34.1736 32.8573 31.7178L34.7543 2.4686C34.8712 0.665414 32.7689 -0.397589 31.386 0.765517Z" fill="#FE6200"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}