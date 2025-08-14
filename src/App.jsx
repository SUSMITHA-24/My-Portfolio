import { useState } from 'react'
import { EnvelopeIcon, PhoneIcon, LinkIcon, CodeBracketIcon, AcademicCapIcon, TrophyIcon, UserGroupIcon, DocumentTextIcon, SparklesIcon } from '@heroicons/react/24/solid'
import image from "./assets/me1.jpg"
export default function App() {
  const [activeTab, setActiveTab] = useState('projects');

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Floating Action Buttons */}
      <div className="fixed right-6 bottom-6 z-50 flex flex-col gap-3">
        <a href="mailto:esusmithagowd@gmail.com" className="bg-indigo-600 text-white p-3 rounded-full shadow-lg hover:bg-indigo-700 transition-all transform hover:scale-110">
          <EnvelopeIcon className="h-6 w-6" />
        </a>
        <a href="tel:+919390608595" className="bg-green-600 text-white p-3 rounded-full shadow-lg hover:bg-green-700 transition-all transform hover:scale-110">
          <PhoneIcon className="h-6 w-6" />
        </a>
      </div>

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1639762681057-408e52192e55?q=80&w=2232&auto=format&fit=crop')] bg-cover bg-center opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-2/5 flex justify-center">
              <div className="relative">
                <div className="w-64 h-64 rounded-2xl overflow-hidden border-4 border-white shadow-2xl">
                  <img
                    // src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=688&q=80"
                    src={image}
                    alt="Ediga Susmitha"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-5 -right-5 bg-indigo-600 text-white px-4 py-2 rounded-lg shadow-lg">
                  <span className="font-bold">Available for Hire</span>
                </div>
              </div>
            </div>
            <div className="md:w-3/5 text-center md:text-left">
              <h1 className="text-5xl font-bold text-gray-900 mb-4">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">EDIGA SUSMITHA</span>
              </h1>
              <p className="text-2xl text-gray-700 mb-6">Full Stack Developer | AI/ML Specialist | Problem Solver</p>

              <div className="flex flex-wrap justify-center md:justify-start gap-3 mb-8">
                <span className="bg-indigo-100 text-indigo-800 px-4 py-2 rounded-full font-medium flex items-center gap-2">
                  <CodeBracketIcon className="h-5 w-5" /> Java Expert
                </span>
                <span className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full font-medium flex items-center gap-2">
                  <AcademicCapIcon className="h-5 w-5" /> 9.18 CGPA
                </span>
                <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full font-medium flex items-center gap-2">
                  <TrophyIcon className="h-5 w-5" /> Top 1% Rank
                </span>
              </div>

              <p className="text-lg text-gray-600 mb-8 max-w-2xl">
                Passionate Computer Science Engineer with expertise in building AI-powered web applications and solving complex problems with elegant code solutions.
              </p>

              <div className="flex flex-wrap justify-center md:justify-start gap-4">
                <a
                  href="#contact"
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-3 rounded-lg font-bold shadow-lg hover:shadow-xl transition-all transform hover:scale-105 flex items-center gap-2"
                >
                  <SparklesIcon className="h-5 w-5" /> Hire Me
                </a>
                <a
                  href="#projects"
                  className="bg-white text-gray-800 px-8 py-3 rounded-lg font-bold border-2 border-gray-200 hover:border-indigo-300 shadow-md hover:shadow-lg transition-all transform hover:scale-105"
                >
                  View Projects
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="bg-white shadow-lg py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="p-4">
              <div className="text-3xl font-bold text-indigo-600">9.18</div>
              <div className="text-gray-600">Engineering CGPA</div>
            </div>
            <div className="p-4">
              <div className="text-3xl font-bold text-purple-600">95.7%</div>
              <div className="text-gray-600">Intermediate Score</div>
            </div>
            <div className="p-4">
              <div className="text-3xl font-bold text-green-600">9.8</div>
              <div className="text-gray-600">10th CGPA</div>
            </div>
            <div className="p-4">
              <div className="text-3xl font-bold text-blue-600">4+</div>
              <div className="text-gray-600">Certifications</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        {/* Navigation Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex rounded-lg bg-gray-100 p-1">
            <button
              onClick={() => setActiveTab('projects')}
              className={`px-6 py-3 rounded-md cursor-pointer font-medium ${activeTab === 'projects' ? 'bg-white shadow text-indigo-600' : 'text-gray-600 hover:text-gray-800'}`}
            >
              Projects
            </button>
            <button
              onClick={() => setActiveTab('skills')}
              className={`px-6 py-3 rounded-md cursor-pointer font-medium ${activeTab === 'skills' ? 'bg-white shadow text-indigo-600' : 'text-gray-600 hover:text-gray-800'}`}
            >
              Skills
            </button>
            <button
              onClick={() => setActiveTab('education')}
              className={`px-6 py-3 rounded-md cursor-pointer font-medium ${activeTab === 'education' ? 'bg-white shadow text-indigo-600' : 'text-gray-600 hover:text-gray-800'}`}
            >
              Education
            </button>
            <button
              onClick={() => setActiveTab('achievements')}
              className={`px-6 py-3 rounded-md cursor-pointer font-medium ${activeTab === 'achievements' ? 'bg-white shadow text-indigo-600' : 'text-gray-600 hover:text-gray-800'}`}
            >
              Achievements
            </button>
          </div>
        </div>

        {/* Projects Tab */}
        {activeTab === 'projects' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl shadow-xl overflow-hidden transition-all hover:shadow-2xl hover:-translate-y-1">
              <div className="h-48 bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center">
                <CodeBracketIcon className="h-20 w-20 text-white opacity-30" />
              </div>
              <div className="p-6">
                <div className="flex items-center mb-3">
                  <div className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-xs font-bold mr-3">AI/ML</div>
                  <div className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-xs font-bold">Deep Learning</div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Brain Tumor Segmentation</h3>
                <p className="text-gray-600 mb-4">
                  Advanced deep learning model to segment brain tumors from MRI scans with 98% accuracy and generate personalized radiation therapy plans.
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-indigo-500 mr-2">•</span>
                    <span>Classified tumors into 4 types: Meningioma, Glioma, Pituitary, No Tumor</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-indigo-500 mr-2">•</span>
                    <span>Implemented RT-AttUnet architecture for precise segmentation</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-indigo-500 mr-2">•</span>
                    <span>Personalized therapy plans based on tumor size and patient age</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-xl overflow-hidden transition-all hover:shadow-2xl hover:-translate-y-1">
              <div className="h-48 bg-gradient-to-r from-green-500 to-teal-600 flex items-center justify-center">
                <DocumentTextIcon className="h-20 w-20 text-white opacity-30" />
              </div>
              <div className="p-6">
                <div className="flex items-center mb-3">
                  <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-bold mr-3">Web Dev</div>
                  <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-bold">Full Stack</div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Mom's Flavour Recipes</h3>
                <p className="text-gray-600 mb-4">
                  Fully responsive food recipe website with seasonal recipes categorized by preparation method and ingredients.
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-indigo-500 mr-2">•</span>
                    <span>Implemented secure user authentication system</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-indigo-500 mr-2">•</span>
                    <span>Interactive recipe cards with filtering capabilities</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-indigo-500 mr-2">•</span>
                    <span>Built with Bootstrap for responsive design</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Skills Tab */}
        {activeTab === 'skills' && (
          <div className="bg-white rounded-xl shadow-xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <CodeBracketIcon className="h-6 w-6 text-indigo-600" />
                  Technical Skills
                </h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-3">Programming Languages</h4>
                    <div className="flex flex-wrap gap-3">
                      <span className="bg-indigo-100 text-indigo-800 px-4 py-2 rounded-full font-medium flex items-center gap-2">
                        <span className="h-2 w-2 bg-indigo-600 rounded-full"></span>
                        Java (Expert)
                      </span>
                      <span className="bg-indigo-100 text-indigo-800 px-4 py-2 rounded-full font-medium flex items-center gap-2">
                        <span className="h-2 w-2 bg-indigo-600 rounded-full"></span>
                        Python (Advanced)
                      </span>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-3">Frontend Development</h4>
                    <div className="flex flex-wrap gap-3">
                      <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-medium">HTML5</span>
                      <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-medium">CSS3</span>
                      <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-medium">Bootstrap</span>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-3">Database</h4>
                    <div className="flex flex-wrap gap-3">
                      <span className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full font-medium">MySQL</span>
                      <span className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full font-medium">SQL</span>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <UserGroupIcon className="h-6 w-6 text-indigo-600" />
                  Professional Skills
                </h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-3">Core Strengths</h4>
                    <div className="flex flex-wrap gap-3">
                      <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full font-medium">Problem Solving</span>
                      <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full font-medium">Algorithm Design</span>
                      <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full font-medium">Data Structures</span>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-3">Soft Skills</h4>
                    <div className="flex flex-wrap gap-3">
                      <span className="bg-teal-100 text-teal-800 px-4 py-2 rounded-full font-medium">Leadership</span>
                      <span className="bg-teal-100 text-teal-800 px-4 py-2 rounded-full font-medium">Teamwork</span>
                      <span className="bg-teal-100 text-teal-800 px-4 py-2 rounded-full font-medium">Communication</span>
                      <span className="bg-teal-100 text-teal-800 px-4 py-2 rounded-full font-medium">Time Management</span>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-3">Certifications</h4>
                    <ul className="space-y-3">
                      <li className="flex items-start">
                        <span className="text-indigo-500 mr-2">•</span>
                        <span>Java Basic Skill (HackerRank)</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-indigo-500 mr-2">•</span>
                        <span>Crash Course on Python (Coursera)</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-indigo-500 mr-2">•</span>
                        <span>Google Digital Marketing (Coursera)</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-indigo-500 mr-2">•</span>
                        <span>English Communication (Pearson)</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Education Tab */}
        {activeTab === 'education' && (
          <div className="bg-white rounded-xl shadow-xl p-8">
            <div className="space-y-8">
              <div className="flex flex-col md:flex-row gap-6 p-6 bg-indigo-50 rounded-lg">
                <div className="md:w-1/4">
                  <div className="bg-indigo-600 text-white rounded-lg p-3 text-center">
                    <div className="text-2xl font-bold">2021-2025</div>
                    <div className="text-sm">Present</div>
                  </div>
                </div>
                <div className="md:w-3/4">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">Sree Vidyanikethan Engineering College</h3>
                  <p className="text-indigo-600 font-medium mb-2">Bachelor of Technology - Computer Science Engineering</p>
                  <p className="text-gray-600 mb-3">Tirupati, India</p>
                  <div className="flex items-center">
                    <span className="bg-white px-3 py-1 rounded-full text-indigo-800 font-bold shadow-sm mr-3">9.18/10 CGPA</span>
                    <span className="text-sm text-gray-600">Top 5% of Class</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-6 p-6 bg-purple-50 rounded-lg">
                <div className="md:w-1/4">
                  <div className="bg-purple-600 text-white rounded-lg p-3 text-center">
                    <div className="text-2xl font-bold">2019-2021</div>
                  </div>
                </div>
                <div className="md:w-3/4">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">Sri Chaitanya Junior College</h3>
                  <p className="text-purple-600 font-medium mb-2">BIEAP - Mathematics, Physics, Chemistry</p>
                  <p className="text-gray-600 mb-3">Vijayawada, India</p>
                  <div className="flex items-center">
                    <span className="bg-white px-3 py-1 rounded-full text-purple-800 font-bold shadow-sm mr-3">95.7%</span>
                    <span className="text-sm text-gray-600">District Topper</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-6 p-6 bg-blue-50 rounded-lg">
                <div className="md:w-1/4">
                  <div className="bg-blue-600 text-white rounded-lg p-3 text-center">
                    <div className="text-2xl font-bold">2019</div>
                  </div>
                </div>
                <div className="md:w-3/4">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">Z.P High School, Yadiki</h3>
                  <p className="text-blue-600 font-medium mb-2">Secondary School Certificate</p>
                  <p className="text-gray-600 mb-3">Yadiki, India</p>
                  <div className="flex items-center">
                    <span className="bg-white px-3 py-1 rounded-full text-blue-800 font-bold shadow-sm mr-3">9.8/10 CGPA</span>
                    <span className="text-sm text-gray-600">School Topper</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Achievements Tab */}
        {activeTab === 'achievements' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl shadow-xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <TrophyIcon className="h-6 w-6 text-indigo-600" />
                Academic Achievements
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-4">
                  <div className="bg-indigo-100 text-indigo-600 p-2 rounded-full">
                    <TrophyIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Consistent Academic Excellence</h4>
                    <p className="text-gray-600">Maintained outstanding academic record throughout education (9.8 CGPA in 10th, 95.7% in Intermediate, 9.18 CGPA in Engineering)</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="bg-purple-100 text-purple-600 p-2 rounded-full">
                    <AcademicCapIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Eamcet Rank 6036</h4>
                    <p className="text-gray-600">Achieved global rank of 6036 in competitive programming platform</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-xl shadow-xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <UserGroupIcon className="h-6 w-6 text-indigo-600" />
                Leadership & Extracurricular
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-4">
                  <div className="bg-green-100 text-green-600 p-2 rounded-full">
                    <UserGroupIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">NSS Team Member</h4>
                    <p className="text-gray-600">Actively participated in National Service Scheme, organizing social activities and community service events</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="bg-blue-100 text-blue-600 p-2 rounded-full">
                    <SparklesIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Cultural Team Leader</h4>
                    <p className="text-gray-600">Led cultural activities team during college festivals, demonstrating teamwork and organizational skills</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="bg-yellow-100 text-yellow-600 p-2 rounded-full">
                    <SparklesIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Drawing Competition Winner</h4>
                    <p className="text-gray-600">First prize in school-level drawing competition showcasing creative talents</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* Call to Action */}
      <div id="contact" className="bg-gradient-to-r from-indigo-600 to-purple-600 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to add a top-performing engineer to your team?</h2>
          <p className="text-xl text-indigo-100 mb-8">
            I'm currently available for full-time opportunities and would love to contribute my skills to your organization.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="mailto:esusmithagowd@gmail.com"
              className="bg-white text-indigo-600 px-8 py-4 rounded-lg font-bold text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105 flex items-center justify-center gap-2"
            >
              <EnvelopeIcon className="h-6 w-6" /> Email Me
            </a>
            <a
              href="tel:+919390608595"
              className="bg-indigo-800 text-white px-8 py-4 rounded-lg font-bold text-lg border-2 border-indigo-300 shadow-lg hover:shadow-xl transition-all transform hover:scale-105 flex items-center justify-center gap-2"
            >
              <PhoneIcon className="h-6 w-6" /> Call Now
            </a>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-white text-lg font-bold mb-4">EDIGA SUSMITHA</h3>
              <p className="mb-4">Passionate Computer Science Engineer with expertise in building AI-powered solutions and elegant code.</p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white">
                  <span className="sr-only">GitHub</span>
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white">
                  <span className="sr-only">LinkedIn</span>
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white">
                  <span className="sr-only">HackerRank</span>
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 0c1.285 0 9.75 4.886 10.392 6 .645 1.115.645 10.885 0 12S13.287 24 12 24s-9.75-4.885-10.395-6c-.641-1.115-.641-10.885 0-12C2.25 4.886 10.715 0 12 0zm2.295 6.799c-.141 0-.258.115-.258.258v3.875H9.963V6.908h.701c.141 0 .254-.115.254-.258 0-.094-.049-.176-.123-.221L9.223 4.92c-.049-.063-.141-.109-.226-.109-.084 0-.16.045-.207.107L7.11 6.43c-.072.045-.12.126-.12.218 0 .143.113.258.255.258h.704l.008 10.035c0 .145.111.258.254.258h1.492c.142 0 .259-.115.259-.256v-4.004h4.073v4.152h-.699c-.143 0-.256.115-.256.258 0 .092.048.174.119.219l1.579 1.51c.044.061.141.109.225.109.085 0 .159-.045.208-.109l1.679-1.51c.072-.045.12-.127.12-.219 0-.143-.115-.258-.255-.258h-.704l-.007-10.034c0-.145-.114-.26-.255-.26h-1.494v.002z" />
                  </svg>
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-white text-lg font-bold mb-4">CONTACT</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <PhoneIcon className="h-5 w-5 text-indigo-400" />
                  <span>+91 9390608595</span>
                </li>
                <li className="flex items-start gap-2">
                  <EnvelopeIcon className="h-5 w-5 text-indigo-400" />
                  <span>esusmithagowd@gmail.com</span>
                </li>
                <li className="flex items-start gap-2">
                  <LinkIcon className="h-5 w-5 text-indigo-400" />
                  <span>Anantapur, India</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-white text-lg font-bold mb-4">EDUCATION</h3>
              <ul className="space-y-2">
                <li>B.Tech CSE - 9.18 CGPA</li>
                <li>Intermediate - 95.7%</li>
                <li>10th Class - 9.8 CGPA</li>
              </ul>
            </div>
            <div>
              <h3 className="text-white text-lg font-bold mb-4">TOP SKILLS</h3>
              <ul className="space-y-2">
                <li>Java Programming</li>
                <li>Python Development</li>
                <li>AI/ML Models</li>
                <li>Problem Solving</li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-800 text-center">
            <p>© {new Date().getFullYear()} Ediga Susmitha. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}