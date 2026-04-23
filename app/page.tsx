'use client'

import { useState } from 'react'

export default function DeeplinkForm() {
  const [step, setStep] = useState(1)
  const [data, setData] = useState({
    phone: '',
    firstName: '',
    lastName: '',
    insurance: '',
    familyMembers: '',
    healthConditions: '',
  })
  const [error, setError] = useState('')

  const update = (key: string, value: string) => {
    setData(prev => ({ ...prev, [key]: value }))
    setError('')
  }

  const next = () => {
    if (step === 1 && !data.phone.trim()) return setError('Enter phone number')
    if (step === 2 && (!data.firstName.trim() || !data.lastName.trim())) return setError('Enter full name')
    if (step === 3 && !data.insurance) return setError('Select an option')
    if (step === 4 && (!data.familyMembers || parseInt(data.familyMembers) < 1)) return setError('Enter number')
    setStep(s => s + 1)
  }

  const back = () => setStep(s => s - 1)

  const send = () => {
    const msg = `📋 DEEPLINK FORM\n\n👤 ${data.firstName} ${data.lastName}\n📱 +${data.phone}\n🏥 Insurance: ${data.insurance === 'yes' ? 'Yes' : 'No'}\n👨‍👩‍👧‍👦 Family: ${data.familyMembers}\n🏨 Conditions: ${data.healthConditions || 'None'}\n\nSent via Deeplink`
    window.location.href = `sms:+${data.phone}&body=${encodeURIComponent(msg)}`
  }

  return (
    <main className="min-h-screen bg-black flex items-center justify-center p-4">
      {/* Phone Frame */}
      <div className="w-full max-w-[380px] bg-[#1c1c1e] rounded-[55px] overflow-hidden shadow-2xl border border-[#38383a] relative">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120px] h-[34px] bg-black rounded-b-[20px] z-50" />

        {/* Status Bar */}
        <div className="h-[60px] px-8 flex items-center justify-between text-white text-sm font-semibold">
          <span>9:41</span>
          <div className="flex items-center gap-1.5">
            <svg viewBox="0 0 24 18" className="w-5 h-4 fill-current">
              <rect x="0" y="3" width="20" height="12" rx="2" />
              <rect x="22" y="5" width="2" height="8" rx="1" />
            </svg>
            <svg viewBox="0 0 24 12" className="w-4 h-3 fill-current">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 11 7 11s7-5.75 7-11c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
            </svg>
            <svg viewBox="0 0 25 14" className="w-5 h-3 fill-current">
              <rect x="0" y="1" width="21" height="12" rx="3" />
              <rect x="22" y="4" width="3" height="6" rx="1.5" fill-opacity="0.4" />
            </svg>
          </div>
        </div>

        {/* Content */}
        <div className="px-6 pt-2 pb-6">
          {/* Logo */}
          <div className="text-center pt-4 pb-6">
            <div className="w-14 h-14 mx-auto mb-3 bg-gradient-to-br from-[#007AFF] to-[#5856D6] rounded-[28px] flex items-center justify-center shadow-lg shadow-blue-500/25">
              <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/>
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-white">Deeplink</h1>
            <p className="text-[#8e8e93] text-sm">iMessage Form</p>
          </div>

          {/* Progress */}
          <div className="flex justify-center gap-2 mb-8">
            {[1,2,3,4,5,6].map(i => (
              <div key={i} className={`h-[3px] rounded-full transition-all duration-300 ${
                i < step ? 'w-6 bg-[#34C759]' :
                i === step ? 'w-8 bg-[#007AFF]' :
                'w-3 bg-[#38383a]'
              }`} />
            ))}
          </div>

          {/* Steps */}
          <div className="min-h-[420px]">
            {/* Step 1 */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-[28px] font-bold text-white leading-tight">Contact Info</h2>
                  <p className="text-[#8e8e93] mt-1">Enter phone number</p>
                </div>
                <div>
                  <label className="text-[#8e8e93] text-[13px] uppercase tracking-wider mb-2 block">Phone</label>
                  <div className={`flex items-center bg-[#2c2c2e] rounded-[14px] px-4 py-[18px] ${error ? 'ring-2 ring-[#ff3b30]' : ''}`}>
                    <span className="text-[#8e8e93] font-medium mr-2">+</span>
                    <input
                      type="tel"
                      value={data.phone}
                      onChange={e => update('phone', e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && next()}
                      placeholder="1 234 567 8900"
                      inputMode="numeric"
                      className="flex-1 bg-transparent text-white text-[17px] outline-none placeholder:text-[#636366]"
                    />
                  </div>
                </div>
                {error && <p className="text-[#ff3b30] text-[13px]">{error}</p>}
                <button onClick={next} className="w-full bg-[#007AFF] text-white py-[18px] rounded-[14px] text-[17px] font-semibold mt-8 active:opacity-80">
                  Continue
                </button>
              </div>
            )}

            {/* Step 2 */}
            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-[28px] font-bold text-white leading-tight">Full Name</h2>
                  <p className="text-[#8e8e93] mt-1">Who is this for?</p>
                </div>
                <div className="flex gap-3">
                  <div className="flex-1">
                    <label className="text-[#8e8e93] text-[13px] uppercase tracking-wider mb-2 block">First</label>
                    <div className={`bg-[#2c2c2e] rounded-[14px] px-4 py-[18px] ${error ? 'ring-2 ring-[#ff3b30]' : ''}`}>
                      <input
                        type="text"
                        value={data.firstName}
                        onChange={e => update('firstName', e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && next()}
                        placeholder="John"
                        className="w-full bg-transparent text-white text-[17px] outline-none placeholder:text-[#636366]"
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <label className="text-[#8e8e93] text-[13px] uppercase tracking-wider mb-2 block">Last</label>
                    <div className={`bg-[#2c2c2e] rounded-[14px] px-4 py-[18px] ${error ? 'ring-2 ring-[#ff3b30]' : ''}`}>
                      <input
                        type="text"
                        value={data.lastName}
                        onChange={e => update('lastName', e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && next()}
                        placeholder="Doe"
                        className="w-full bg-transparent text-white text-[17px] outline-none placeholder:text-[#636366]"
                      />
                    </div>
                  </div>
                </div>
                {error && <p className="text-[#ff3b30] text-[13px]">{error}</p>}
                <button onClick={next} className="w-full bg-[#007AFF] text-white py-[18px] rounded-[14px] text-[17px] font-semibold mt-6 active:opacity-80">
                  Continue
                </button>
                <button onClick={back} className="w-full text-[#007AFF] py-4 text-[17px] font-medium">Back</button>
              </div>
            )}

            {/* Step 3 */}
            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-[28px] font-bold text-white leading-tight">Health Insurance</h2>
                  <p className="text-[#8e8e93] mt-1">Do they have coverage?</p>
                </div>
                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => update('insurance', 'yes')}
                    className={`flex-1 py-6 rounded-[14px] text-[17px] font-semibold border-2 transition-all ${
                      data.insurance === 'yes'
                        ? 'bg-[#34C759]/20 border-[#34C759] text-[#34C759]'
                        : 'bg-[#2c2c2e] border-transparent text-[#8e8e93]'
                    }`}
                  >
                    Yes
                  </button>
                  <button
                    onClick={() => update('insurance', 'no')}
                    className={`flex-1 py-6 rounded-[14px] text-[17px] font-semibold border-2 transition-all ${
                      data.insurance === 'no'
                        ? 'bg-[#ff3b30]/20 border-[#ff3b30] text-[#ff3b30]'
                        : 'bg-[#2c2c2e] border-transparent text-[#8e8e93]'
                    }`}
                  >
                    No
                  </button>
                </div>
                {error && <p className="text-[#ff3b30] text-[13px] text-center">{error}</p>}
                <button onClick={next} className="w-full bg-[#007AFF] text-white py-[18px] rounded-[14px] text-[17px] font-semibold mt-6 active:opacity-80">
                  Continue
                </button>
                <button onClick={back} className="w-full text-[#007AFF] py-4 text-[17px] font-medium">Back</button>
              </div>
            )}

            {/* Step 4 */}
            {step === 4 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-[28px] font-bold text-white leading-tight">Family Members</h2>
                  <p className="text-[#8e8e93] mt-1">How many in household?</p>
                </div>
                <div className="flex items-center justify-center gap-6 py-8">
                  <button
                    onClick={() => {
                      const n = parseInt(data.familyMembers) || 1
                      if (n > 1) update('familyMembers', String(n - 1))
                    }}
                    className="w-[60px] h-[60px] bg-[#2c2c2e] rounded-full flex items-center justify-center text-white text-[28px] font-light active:scale-95"
                  >
                    −
                  </button>
                  <div className="w-[100px] h-[100px] bg-[#2c2c2e] rounded-[24px] flex items-center justify-center">
                    <span className="text-white text-[56px] font-bold">{data.familyMembers || 0}</span>
                  </div>
                  <button
                    onClick={() => {
                      const n = parseInt(data.familyMembers) || 0
                      update('familyMembers', String(n + 1))
                    }}
                    className="w-[60px] h-[60px] bg-[#2c2c2e] rounded-full flex items-center justify-center text-white text-[28px] font-light active:scale-95"
                  >
                    +
                  </button>
                </div>
                {error && <p className="text-[#ff3b30] text-[13px] text-center">{error}</p>}
                <button onClick={next} className="w-full bg-[#007AFF] text-white py-[18px] rounded-[14px] text-[17px] font-semibold active:opacity-80">
                  Continue
                </button>
                <button onClick={back} className="w-full text-[#007AFF] py-4 text-[17px] font-medium">Back</button>
              </div>
            )}

            {/* Step 5 */}
            {step === 5 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-[28px] font-bold text-white leading-tight">Health Conditions</h2>
                  <p className="text-[#8e8e93] mt-1">Any medical issues? (Optional)</p>
                </div>
                <div className="bg-[#2c2c2e] rounded-[14px] p-4 mt-4">
                  <textarea
                    value={data.healthConditions}
                    onChange={e => update('healthConditions', e.target.value)}
                    placeholder="Diabetes, High Blood Pressure..."
                    rows={4}
                    className="w-full bg-transparent text-white text-[17px] outline-none resize-none placeholder:text-[#636366] min-h-[100px]"
                  />
                </div>
                <button onClick={next} className="w-full bg-[#007AFF] text-white py-[18px] rounded-[14px] text-[17px] font-semibold mt-4 active:opacity-80">
                  Review
                </button>
                <button onClick={back} className="w-full text-[#007AFF] py-4 text-[17px] font-medium">Back</button>
              </div>
            )}

            {/* Step 6 */}
            {step === 6 && (
              <div className="space-y-4">
                <div>
                  <h2 className="text-[28px] font-bold text-white leading-tight">Summary</h2>
                  <p className="text-[#8e8e93] mt-1">Review and send</p>
                </div>

                {/* Message Preview */}
                <div className="bg-gradient-to-br from-[#5856D6] to-[#007AFF] rounded-[20px] p-5 relative overflow-hidden">
                  <div className="absolute top-3 left-4">
                    <svg className="w-5 h-5 text-white/50" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/>
                    </svg>
                  </div>
                  <pre className="text-white text-[13px] leading-relaxed pl-6 font-light whitespace-pre-wrap">
                    {`📋 DEEPLINK FORM

👤 ${data.firstName} ${data.lastName}
📱 +${data.phone}
🏥 Insurance: ${data.insurance === 'yes' ? 'Yes' : 'No'}
👨‍👩‍👧‍👦 Family: ${data.familyMembers}
🏨 Conditions: ${data.healthConditions || 'None'}

Sent via Deeplink`}
                  </pre>
                </div>

                {/* Details */}
                <div className="bg-[#2c2c2e] rounded-[14px] overflow-hidden">
                  {[
                    { icon: '📱', label: 'Phone', value: '+' + data.phone },
                    { icon: '👤', label: 'Name', value: `${data.firstName} ${data.lastName}` },
                    { icon: '🏥', label: 'Insurance', value: data.insurance === 'yes' ? 'Yes' : 'No' },
                    { icon: '👨‍👩‍👧‍👦', label: 'Family', value: `${data.familyMembers} members` },
                    { icon: '🏨', label: 'Conditions', value: data.healthConditions || 'None' },
                  ].map((item, i) => (
                    <div key={i} className={`flex items-center gap-3 px-4 py-[14px] ${i !== 4 ? 'border-b border-[#38383a]' : ''}`}>
                      <span className="text-[18px]">{item.icon}</span>
                      <span className="text-[#8e8e93] text-[15px] flex-1">{item.label}</span>
                      <span className="text-white text-[15px]">{item.value}</span>
                    </div>
                  ))}
                </div>

                <button onClick={send} className="w-full bg-gradient-to-r from-[#34C759] to-[#30D158] text-white py-[18px] rounded-[14px] text-[17px] font-semibold mt-4 flex items-center justify-center gap-3 active:opacity-80">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/>
                  </svg>
                  Send iMessage
                </button>
                <button onClick={back} className="w-full text-[#007AFF] py-4 text-[17px] font-medium">Edit</button>
              </div>
            )}
          </div>
        </div>

        {/* Home Indicator */}
        <div className="h-8 flex items-center justify-center">
          <div className="w-[134px] h-[5px] bg-[#38383a] rounded-full" />
        </div>
      </div>
    </main>
  )
}