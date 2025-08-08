import React, { useState } from 'react'
import culturalData from '../data/cultural-context.json'

export default function CulturalGuide() {
  const [activeSection, setActiveSection] = useState('formality')

  const sections = {
    formality: 'Formality Levels',
    gestures: 'Gestures & Body Language',
    regional: 'Regional Variations',
    culture: 'Cultural Do\'s & Don\'ts',
    university: 'University Culture'
  }

  const FormalityGuide = () => (
    <div className="space-y-4">
      {Object.entries(culturalData.formality_guide).map(([level, data]) => (
        <div key={level} className="border rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className={`px-2 py-1 rounded text-sm font-medium ${
              level === 'informal' ? 'bg-blue-100 text-blue-800' :
              level === 'neutral' ? 'bg-gray-100 text-gray-800' :
              level === 'polite' ? 'bg-green-100 text-green-800' :
              'bg-purple-100 text-purple-800'
            }`}>
              {level.charAt(0).toUpperCase() + level.slice(1)}
            </span>
            <span className="text-sm text-gray-600">{data.tamil_equivalent}</span>
          </div>
          
          <p className="text-gray-700 mb-3">{data.description}</p>
          
          <div className="mb-3">
            <h4 className="font-medium mb-2">Characteristics:</h4>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
              {data.characteristics.map((char, i) => (
                <li key={i}>{char}</li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium mb-2">Examples:</h4>
            <div className="space-y-2">
              {data.examples.map((example, i) => (
                <div key={i} className="bg-gray-50 rounded p-2 text-sm">
                  {example}
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  )

  const GesturesGuide = () => (
    <div className="space-y-6">
      <div>
        <h3 className="font-semibold mb-3">Common Gestures</h3>
        <div className="space-y-4">
          {culturalData.gestures_and_nonverbal.common_gestures.map((gesture, i) => (
            <div key={i} className="border rounded-lg p-4">
              <h4 className="font-medium text-blue-600 mb-2">{gesture.gesture}</h4>
              <p className="text-gray-700 mb-2">{gesture.description}</p>
              <div className="text-sm">
                <div className="text-gray-600 mb-1">
                  <strong>Cultural Note:</strong> {gesture.cultural_note}
                </div>
                <div className="text-gray-600">
                  <strong>Tamil Equivalent:</strong> {gesture.tamil_equivalent}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="border rounded-lg p-4">
          <h4 className="font-medium mb-2">👁️ Eye Contact</h4>
          <div className="space-y-2 text-sm">
            <div><strong>With Peers:</strong> {culturalData.gestures_and_nonverbal.eye_contact.with_peers}</div>
            <div><strong>With Elders:</strong> {culturalData.gestures_and_nonverbal.eye_contact.with_elders}</div>
            <div className="text-gray-600 italic">{culturalData.gestures_and_nonverbal.eye_contact.cultural_note}</div>
          </div>
        </div>

        <div className="border rounded-lg p-4">
          <h4 className="font-medium mb-2">🤝 Personal Space</h4>
          <div className="space-y-2 text-sm">
            <div><strong>Friends:</strong> {culturalData.gestures_and_nonverbal.personal_space.friends}</div>
            <div><strong>Formal:</strong> {culturalData.gestures_and_nonverbal.personal_space.formal}</div>
            <div className="text-gray-600 italic">{culturalData.gestures_and_nonverbal.personal_space.cultural_note}</div>
          </div>
        </div>
      </div>
    </div>
  )

  const RegionalGuide = () => (
    <div className="space-y-4">
      {Object.entries(culturalData.regional_variations).map(([region, data]) => {
        if (region === 'learning_tip') {
          return (
            <div key={region} className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-blue-600">💡</span>
                <strong className="text-blue-800">Learning Tip</strong>
              </div>
              <p className="text-blue-700">{data}</p>
            </div>
          )
        }
        
        return (
          <div key={region} className="border rounded-lg p-4">
            <h4 className="font-medium text-green-600 mb-2 capitalize">
              {region.replace('_', ' ')}
            </h4>
            <p className="text-gray-700 mb-3">{data.description}</p>
            
            <div className="mb-3">
              <h5 className="font-medium mb-2">Characteristics:</h5>
              <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                {data.characteristics.map((char, i) => (
                  <li key={i}>{char}</li>
                ))}
              </ul>
            </div>
            
            {data.examples && (
              <div>
                <h5 className="font-medium mb-2">Examples:</h5>
                <div className="space-y-1">
                  {data.examples.map((example, i) => (
                    <div key={i} className="bg-gray-50 rounded p-2 text-sm">
                      {example}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )

  const CulturalDosAndDonts = () => (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="border border-green-200 rounded-lg p-4 bg-green-50">
          <h4 className="font-medium text-green-800 mb-3 flex items-center gap-2">
            ✅ Do's
          </h4>
          <ul className="space-y-2">
            {culturalData.cultural_dos_and_donts.dos.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-green-700">
                <span className="text-green-500 mt-0.5">•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="border border-red-200 rounded-lg p-4 bg-red-50">
          <h4 className="font-medium text-red-800 mb-3 flex items-center gap-2">
            ❌ Don'ts
          </h4>
          <ul className="space-y-2">
            {culturalData.cultural_dos_and_donts.donts.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-red-700">
                <span className="text-red-500 mt-0.5">•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-blue-600">🎓</span>
          <strong className="text-blue-800">For Tamil Students</strong>
        </div>
        <p className="text-blue-700">{culturalData.cultural_dos_and_donts.tamil_students_note}</p>
      </div>
    </div>
  )

  const UniversityGuide = () => (
    <div className="space-y-4">
      {Object.entries(culturalData.university_specific).map(([context, items]) => (
        <div key={context} className="border rounded-lg p-4">
          <h4 className="font-medium text-purple-600 mb-3 capitalize flex items-center gap-2">
            {context === 'hostel_culture' && '🏠'}
            {context === 'canteen_culture' && '🍽️'}
            {context === 'lecture_culture' && '📚'}
            {context.replace('_', ' ')}
          </h4>
          <ul className="space-y-2">
            {items.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm">
                <span className="text-purple-500 mt-0.5">•</span>
                <span className="text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )

  const renderContent = () => {
    switch (activeSection) {
      case 'formality':
        return <FormalityGuide />
      case 'gestures':
        return <GesturesGuide />
      case 'regional':
        return <RegionalGuide />
      case 'culture':
        return <CulturalDosAndDonts />
      case 'university':
        return <UniversityGuide />
      default:
        return <FormalityGuide />
    }
  }

  return (
    <div className="bg-white rounded-xl p-6 shadow">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        🏛️ Cultural Guide
      </h2>
      
      <p className="text-gray-600 mb-6">
        Understanding Sri Lankan culture will help you communicate more effectively and build better relationships with your Sinhala-speaking friends.
      </p>

      {/* Section navigation */}
      <div className="flex flex-wrap gap-2 mb-6 border-b pb-4">
        {Object.entries(sections).map(([key, name]) => (
          <button
            key={key}
            onClick={() => setActiveSection(key)}
            className={`px-3 py-2 rounded-lg text-sm transition-colors ${
              activeSection === key
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="prose prose-sm max-w-none">
        {renderContent()}
      </div>
    </div>
  )
}